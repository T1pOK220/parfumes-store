import "@tanstack/react-query";
import type { ApiError } from "./ApiError";

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError;
  }
}