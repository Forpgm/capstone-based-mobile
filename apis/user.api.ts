import { axiosClient } from "@/configs/axiosClient.config";
import { GetMeSuccessResponse } from "@/features/auth/types/user.types";

export const URL_GET_ME = "users/me";

const userApi = {
  getMe: () => axiosClient.get<GetMeSuccessResponse>(`${URL_GET_ME}`),
};
export default userApi;
