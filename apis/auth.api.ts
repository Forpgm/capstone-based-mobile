import { axiosClient } from "@/configs/axiosClient.config";
import {
  LoginRequest,
  LoginResponse,
  RegisterBrandRequest,
  RegisterBrandResponse,
} from "@/features/auth/types/auth.types";

export const URL_LOGIN = "auth/login/mobile";
export const URL_REGISTER_BRAND = "brands/brand-owners/register/owner";

const authApi = {
  login: (body: LoginRequest) =>
    axiosClient.post<LoginResponse>(`${URL_LOGIN}`, body),
  registerBrand: (body: RegisterBrandRequest) =>
    axiosClient.post<RegisterBrandResponse>(`${URL_REGISTER_BRAND}`, body),
};
export default authApi;
