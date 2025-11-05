import { URL_LOGIN, URL_REGISTER_BRAND } from "@/apis/auth.api";
import {
  getAccessTokenFromAsyncStorage,
  saveAccessToken,
  saveProfile,
} from "@/utils/auth";
import axios, { type AxiosInstance } from "axios";
class AxiosClient {
  public accessToken: string;

  public apiClient: AxiosInstance;
  public aiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: process.env.EXPO_PUBLIC_API_URL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });
    this.aiClient = axios.create({
      baseURL: process.env.EXPO_PUBLIC_AI_URL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });
    this.apiClient.interceptors.response.use((response) => {
      const { url } = response.config;
      if (url === URL_LOGIN || url === URL_REGISTER_BRAND) {
        this.accessToken = response.data;
        saveAccessToken(this.accessToken);
        saveProfile(response.data.data);
      }
      return response;
    });
  }
  async init() {
    this.accessToken = await getAccessTokenFromAsyncStorage();
  }
}
const aiClient = new AxiosClient().aiClient;
const axiosClient = new AxiosClient().apiClient;
export { aiClient, axiosClient };
