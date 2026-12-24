import axios from 'axios';

export function getErrorMessage(
  error: unknown,
  fallback = 'Failed to process request. Please try again.'
): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || error.message || fallback;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}