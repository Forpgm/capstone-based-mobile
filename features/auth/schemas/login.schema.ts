import { z } from "zod";

export const loginSchema = z.object({
  emailOrPhone: z.string().min(1, "Email/Số điện thoại không được để trống."),
  password: z.string().min(1, "Mật khẩu không được để trống."),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
