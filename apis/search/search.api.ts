import { aiClient } from "@/configs/axiosClient.config";
import { PublicSearchProps } from "@/types/publicSearch.types";
import { SuccessPagingResponse } from "@/types/response.type";

export const URL_LOGIN = "login";
export const URL_REGISTER = "register";
export const URL_LOGOUT = "logout";
export const URL_PUBLIC_SEARCH = "pub/search/malls";

const searchApi = {
  publicSearch: (query: string) =>
    aiClient.get<SuccessPagingResponse<PublicSearchProps[]>>(
      `${URL_PUBLIC_SEARCH}?q=${query}`
    ),
};
export default searchApi;
