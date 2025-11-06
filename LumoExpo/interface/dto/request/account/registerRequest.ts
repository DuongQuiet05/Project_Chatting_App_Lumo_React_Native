// RegisterRequest giống hệt bên BE
export type RegisterRequest = {
  fullName: string;
  displayName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
};
