import { SuccessResponse } from "./response.type";

export type GetMeSuccessResponse = SuccessResponse<{
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string | null;
  avatarUrl: string | null;
  role: string;
  status: string;
}>;
export type GetMeResponse = {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string | null;
  avatarUrl: string | null;
  role: string;
  status: string;
};
