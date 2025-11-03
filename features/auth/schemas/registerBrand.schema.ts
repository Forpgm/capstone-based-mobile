import { z } from "zod";
const VIETNAM_PHONE_REGEX = /^(?:84|0)(3|5|7|8|9)\d{8}$/;
export const registerBrandSchema = z.object({
  email: z.email("Email không hợp lệ."),
  fullName: z.string("Vui lòng nhập họ tên chủ doanh nghiệp."),
  phone: z
    .string({ error: "Vui lòng nhập số điện thoại." })
    .trim()
    .regex(VIETNAM_PHONE_REGEX, "Số điện thoại không hợp lệ."),
  password: z
    .string({ error: "Vui lòng nhập mật khẩu." })
    .min(8, "Mật khẩu phải có ít nhất 8 ký tự."),
});

export type RegisterBrandType = z.infer<typeof registerBrandSchema>;
