import { registerAccount } from "@/apis/account.api";
import { RegisterRequest } from "@/interface/dto/request/account/registerRequest";
import { AccountResponse } from "@/interface/dto/response/account/accountResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";

type RegisterVariables = RegisterRequest;

type RegisterError = AxiosError<ApiResponse<null>>;

export function useRegister() {
  const mutation = useMutation<
    ApiResponse<AccountResponse>,
    RegisterError,
    RegisterVariables
  >({
    mutationFn: (payload) => registerAccount(payload),
  });

  return {
    register: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
