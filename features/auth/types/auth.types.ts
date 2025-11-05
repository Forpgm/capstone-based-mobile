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
  accessToken: string;
  expiresIn: number;
  deviceId: string;
  deviceTokenId: string;
  requiresOtp: boolean;
  onboardingStatus: string;
}>;

export interface RegisterBrandRequest {
  legalRepresentative: {
    fullName: string;
    phone: string;
    email: string;
  };
  password: string;
}
export type RegisterBrandResponse = SuccessResponse<{
  data: {
    userId: string;
    onboardingId: string;
    token: string;
    currentStep: string;
  };
}>;
