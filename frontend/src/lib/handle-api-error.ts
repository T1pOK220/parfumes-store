import type {
  FieldValues,
  UseFormSetError,Path
} from "react-hook-form";

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiError {
  error: string;
  details?: ApiErrorDetail[];
}

export function handleApiError<T extends FieldValues>(
  err: ApiError,
  data: T,
  setError: UseFormSetError<T>,
) {
  let handled = false;

  err.details?.forEach((detail) => {
    if (detail.field in data) {
      setError(detail.field as Path<T>, {
  type: "server",
  message: detail.message,
});
      handled = true;
    }
  });

  if (!handled) {
    setError("root", {
      type: "server",
      message: err.error,
    });
  }
}