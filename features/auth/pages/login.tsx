// import "@/index.css";
// import { Ionicons } from "@expo/vector-icons";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { router } from "expo-router";
// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { ToastAndroid, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { loginSchema, LoginSchemaType } from "../schemas/login.schema";

// // Google Icon Component
// const GoogleIcon = () => (
//   <View style={{ marginRight: 8 }}>
//     <Ionicons name="logo-google" size={20} color="black" />
//   </View>
// );

// function LoginForm() {
//   const [visible, setVisible] = useState(false);
//   const {
//     control,
//     register,
//     reset,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<LoginSchemaType>({
//     resolver: zodResolver(loginSchema),
//     defaultValues: {
//       emailOrPhone: "",
//       password: "",
//     },
//   });

//   const handleLogin = (data: LoginSchemaType) => {
//     ToastAndroid.show("Đăng nhập thành công", ToastAndroid.SHORT);
//     reset();
//     router.push("/(tabs)");
//   };

//   return (
//     // <SafeAreaView className="flex-1 bg-green-100">
//     //   {/* logo landmall */}
//     //   <Image
//     //     source={require("../../../assets/images/landmall.png")}
//     //     className="w-full h-72 object-contain bg-green-100"
//     //     resizeMode="contain"
//     //   />
//     //   {/* Form overlay */}
//     //   <View className="flex-1 bg-white rounded-t-[40px] p-6 -mt-12">
//     //     <Text className="text-5xl font-bold my-4 p-3">Đăng Nhập</Text>
//     //     {/* Signup  */}
//     //     <View className="flex-row mb-4">
//     //       <Text>Chưa có tài khoản? </Text>
//     //       <TouchableOpacity>
//     //         <Text className="font-bold">Đăng kí ngay</Text>
//     //       </TouchableOpacity>
//     //     </View>
//     //     {/* email/phone & password */}
//     //     <View className="mb-4">
//     //       <Controller
//     //         control={control}
//     //         name="emailOrPhone"
//     //         rules={{
//     //           validate: async (value) => {
//     //             try {
//     //               await loginSchema.parseAsync({ emailOrPhone: value });
//     //               return true;
//     //             } catch (error: any) {
//     //               return error.message;
//     //             }
//     //           },
//     //         }}
//     //         render={({ field: { onChange, onBlur, value } }) => (
//     //           <TextInputInteractive
//     //             placeholder="Email/Số điện thoại"
//     //             value={value}
//     //             onChangeText={onChange}
//     //             onBlur={onBlur}
//     //             className="mb-4"
//     //           />
//     //         )}
//     //       />
//     //       {errors.emailOrPhone && (
//     //         <Text className="text-red-500 text-sm">
//     //           {errors.emailOrPhone.message}
//     //         </Text>
//     //       )}
//     //     </View>

//     //     <View className="relative mb-4">
//     //       <Controller
//     //         control={control}
//     //         name="password"
//     //         rules={{
//     //           validate: async (value) => {
//     //             try {
//     //               await loginSchema.parseAsync({ password: value });
//     //               return true;
//     //             } catch (error: any) {
//     //               return error.message;
//     //             }
//     //           },
//     //         }}
//     //         render={({ field: { onChange, onBlur, value } }) => (
//     //           <View className="relative mb-4">
//     //             <TextInputInteractive
//     //               placeholder="Mật khẩu"
//     //               secureTextEntry={!visible}
//     //               value={value}
//     //               onChangeText={onChange}
//     //               onBlur={onBlur}
//     //             />
//     //             <TouchableOpacity
//     //               onPress={() => setVisible(!visible)}
//     //               className="absolute right-4 top-4"
//     //             >
//     //               <Ionicons
//     //                 name={visible ? "eye" : "eye-off"}
//     //                 size={24}
//     //                 color={COLORS.light.foreground}
//     //               />
//     //             </TouchableOpacity>
//     //           </View>
//     //         )}
//     //       />
//     //       {errors.password && (
//     //         <Text className="text-red-500 text-sm">
//     //           {errors.password.message}
//     //         </Text>
//     //       )}
//     //     </View>

//     //     {/* Forgot password */}
//     //     <View className="flex-row justify-between items-center my-5">
//     //       <Text>Quên Mật Khẩu?</Text>
//     //       <TouchableOpacity
//     //         className="rounded-full px-4 py-2 bg-black"
//     //         onPress={handleSubmit(handleLogin)}
//     //       >
//     //         <Text className="text-white text-center">Đăng Nhập</Text>
//     //       </TouchableOpacity>
//     //     </View>

//     //     <Text className="text-center my-3">Hoặc</Text>
//     //     <TouchableOpacity className="flex-row items-center justify-center p-3 border rounded-lg">
//     //       <GoogleIcon />
//     //       <Text>Login with Google</Text>
//     //     </TouchableOpacity>
//     //   </View>
//     // </SafeAreaView>
//     <SafeAreaView className="flex-1 bg-white justify-center p-6"></SafeAreaView>
//   );
// }
// export default function Login() {
//   return <LoginForm />;
// }

import { useRoute } from "@react-navigation/native";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const route = useRoute();
  const role = route.params?.role;

  return (
    <SafeAreaView className="flex-1 bg-white justify-center p-6">
      <Text className="text-xl font-bold text-center mb-8">
        Đăng nhập {role === "MALL_OWNER" ? "Mall Owner" : ""}
      </Text>

      <View className="space-y-4">
        <TextInput
          placeholder="Email"
          className="border border-gray-300 rounded-xl px-4 py-3"
        />
        <TextInput
          placeholder="Mật khẩu"
          secureTextEntry
          className="border border-gray-300 rounded-xl px-4 py-3"
        />
        <TouchableOpacity className="bg-blue-600 py-4 rounded-2xl mt-4">
          <Text className="text-white text-center font-semibold text-lg">
            Đăng nhập
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
