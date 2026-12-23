export type ApiErrorDetail = {
  field: string;
  message: string;
};

export type ApiErrorResponse = {
  code: string;
  error: string;
  details?: ApiErrorDetail[];
  requestId?: string;
};

export type ApiError = ApiErrorResponse & {
  type: "HTTP" | "NETWORK";
  status: number; 
}
export function isApiErrorResponse(data: unknown): data is ApiErrorResponse {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return typeof d.code === "string" && typeof d.error === "string";
}