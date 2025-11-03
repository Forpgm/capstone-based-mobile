// errorMapping.ts
export const errorMessages: Record<string, string> = {
  // General Errors
  E_100_500_001: "Đã xảy ra lỗi không mong muốn.",
  E_101_500_001: "Đã xảy ra lỗi trong dịch vụ xác thực.",
  E_100_500_002:
    "Đã xảy ra lỗi trong khi xử lý yêu cầu nội bộ. Nguyên nhân: '{0}'.",

  // Bad Request
  E_100_400_001: "Tham số yêu cầu không hợp lệ '{0}'.",
  E_100_400_002: "Phương thức yêu cầu không được hỗ trợ.",
  E_100_400_003: "Đường dẫn tài nguyên '{0}' không tồn tại.",
  E_100_400_004: "Yêu cầu không hợp lệ.",
  E_100_400_005: "Loại tệp không hợp lệ.",
  E_100_400_006: "Kích thước tệp vượt quá giới hạn.",
  E_100_400_007: "Quyết định xác minh không hợp lệ.",
  E_100_400_008: "Thương hiệu đang không hoạt động.",
  E_100_400_009: "Kích thước trang không được vượt quá {0}.",
  E_100_400_010: "Kích thước trang phải tối thiểu {0}.",
  E_100_400_011: "Số trang phải tối thiểu 1.",
  E_100_400_012: "Tất cả tài liệu phải được duyệt trước khi kết thúc.",
  E_100_400_013: "Thiếu tài liệu bắt buộc '{0}'.",

  // Unauthorized / Forbidden
  E_100_401_001: "Không có quyền truy cập. Token bị thiếu hoặc không hợp lệ.",
  E_100_403_001: "Truy cập bị từ chối.",

  // User Management
  E_100_404_001: "Người dùng '{0}' không tồn tại.",
  E_100_404_002: "Vai trò '{0}' không tồn tại.",
  E_100_404_003: "Tài nguyên '{0}' không tồn tại.",
  E_100_404_004: "Thương hiệu '{0}' không tồn tại.",
  E_100_404_005: "Quầy '{0}' không tồn tại.",
  E_100_404_006: "Thông tin thuê '{0}' không tồn tại.",
  E_100_404_007: "Trung tâm thương mại '{0}' không tồn tại.",
  E_100_404_008: "Công việc '{0}' không tồn tại.",
  E_100_404_009: "Onboarding '{0}' không tồn tại.",
  E_100_404_010: "Danh mục '{0}' không tồn tại.",
  E_100_404_011: "Tài liệu '{0}' không tồn tại.",

  E_100_409_001: "Người dùng với email này đã tồn tại.",
  E_100_409_002: "Người dùng với số điện thoại này đã tồn tại.",
  E_100_409_003: "Quá trình onboarding đã hoàn tất.",

  // Authentication
  E_201_401_001: "Email hoặc mật khẩu không đúng.",
};
