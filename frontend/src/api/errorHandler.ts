import axios, { AxiosError } from "axios";
import { type ApiError, isApiErrorResponse } from "./api-error";
export function createApiError(error: AxiosError): ApiError {
  if (!error.response) {
    return {
      type: "NETWORK",
      status: 0,
      code:
        error.code === "ECONNABORTED" || error.code === "ETIMEDOUT"
          ? "TIMEOUT"
          : error.code === "ERR_CANCELED"
            ? "CANCELED"
            : "NETWORK_ERROR",
      error: error.message,
    };
  }

  const { status, data } = error.response;

  if (isApiErrorResponse(data)) {
    return {
      type: "HTTP",
      status,
      code: data.code,
      error: data.error,
      details: data.details,
      requestId: data.requestId,
    };
  }
  return {
    type: "HTTP",
    status,
    code: "UNKNOWN_ERROR",
    error: error.message,
  };
}
export function toApiError(error: unknown): ApiError {
    console.log(error)
  if (axios.isAxiosError(error)) {
   return createApiError(error);
  }
  return {
    type: "NETWORK",
    status: 0,
    code: "UNKNOWN_ERROR",
    error: error instanceof Error ? error.message : "Unknown error",
  };
}