import { loginAccount } from "@/apis/account.api";
import { LoginRequest } from "@/interface/dto/request/account/loginRequest";
import { LoginData } from "@/interface/dto/response/account/loginDataResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

type LoginError = AxiosError<ApiResponse<null>>;

export function useLogin() {
  const mutation = useMutation<
    ApiResponse<LoginData>,
    LoginError,
    LoginRequest
  >({
    mutationFn: (payload) => loginAccount(payload),
  });

  return {
    login: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
