import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, ScrollView, Text, TouchableOpacity } from "react-native";

export default function TermsOfServiceScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-white p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-gray-800 mb-4">
          Điều khoản dịch vụ
        </Text>
        <Text className="text-gray-600 leading-6 mb-6">
          Đây là phần mô tả điều khoản dịch vụ. Bạn nên đọc kỹ trước khi đăng ký
          tài khoản. {"\n\n"}1. Người dùng phải cung cấp thông tin chính xác.
          {"\n"}2. Không được sử dụng ứng dụng cho mục đích bất hợp pháp.
          {"\n"}3. Hệ thống có quyền đình chỉ tài khoản nếu phát hiện vi phạm.
          {"\n\n"}(Bạn có thể bổ sung nội dung thực tế sau này.)
        </Text>

        <TouchableOpacity
          className="bg-blue-500 py-3 rounded-2xl"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Tôi đã đọc và đồng ý
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
