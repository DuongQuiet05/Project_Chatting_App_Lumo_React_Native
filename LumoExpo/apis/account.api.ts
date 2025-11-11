import { LoginRequest } from "@/interface/dto/request/account/loginRequest";
import { LoginData } from "@/interface/dto/response/account/loginDataResponse";
import { MeProfile } from "@/interface/dto/response/account/meProfileResponse";
import { clearAccessToken, getAccessToken } from "@/utils/auth/authStorage";
import { API_VERSION } from "./../constant/apiConstanst";
import { RegisterRequest } from "./../interface/dto/request/account/registerRequest";
import { AccountResponse } from "./../interface/dto/response/account/accountResponse";
import { ApiResponse } from "./../interface/dto/response/apiResponse";
import { axiosInstance } from "./axiosInstance";

export async function registerAccount(
  payload: RegisterRequest
): Promise<ApiResponse<AccountResponse>> {
  const res = await axiosInstance.post<ApiResponse<AccountResponse>>(
    `${API_VERSION}/auth/register`,
    payload
  );
  return res.data;
}

export async function loginAccount(
  payload: LoginRequest
): Promise<ApiResponse<LoginData>> {
  const res = await axiosInstance.post<ApiResponse<LoginData>>(
    `${API_VERSION}/auth/login`,
    payload
  );
  return res.data;
}

export async function logoutAccount(): Promise<ApiResponse<string>> {
  try {
    // Lấy token từ AsyncStorage
    const token = await getAccessToken();

    if (!token) {
      throw new Error("No token found, user is already logged out.");
    }

    // Gửi request logout tới backend với token
    const response = await axiosInstance.post<ApiResponse<string>>(
      `${API_VERSION}/auth/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`, // Gửi token trong header Authorization
        },
      }
    );

    // Xóa token khỏi AsyncStorage sau khi logout thành công
    await clearAccessToken();

    return response.data;
  } catch (error: any) {
    // Xử lý lỗi nếu có
    throw new Error(error?.response?.data?.message || "Logout failed.");
  }
}

/**
 * Get current logged-in user profile
 * @returns MeProfile object with user details
 */
export async function getMeProfile(): Promise<MeProfile> {
  const res = await axiosInstance.get<ApiResponse<MeProfile>>(
    `${API_VERSION}/accounts/me`
  );

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.message || "Failed to load profile");
  }

  return res.data.data;
}
