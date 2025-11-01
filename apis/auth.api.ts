import { axiosClient } from "@/configs/axiosClient.config";
import { LoginRequest, LoginResponse } from "@/types/auth.types";

export const URL_LOGIN = "auth/login/mobile";

const authApi = {
  login: (body: LoginRequest) =>
    axiosClient.post<LoginResponse>(`${URL_LOGIN}`, body),
};
export default authApi;
