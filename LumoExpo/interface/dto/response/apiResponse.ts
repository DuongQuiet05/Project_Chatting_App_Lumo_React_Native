// Giống ApiResponse<T> bên backend
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T | null;
  errors: any[] | null;
  timestamp: string;
};
