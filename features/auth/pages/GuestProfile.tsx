import { zodResolver } from "@hookform/resolvers/zod";

import authApi from "@/apis/auth.api";
import { LoginRequest } from "@/types/auth.types";
import { useMutation } from "@tanstack/react-query";
import * as Application from "expo-application";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { loginSchema, LoginType } from "../schemas/login.schema";

export default function SignUpScreen() {
  const router = useRouter();
  const [fcmToken, setFcmToken] = useState<string | null>();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    (async () => {
      try {
        const { status: existingStatus } =
          await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== "granted") {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }

        if (finalStatus !== "granted") {
          console.log("Notification permission not granted");
          return;
        }

        const token = await Notifications.getDevicePushTokenAsync();
        console.log("FCM Token:", token.data);
        setFcmToken(token.data);
      } catch (error) {
        console.log("Error getting FCM token:", error);
      }
    })();
  }, []);

  async function getFcmToken() {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      console.log("failed to get token for noti");
      return;
    }

    const token = await Notifications.getDevicePushTokenAsync();
    console.log("FCM Token:", token.data);

    return token.data;
  }
  const loginMutation = useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),
  });

  const onSubmit = async (data: LoginType) => {
    const deviceId = Application.getAndroidId();

    console.log(
      Device.brand,
      Device.osVersion,
      Application.applicationId,
      Application.applicationName,
      deviceId
    );
    const fcmToken = await getFcmToken();
    console.log("fcmToken: ", fcmToken);
    const body = {
      ...data,
      device: {
        brand: Device.brand ?? "unknown",
        uniqueId: deviceId,
        fcmToken,
        osVersion: String(Device.osVersion ?? "unknown"),
      },
    };
    loginMutation.mutate(body, {
      onSuccess: (data) => {},
      onError: (error) => {},
    });
  };
  const isFormValid = Boolean(watch("email") && watch("password"));

  return (
    <View className="flex-1 bg-indigo-50">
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

            {/* Login Button (Bold Indigo) */}
            <TouchableOpacity
              disabled={isSubmitting || !isFormValid}
              className={`py-4 rounded-xl items-center  transition duration-150 ${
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
              Chưa có tài khoản?
            </Text>
            <TouchableOpacity onPress={() => {}}>
              <Text className="text-sm font-extrabold text-secondary underline">
                Đăng kí ngay
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
