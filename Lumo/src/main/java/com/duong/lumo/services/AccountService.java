package com.duong.lumo.services;

import com.duong.lumo.dto.request.account.ChangeEmailRequest;
import com.duong.lumo.dto.request.account.ChangePhoneRequest;
import com.duong.lumo.dto.request.account.UpdateProfileRequest;
import com.duong.lumo.dto.request.account.VerifyOtpRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.dto.response.account.MeProfileResponse;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.security.principle.AccountPrincipal;

import java.util.List;

public interface AccountService {
    ApiResponse<MeProfileResponse> getCurrentAccount(AccountPrincipal principal);

    ApiResponse<MeProfileResponse> updateProfile(UpdateProfileRequest request,
                                                 AccountPrincipal principal);

    // đổi email hoặc phone
    ApiResponse<MeProfileResponse> changeEmail(ChangeEmailRequest request,
                                               AccountPrincipal principal);

    ApiResponse<MeProfileResponse> changePhone(ChangePhoneRequest request,
                                               AccountPrincipal principal);

    ApiResponse<MeProfileResponse> confirmEmailChange(VerifyOtpRequest request,
                                                      AccountPrincipal principal);

    ApiResponse<MeProfileResponse> confirmPhoneChange(VerifyOtpRequest request,
                                                      AccountPrincipal principal);



    // xác thực email hoặc phone
    ApiResponse<Object> sendEmailVerification(AccountPrincipal principal);

    ApiResponse<Object> sendPhoneVerification(AccountPrincipal principal);

    ApiResponse<MeProfileResponse> verifyEmailOtp(VerifyOtpRequest request,
                                                  AccountPrincipal principal);

    ApiResponse<MeProfileResponse> verifyPhoneOtp(VerifyOtpRequest request,
                                                  AccountPrincipal principal);
}
