import { GetMeResponse } from "@/features/auth/types/user.types";
import AsyncStorage from "@react-native-async-storage/async-storage";
export const saveAccessToken = async (accessToken: string) => {
  try {
    await AsyncStorage.setItem("access_token", accessToken);
  } catch (error) {
    console.error("Error saving tokens", error);
  }
};

export const getAccessTokenFromAsyncStorage = async () => {
  return (await AsyncStorage.getItem("access_token")) || "";
};

export const clearTokens = async () => {
  try {
    await AsyncStorage.removeItem("access_token");
  } catch (error) {
    console.error("Error clearing tokens", error);
  }
};

export const saveProfile = async (profile: GetMeResponse) => {
  await AsyncStorage.setItem("profile", JSON.stringify(profile));
};
