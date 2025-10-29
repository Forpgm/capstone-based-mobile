import { useRoute } from "@react-navigation/native";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const route = useRoute();
  const role = route.params?.role;

  return (
    <SafeAreaView className="flex-1 bg-white justify-center p-6">
      <Text className="text-xl font-bold text-center mb-8">
        Đăng ký {role === "BRAND_OWNER" ? "Brand Owner" : ""}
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
        <TouchableOpacity className="bg-green-600 py-4 rounded-2xl mt-4">
          <Text className="text-white text-center font-semibold text-lg">
            Đăng ký
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
