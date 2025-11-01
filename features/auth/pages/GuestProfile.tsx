import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { loginSchema, LoginType } from "../schemas/login.schema";

export default function SignUpScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginType) => {
    console.log(" Form data:", data);
  };

  return (
    <View className="flex-1 bg-gradient-to-b from-primary to-primary-foreground">
      <View className="absolute top-0 left-0 right-0 h-[180px] bg-primary rounded-b-3xl z-0" />

      <View className="px-6 pt-16 pb-10 flex-1 justify-center">
        {/* Top Navigation */}
        <View className="flex-row justify-between items-center mb-8 z-10">
          <TouchableOpacity className="p-1" onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {}}>
            <Text className="text-white text-sm font-medium underline">
              Tiếp tục sau
            </Text>
          </TouchableOpacity>
        </View>

        {/* Welcome back */}
        <Text className="text-white text-[32px] font-bold mb-8">
          Chào mừng quay trở lại
        </Text>

        <View className="flex justify-center">
          {/* Form */}
          <View className="bg-white rounded-2xl p-6 shadow-lg">
            {/* Email Field */}
            <View className="mb-5">
              <Text className="text-gray-700 text-sm mb-2">Email *</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                    placeholder="Nhập email"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Password Field */}
            <View className="mb-6">
              <Text className="text-gray-700 text-sm mb-2">Mật khẩu *</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                    placeholder="Nhập mật khẩu"
                    placeholderTextColor="#999"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                  />
                )}
              />
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Login Button */}
            <TouchableOpacity
              disabled={isSubmitting}
              className={`py-4 rounded-xl items-center ${
                isSubmitting ? "bg-gray-400" : "bg-primary"
              }`}
              onPress={handleSubmit(onSubmit)}
            >
              <Text className="text-white text-lg font-bold">
                {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Register */}
          <View className="flex-row justify-center items-center mt-6">
            <Text className="text-sm mr-1">Chưa có tài khoản?</Text>
            <TouchableOpacity onPress={() => {}}>
              <Text className="text-sm font-bold underline">Đăng kí</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
