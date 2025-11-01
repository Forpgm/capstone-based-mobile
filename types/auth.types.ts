import { SuccessResponse } from "./response.type";

export interface LoginRequest {
  email: string;
  password: string;
  device: {
    brand: string;
    uniqueId: string;
    fcmToken: string;
    osVersion: string;
  };
}
export type LoginResponse = SuccessResponse<{
  email: string;
  password: string;
  device: {
    brand: string;
    uniqueId: string;
    fcmToken: string;
    osVersion: string;
  };
}>;
