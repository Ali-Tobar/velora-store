import axios from "axios";

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";

// Turn whatever the API returned into a readable message.
const extractMessage = (value: unknown): string | null => {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  if (value && typeof value === "object") {
    const data = value as { message?: unknown; error?: unknown };

    if (typeof data.message === "string" && data.message.trim()) {
      return data.message.trim();
    }

    if (typeof data.error === "string" && data.error.trim()) {
      return data.error.trim();
    }
  }

  return null;
};

const axiosErrorHandler = (error: unknown): string => {
  // Cancelled requests are expected when a page unmounts.
  if (axios.isCancel(error)) {
    return "Request was cancelled";
  }

  if (axios.isAxiosError(error)) {
    return (
      extractMessage(error.response?.data) ??
      extractMessage(error.message) ??
      FALLBACK_MESSAGE
    );
  }

  if (error instanceof Error) {
    return extractMessage(error.message) ?? FALLBACK_MESSAGE;
  }

  return FALLBACK_MESSAGE;
};

export default axiosErrorHandler;
