import {
  AxiosError,
  HttpStatusCode,
  isAxiosError as _isAxiosError,
} from "axios";

export function isAxiosError<T>(error: unknown): error is AxiosError<T> {
  return _isAxiosError(error);
}

export function isAxiosUnprocessableEntityError<FormError>(
  error: unknown
): error is AxiosError<FormError> {
  return (
    isAxiosError(error) &&
    error.response?.status === HttpStatusCode.UnprocessableEntity
  );
}

export function isAxiosBadRequestError<BadRequestError>(
  error: unknown
): error is AxiosError<BadRequestError> {
  return (
    isAxiosError(error) && error.response?.status === HttpStatusCode.BadRequest
  );
}

export function isAxiosUnauthorizedError<UnauthorizedError>(
  error: unknown
): error is AxiosError<UnauthorizedError> {
  return (
    isAxiosError(error) &&
    error.response?.status === HttpStatusCode.Unauthorized
  );
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("de-DE").format(value);
}

export function formatNumberToSocialStyle(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  })
    .format(value)
    .replace(".", ",")
    .toLowerCase();
}

export function isAxiosConflictError<ConflictError>(
  error: unknown
): error is AxiosError<ConflictError> {
  return (
    isAxiosError(error) && error.response?.status === HttpStatusCode.Conflict
  );
}
export type Detail = {
  field: string;
  message: string;
};
