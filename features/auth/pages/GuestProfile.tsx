import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignUpScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 bg-gradient-to-b from-primary to-primary-foreground">
      <View className="absolute top-0 left-0 right-0 h-[180px] bg-primary rounded-b-3xl z-0" />

      <View className="px-6 pt-16 pb-10">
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
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                placeholder="Nhập email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password Field */}
            <View className="mb-6">
              <Text className="text-gray-700 text-sm mb-2">Mật khẩu *</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3 text-base"
                placeholder="Nhập mật khẩu"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              className="bg-primary py-4 rounded-xl items-center"
              onPress={() => {}}
            >
              <Text className="text-white text-lg font-bold">Đăng nhập</Text>
            </TouchableOpacity>
          </View>

          {/* Register*/}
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
