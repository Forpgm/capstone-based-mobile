import axios, { type AxiosInstance } from "axios";
class AxiosClient {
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
  }
}
const aiClient = new AxiosClient().aiClient;
const axiosClient = new AxiosClient().apiClient;
export { aiClient, axiosClient };
