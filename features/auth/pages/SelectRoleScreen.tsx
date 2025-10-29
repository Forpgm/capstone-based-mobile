import { ACTOR_ROLE } from "@/constants/constants";
import { useNavigation } from "expo-router";
import { useState } from "react";
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Checkbox } from "react-native-paper";

export default function SelectRoleScreen() {
  const navigation = useNavigation();
  const [agreed, setAgreed] = useState(false);
  const [selectedRole, setSelectedRole] = useState<ACTOR_ROLE | null>(null);
  return (
    <SafeAreaView className="flex-1">
      {/* Logo LandMall */}
      <View className="items-center mt-10 mb-6">
        <Image
          source={require("../../../assets/images/landmall.png")}
          className="w-40 h-40"
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold mt-4">Chào mừng bạn</Text>
        <Text className="text-center mt-2 px-4 text-gray-400">
          Vui lòng chọn loại tài khoản để tiếp tục
        </Text>
      </View>

      {/* Role options */}
      <View className="rounded-t-3xl p-6 justify-around flex-1 gap-y-5">
        <View className="flex gap-7">
          <TouchableOpacity
            className="bg-white rounded-2xl p-4 flex-row items-center shadow"
            onPress={() => setSelectedRole(ACTOR_ROLE.MALL)}
          >
            <Image
              source={{
                uri: "https://i.pinimg.com/1200x/0b/c7/4a/0bc74ae98bda36926c0a3526302e7f75.jpg",
              }}
              className="w-16 h-16 mr-4"
            />
            <Text className="text-lg font-bold text-gray-800">
              Trung tâm thương mại
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-white rounded-2xl p-4 flex-row items-center shadow"
            onPress={() => setSelectedRole(ACTOR_ROLE.BRAND)}
          >
            <Image
              source={{
                uri: "https://i.pinimg.com/736x/2c/72/53/2c72539cd0563adc176219509b051cad.jpg",
              }}
              className="w-16 h-16 mr-4"
            />
            <Text className="text-lg font-bold text-gray-800">
              Doanh nghiệp
            </Text>
          </TouchableOpacity>
        </View>

        {/* Terms of Service */}
        <View>
          <View className="flex-row items-center justify-center mb-4">
            <Checkbox
              status={agreed ? "checked" : "unchecked"}
              onPress={() => setAgreed(!agreed)}
              color="#007AFF"
            />
            <Text className="text-gray-600 ml-2">
              Tôi đồng ý với{" "}
              <Text
                className="text-blue-600 underline"
                onPress={() => navigation.navigate("termsOfService")}
              >
                Điều khoản dịch vụ
              </Text>
            </Text>
          </View>

          <TouchableOpacity
            disabled={!agreed && selectedRole === null}
            className={`${
              agreed && selectedRole !== null ? "bg-blue-500" : "bg-gray-300"
            } py-4 rounded-2xl`}
            onPress={() => {
              if (agreed && selectedRole !== null) {
                navigation.navigate("register");
              }
            }}
          >
            <Text className="text-white text-center text-lg font-semibold">
              Tiếp tục
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
