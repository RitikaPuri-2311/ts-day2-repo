export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
}

export type ApiResponse<T> =
  | SuccessResponse<T>
  | ErrorResponse;