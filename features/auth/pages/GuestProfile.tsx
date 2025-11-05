import authApi from "@/apis/auth.api";
import userApi from "@/apis/user.api";
import { errorMessages } from "@/constants/error";
import { LoginRequest } from "@/features/auth/types/auth.types";
import { ErrorResponse } from "@/features/auth/types/response.type";
import { useNotificationStore } from "@/store/notification.store";
import { saveAccessToken, saveProfile } from "@/utils/auth";
import { isAxiosUnauthorizedError } from "@/utils/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import * as Application from "expo-application";
import * as Device from "expo-device";
import { useNavigation, useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginSchema, LoginType } from "../schemas/login.schema";

export default function SignUpScreen() {
  const { fcmToken } = useNotificationStore();
  const router = useRouter();
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),
  });

  const onSubmit = async (data: LoginType) => {
    const body = {
      ...data,
      device: {
        brand: Device.brand ?? "unknown",
        uniqueId: Application.getAndroidId(),
        fcmToken: fcmToken,
        osVersion: String(Device.osVersion ?? "unknown"),
      },
    };
    loginMutation.mutate(body, {
      onSuccess: async (data) => {
        saveAccessToken(data.data.data.accessToken);

        const meRes = await userApi.getMe();
        const userInfo = meRes.data.data;

        await saveProfile(userInfo);
        if (userInfo.role === "BRAND_OWNER") {
          console.log("nav brand");
          router.push({
            pathname: "/(tabs)/(home)",
            params: { onaboardingStatus: data.data.data.onboardingStatus },
          });
        } else {
          console.log("nav mall");
        }
      },
      onError: (error) => {
        if (
          isAxiosUnauthorizedError<
            ErrorResponse<{ code: string; message: string }>
          >(error)
        ) {
          const code = error.response?.data.error?.code as string;
          const msg = errorMessages[code];
          const formError = error.response?.data.error;
          if (formError) {
            const formError: Partial<LoginType> = {
              email: msg,
              password: msg,
            };

            Object.keys(formError).forEach((key) => {
              setError("email", {
                type: "Server",
                message: formError[key as keyof LoginType],
              });
            });
          }
        }
      },
    });
  };

  const isFormValid = Boolean(watch("email") && watch("password"));

  return (
    <SafeAreaView className="flex-1 mt-10">
      <View className="absolute top-0 left-0 right-0 h-[150px] bg-primary rounded-b-[40px] z-0 shadow-lg"></View>

      <View className="px-6 pt-16 pb-10 flex-1">
        <Text className="text-white text-[32px] font-extrabold mb-10 z-10">
          Chào mừng quay trở lại
        </Text>

        <View className="flex justify-center flex-1">
          {/* Login Form */}
          <View className="bg-white rounded-3xl p-6 shadow-2xl elevation-10 mt-[-50px]">
            {/* Email Field */}
            <View className="mb-5">
              <Text className="text-gray-600 text-sm font-semibold mb-2">
                Email *
              </Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="border border-gray-200 rounded-xl px-4 py-3 text-base bg-gray-50 focus:border-card-foreground transition duration-150"
                    placeholder="Nhập email của bạn"
                    placeholderTextColor="#aaa"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1 font-medium">
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Password Field */}
            <View className="mb-6">
              <Text className="text-gray-600 text-sm font-semibold mb-2">
                Mật khẩu *
              </Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="border border-gray-200 rounded-xl px-4 py-3 text-base bg-gray-50 focus:border-card-foreground transition duration-150"
                    placeholder="Nhập mật khẩu"
                    placeholderTextColor="#aaa"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1 font-medium">
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Login Button */}
            <TouchableOpacity
              disabled={isSubmitting || !isFormValid}
              className={`py-4 rounded-xl items-center transition duration-150 ${
                isFormValid ? "bg-secondary" : "bg-foreground"
              }`}
              onPress={handleSubmit(onSubmit)}
            >
              <Text className="text-white text-lg font-extrabold tracking-wide uppercase">
                {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Register Link */}
          <View className="flex-row justify-center items-center mt-8">
            <Text className="text-sm mr-1 text-gray-700">
              Bạn là Brand chưa có tài khoản?
            </Text>
            <TouchableOpacity
              onPress={() => router.navigate("/(auth)/register")}
            >
              <Text className="text-sm font-extrabold text-secondary underline">
                Đăng kí ngay
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
