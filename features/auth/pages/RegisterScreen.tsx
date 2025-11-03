import authApi from "@/apis/auth.api";
import { errorMessages } from "@/constants/error";
import { isAxiosBadRequestError, isAxiosConflictError } from "@/utils/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  registerBrandSchema,
  RegisterBrandType,
} from "../schemas/registerBrand.schema";
import { RegisterBrandRequest } from "../types/auth.types";
import { ErrorResponse } from "../types/response.type";

export default function RegisterScreen() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterBrandType>({
    resolver: zodResolver(registerBrandSchema),
  });
  const isFormValid = Boolean(
    watch("email") && watch("password") && watch("fullName") && watch("phone")
  );

  const registerBrandMutation = useMutation({
    mutationFn: (body: RegisterBrandRequest) => authApi.registerBrand(body),
  });

  const onSubmit = async (data: RegisterBrandType) => {
    const { password, ...legalRepresentative } = data;
    const body: RegisterBrandRequest = {
      legalRepresentative: {
        ...legalRepresentative,
        email: legalRepresentative.email.toLowerCase(),
      },
      password,
    };
    registerBrandMutation.mutate(body, {
      onSuccess: (data) => {
        console.log("Register success:", data.data.data);
        router.navigate("/(tabs)/(home)");
      },
      onError: (error) => {
        if (
          isAxiosConflictError<
            ErrorResponse<{ code: string; message: string }>
          >(error)
        ) {
          const fieldMap: Record<string, keyof RegisterBrandType> = {
            E_100_409_001: "email",
            E_100_409_002: "phone",
          };
          const formError = error.response?.data.error;
          if (formError) {
            const field = fieldMap[formError.code];
            const code = error.response?.data.error?.code as string;
            const message = errorMessages[code];
            console.log([formError.message]);
            if (field) {
              setError(field, {
                type: "Server",
                message,
              });
            }
          }
        } else if (
          isAxiosBadRequestError<
            ErrorResponse<{
              code: string;
              message: string;
              detail: {
                field: keyof RegisterBrandType;
                message: string;
              }[];
            }>
          >(error)
        ) {
          const formError = error.response?.data.error?.detail as {
            field: keyof RegisterBrandType;
            message: string;
          }[];
          formError.forEach((d) => {
            setError(d.field, { type: "Server", message: d.message });
          });
        }
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View>
        {/* Tiêu đề Đăng ký */}
        <Text className="text-3xl font-extrabold text-center mb-10 text-foreground tracking-wider">
          Đăng ký
        </Text>

        {/* Khung Form Card */}
        <View className="space-y-5 bg-card rounded-3xl p-8  border border-border/50">
          {/* Input Họ và tên */}
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, value } }) => (
              <View>
                <TextInput
                  placeholder="Họ và tên đại diện pháp lý"
                  placeholderTextColor="#a0a0a0"
                  onChangeText={onChange}
                  value={value}
                  className={`border-2 rounded-xl px-5 py-4 bg-input/50 text-card-foreground text-base ${
                    errors.fullName
                      ? "border-red-500"
                      : "border-border/70 focus:border-primary"
                  }`}
                />
                {errors.fullName && (
                  <Text className="text-red-500 text-xs mt-1 font-medium">
                    {errors.fullName.message}
                  </Text>
                )}
              </View>
            )}
          />
          {/* Input Số điện thoại */}
          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, value } }) => (
              <View>
                <TextInput
                  placeholder="Số điện thoại đại diện pháp lý"
                  placeholderTextColor="#a0a0a0"
                  onChangeText={onChange}
                  value={value}
                  className={`border-2 rounded-xl px-5 py-4 bg-input/50 text-card-foreground text-base ${
                    errors.phone
                      ? "border-red-500"
                      : "border-border/70 focus:border-primary"
                  }`}
                />
                {errors.phone && (
                  <Text className="text-red-500 text-xs mt-1 font-medium">
                    {errors.phone.message}
                  </Text>
                )}
              </View>
            )}
          />
          {/* Input Email */}
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <View>
                <TextInput
                  placeholder="Email đại diện pháp lý"
                  placeholderTextColor="#a0a0a0"
                  onChangeText={onChange}
                  value={value}
                  className={`border-2 rounded-xl px-5 py-4 bg-input/50 text-card-foreground text-base ${
                    errors.email
                      ? "border-red-500"
                      : "border-border/70 focus:border-primary"
                  }`}
                />
                {errors.email && (
                  <Text className="text-red-500 text-xs mt-1 font-medium">
                    {errors.email.message}
                  </Text>
                )}
              </View>
            )}
          />
          {/* Input Mật khẩu */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <View>
                <TextInput
                  placeholder="Mật khẩu đại diện pháp lý"
                  placeholderTextColor="#a0a0a0"
                  onChangeText={onChange}
                  value={value}
                  className={`border-2 rounded-xl px-5 py-4 bg-input/50 text-card-foreground text-base ${
                    errors.password
                      ? "border-red-500"
                      : "border-border/70 focus:border-primary"
                  }`}
                />
                {errors.password && (
                  <Text className="text-red-500 text-xs mt-1 font-medium">
                    {errors.password.message}
                  </Text>
                )}
              </View>
            )}
          />

          {/* Nút Đăng ký */}
          <TouchableOpacity
            disabled={isSubmitting || !isFormValid}
            className={`py-4 rounded-xl items-center transition duration-150 ${
              isFormValid ? "bg-secondary" : "bg-foreground"
            }`}
            onPress={handleSubmit(onSubmit)}
          >
            <Text className="text-primary-foreground text-center font-bold text-xl tracking-wider">
              Đăng ký
            </Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row justify-center mt-8">
          <Text className="text-base text-muted-foreground mr-1">
            Đã có tài khoản?
          </Text>
          <TouchableOpacity>
            <Text className="text-base font-bold text-secondary underline decoration-secondary decoration-2 active:text-secondary/80">
              Đăng nhập ngay
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
