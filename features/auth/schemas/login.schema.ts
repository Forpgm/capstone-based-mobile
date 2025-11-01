import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Email không hợp lệ."),

  password: z.string().nonempty("Vui lòng nhập mật khẩu."),
});

export type LoginType = z.infer<typeof loginSchema>;
