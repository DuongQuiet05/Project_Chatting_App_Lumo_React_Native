package com.duong.lumo.controller;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.account.ChangeEmailRequest;
import com.duong.lumo.dto.request.account.ChangePhoneRequest;
import com.duong.lumo.dto.request.account.UpdateProfileRequest;
import com.duong.lumo.dto.request.account.VerifyOtpRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.MeProfileResponse;
import com.duong.lumo.services.AccountService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import static com.duong.lumo.constants.ConstantsValue.API_VERSION;

@RestController
@RequestMapping(
        value = API_VERSION + "/accounts",
        produces = MediaType.APPLICATION_JSON_VALUE
)
@RequiredArgsConstructor
@Tag(
        name = "Account",
        description = "APIs for managing account information, email/phone changes, and OTP verification"
)
public class AccountController {

    private final AccountService accountService;

    @Operation(
            summary = "Get current logged-in account details",
            description = "Returns detailed profile information of the currently authenticated account."
    )
    @GetMapping("/me")
    public ApiResponse<MeProfileResponse> getMe(
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.getCurrentAccount(principal);
    }

    @Operation(
            summary = "Update current user's profile",
            description = "Allows the authenticated user to update their profile information such as full name, display name, avatar, and bio."
    )
    @PutMapping("/me/profile")
    public ResponseEntity<ApiResponse<MeProfileResponse>> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request,
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        ApiResponse<MeProfileResponse> response = accountService.updateProfile(request, principal);
        return ResponseEntity.ok(response);
    }


    @Operation(
            summary = "Request to change email",
            description = "Sends an OTP to the new email address to confirm the change."
    )
    @PutMapping(
            value = "/change-email",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> changeEmail(
            @Valid @RequestBody ChangeEmailRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.changeEmail(request, principal);
    }

    @Operation(
            summary = "Confirm email change via OTP",
            description = "Verifies the OTP sent to the new email and completes the email change process."
    )
    @PostMapping(
            value = "/confirm-email-change",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> confirmEmailChange(
            @Valid @RequestBody VerifyOtpRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.confirmEmailChange(request, principal);
    }

    @Operation(
            summary = "Request to change phone number",
            description = "Sends an OTP to the new phone number to confirm the change."
    )
    @PutMapping(
            value = "/change-phone",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> changePhone(
            @Valid @RequestBody ChangePhoneRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.changePhone(request, principal);
    }

    @Operation(
            summary = "Confirm phone number change via OTP",
            description = "Verifies the OTP sent to the new phone number and completes the change process."
    )
    @PostMapping(
            value = "/confirm-phone-change",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> confirmPhoneChange(
            @Valid @RequestBody VerifyOtpRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.confirmPhoneChange(request, principal);
    }

    @Operation(
            summary = "Send email verification code",
            description = "Resends an OTP to the current email for verification purposes."
    )
    @PostMapping("/send-email-verification")
    public ApiResponse<Object> sendEmailVerification(
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.sendEmailVerification(principal);
    }

    @Operation(
            summary = "Send phone verification code",
            description = "Resends an OTP to the current phone number for verification purposes."
    )
    @PostMapping("/send-phone-verification")
    public ApiResponse<Object> sendPhoneVerification(
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.sendPhoneVerification(principal);
    }

    @Operation(
            summary = "Verify email with OTP",
            description = "Verifies the current email using an OTP code."
    )
    @PostMapping(
            value = "/verify-email",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> verifyEmail(
            @Valid @RequestBody VerifyOtpRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.verifyEmailOtp(request, principal);
    }

    @Operation(
            summary = "Verify phone number with OTP",
            description = "Verifies the current phone number using an OTP code."
    )
    @PostMapping(
            value = "/verify-phone",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<MeProfileResponse> verifyPhone(
            @Valid @RequestBody VerifyOtpRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return accountService.verifyPhoneOtp(request, principal);
    }
}
