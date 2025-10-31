export interface ErrorResponse<Data> {
  success: boolean;
  error?: Data;
}

export interface SuccessResponse<Data> {
  success: boolean;
  data: Data;
}

export interface SuccessPagingResponse<Data> {
  success: boolean;
  extracted_criteria?: Record<string, any>;
  pagination: {
    current_page: number;
    page_size: number;
    total_results: number;
    total_pages: number;
    has_more: boolean;
  };
  results: Data;
}

export type NoUndefinedField<T> = {
  [P in keyof T]-?: NoUndefinedField<NonNullable<T[P]>>;
};
