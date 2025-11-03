import { aiClient } from "@/configs/axiosClient.config";
import { PublicSearchProps } from "@/features/auth/types/publicSearch.types";
import { SuccessPagingResponse } from "@/features/auth/types/response.type";

export const URL_PUBLIC_SEARCH = "pub/search/malls";

const searchApi = {
  publicSearch: (query: string) =>
    aiClient.get<SuccessPagingResponse<PublicSearchProps[]>>(
      `${URL_PUBLIC_SEARCH}?q=${query}`
    ),
};
export default searchApi;
