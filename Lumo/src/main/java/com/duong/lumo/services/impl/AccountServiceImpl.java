package com.duong.lumo.services.impl;

import com.duong.lumo.dto.request.account.ChangeEmailRequest;
import com.duong.lumo.dto.request.account.ChangePhoneRequest;
import com.duong.lumo.dto.request.account.UpdateProfileRequest;
import com.duong.lumo.dto.request.account.VerifyOtpRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.MeProfileResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.auth.AccountVerifyToken;
import com.duong.lumo.model.entity.weeks.AccountChangeRequest;
import com.duong.lumo.model.enums.AccountChangeType;
import com.duong.lumo.repository.account.AccountChangeRequestRepo;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.account.AccountVerifyRepo;
import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.services.AccountService;
import com.duong.lumo.services.impl.auth.EmailService;
import com.duong.lumo.utils.OtpUtil;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final AccountRepo accountRepo;
    private final AccountVerifyRepo accountVerifyRepo;
    private final AccountChangeRequestRepo accountChangeRequestRepo;
    private final EmailService emailService;

    private static final long CHANGE_INTERVAL_MINUTES = 10L;
    private static final long OTP_EXPIRE_MINUTES = 10L;

    // ================= PUBLIC METHODS =================

    @Override
    public ApiResponse<MeProfileResponse> getCurrentAccount(AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);
        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Get current account successfully.");
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> updateProfile(UpdateProfileRequest request,
                                                        AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        acc.setFullName(request.getFullName());
        acc.setDisplayName(request.getDisplayName());
        acc.setAvatarUrl(request.getAvatarUrl());
        acc.setBio(request.getBio());

        accountRepo.save(acc);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Profile updated successfully.");
    }

    // ========== CHANGE EMAIL & PHONE (REQUEST + CONFIRM BY OTP) ==========

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> changeEmail(ChangeEmailRequest request,
                                                      AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        String newEmail = request.getNewEmail().trim().toLowerCase();

        if (acc.getEmail() != null && acc.getEmail().equalsIgnoreCase(newEmail)) {
            throw new BadRequestException("New email must be different from current email.");
        }

        // cooldown dựa trên lần ĐÃ đổi email thành công gần nhất
        checkEmailChangeCooldown(acc);

        if (accountRepo.existsByEmail(newEmail)) {
            throw new BadRequestException("Email is already in use.");
        }

        // xoá request cũ (nếu có) rồi tạo request mới
        accountChangeRequestRepo.deleteByAccountAndType(acc, AccountChangeType.EMAIL);
        AccountChangeRequest changeRequest = createOrUpdateChangeRequest(
                acc,
                AccountChangeType.EMAIL,
                newEmail
        );

        String subject = "[Lumo] Confirm your new email address";
        String content = buildEmailChangeContent(
                acc.getDisplayName(),
                changeRequest.getOtp(),
                newEmail
        );

        // gửi OTP tới email mới
        emailService.sendMail(acc.getEmail(), subject, content);

        MeProfileResponse dto = toMeProfileResponse(acc); // profile hiện tại, chưa đổi
        return ApiResponse.success(
                dto,
                "OTP has been sent to your email. Please confirm to complete the change."
        );
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> confirmEmailChange(VerifyOtpRequest request,
                                                             AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        AccountChangeRequest changeReq = accountChangeRequestRepo
                .findByAccountAndTypeAndOtp(acc, AccountChangeType.EMAIL, request.getOtp())
                .orElseThrow(() -> new BadRequestException("Invalid OTP."));

        if (changeReq.getExpiryDate().isBefore(LocalDateTime.now())) {
            accountChangeRequestRepo.delete(changeReq);
            throw new BadRequestException("OTP has expired.");
        }

        String newEmail = changeReq.getNewValue();

        // phòng trường hợp email đã bị dùng rồi trong lúc chờ confirm
        if (accountRepo.existsByEmail(newEmail)) {
            accountChangeRequestRepo.delete(changeReq);
            throw new BadRequestException("Email is already in use.");
        }

        acc.setEmail(newEmail);
        acc.setEmailVerified(true); // đã confirm đổi = email mới đã verified
        acc.setLastEmailChangedAt(LocalDateTime.now());

        accountRepo.save(acc);
        accountChangeRequestRepo.delete(changeReq);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Email changed and verified successfully.");
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> changePhone(ChangePhoneRequest request,
                                                      AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        // cần email để gửi OTP
        if (acc.getEmail() == null || acc.getEmail().isBlank()) {
            throw new BadRequestException("Email is required to verify your phone. Please set your email first.");
        }

        String newPhone = request.getNewPhone().trim();

        if (acc.getPhone() != null && acc.getPhone().equals(newPhone)) {
            throw new BadRequestException("New phone number must be different from current phone.");
        }

        // cooldown 10 phút dựa trên lần ĐÃ đổi phone thành công
        checkPhoneChangeCooldown(acc);

        if (accountRepo.existsByPhone(newPhone)) {
            throw new BadRequestException("Phone number is already in use.");
        }

        // xoá request cũ rồi tạo request mới
        accountChangeRequestRepo.deleteByAccountAndType(acc, AccountChangeType.PHONE);
        AccountChangeRequest changeRequest = createOrUpdateChangeRequest(
                acc,
                AccountChangeType.PHONE,
                newPhone
        );

        String subject = "[Lumo] Verify your new phone number";
        String content = buildPhoneChangeContent(
                acc.getDisplayName(),
                changeRequest.getOtp(),
                newPhone
        );

        // gửi OTP xác thực số điện thoại qua email tài khoản
        emailService.sendMail(acc.getEmail(), subject, content);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "OTP has been sent to your email.");
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> confirmPhoneChange(VerifyOtpRequest request,
                                                             AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        AccountChangeRequest changeReq = accountChangeRequestRepo
                .findByAccountAndTypeAndOtp(acc, AccountChangeType.PHONE, request.getOtp())
                .orElseThrow(() -> new BadRequestException("Invalid OTP."));

        if (changeReq.getExpiryDate().isBefore(LocalDateTime.now())) {
            accountChangeRequestRepo.delete(changeReq);
            throw new BadRequestException("OTP has expired.");
        }

        String newPhone = changeReq.getNewValue();

        if (accountRepo.existsByPhone(newPhone)) {
            accountChangeRequestRepo.delete(changeReq);
            throw new BadRequestException("Phone number is already in use.");
        }

        acc.setPhone(newPhone);
        acc.setPhoneVerified(true); // đổi + confirm = verified luôn
        acc.setLastPhoneChangedAt(LocalDateTime.now());

        accountRepo.save(acc);
        accountChangeRequestRepo.delete(changeReq);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Phone number changed and verified successfully.");
    }

    // ========== VERIFY CURRENT EMAIL & PHONE (KHÔNG ĐỔI, CHỈ XÁC THỰC) ==========

    @Override
    @Transactional
    public ApiResponse<Object> sendEmailVerification(AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        if (acc.getEmail() == null || acc.getEmail().isBlank()) {
            throw new BadRequestException("Email is not set. Please update your email first.");
        }

        if (acc.isEmailVerified()) {
            throw new BadRequestException("Email is already verified.");
        }

        AccountVerifyToken token = createOrRefreshOtp(acc);

        String subject = "[Lumo] Verify your email";
        String content = buildEmailVerificationContent(acc.getDisplayName(), token.getOtp());

        emailService.sendMail(acc.getEmail(), subject, content);

        return ApiResponse.success(null, "Verification OTP has been sent to your email.");
    }

    @Override
    @Transactional
    public ApiResponse<Object> sendPhoneVerification(AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        if (acc.getPhone() == null || acc.getPhone().isBlank()) {
            throw new BadRequestException("Phone number is not set. Please update your phone first.");
        }

        if (acc.getEmail() == null || acc.getEmail().isBlank()) {
            throw new BadRequestException("Email is required to send verification OTP.");
        }

        if (acc.isPhoneVerified()) {
            throw new BadRequestException("Phone number is already verified.");
        }

        AccountVerifyToken token = createOrRefreshOtp(acc);

        String subject = "[Lumo] Verify your phone number";
        String content = buildPhoneVerificationContent(
                acc.getDisplayName(),
                token.getOtp(),
                acc.getPhone()
        );

        emailService.sendMail(acc.getEmail(), subject, content);

        return ApiResponse.success(null, "Verification OTP for phone has been sent to your email.");
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> verifyEmailOtp(VerifyOtpRequest request,
                                                         AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        if (acc.isEmailVerified()) {
            throw new BadRequestException("Email is already verified.");
        }

        AccountVerifyToken token = accountVerifyRepo
                .findByAccountAndOtp(acc, request.getOtp())
                .orElseThrow(() -> new BadRequestException("Invalid OTP."));

        if (token.getExpiryDate().isBefore(LocalDateTime.now())) {
            accountVerifyRepo.delete(token);
            throw new BadRequestException("OTP has expired.");
        }

        acc.setEmailVerified(true);
        accountVerifyRepo.delete(token);
        accountRepo.save(acc);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Email verified successfully.");
    }

    @Override
    @Transactional
    public ApiResponse<MeProfileResponse> verifyPhoneOtp(VerifyOtpRequest request,
                                                         AccountPrincipal principal) {
        Account acc = getAccountOrThrow(principal);

        if (acc.isPhoneVerified()) {
            throw new BadRequestException("Phone number is already verified.");
        }

        AccountVerifyToken token = accountVerifyRepo
                .findByAccountAndOtp(acc, request.getOtp())
                .orElseThrow(() -> new BadRequestException("Invalid OTP."));

        if (token.getExpiryDate().isBefore(LocalDateTime.now())) {
            accountVerifyRepo.delete(token);
            throw new BadRequestException("OTP has expired.");
        }

        acc.setPhoneVerified(true);
        accountVerifyRepo.delete(token);
        accountRepo.save(acc);

        MeProfileResponse dto = toMeProfileResponse(acc);
        return ApiResponse.success(dto, "Phone number verified successfully.");
    }

    // ================= HELPER METHODS =================

    /**
     * Tạo hoặc update OTP verify email/phone hiện tại.
     * Mỗi account chỉ 1 token → nếu đã có thì UPDATE, chưa có thì INSERT.
     */
    private AccountVerifyToken createOrRefreshOtp(Account acc) {
        String otp = OtpUtil.generateOtp(6);
        LocalDateTime expiry = LocalDateTime.now().plusMinutes(OTP_EXPIRE_MINUTES);

        return accountVerifyRepo.findByAccount(acc)
                .map(token -> {
                    token.setOtp(otp);
                    token.setExpiryDate(expiry);
                    return accountVerifyRepo.save(token);
                })
                .orElseGet(() -> {
                    AccountVerifyToken token = new AccountVerifyToken();
                    token.setAccount(acc);
                    token.setOtp(otp);
                    token.setExpiryDate(expiry);
                    return accountVerifyRepo.save(token);
                });
    }

    private Account getAccountOrThrow(AccountPrincipal principal) {
        Integer accountId = principal.getId();

        return accountRepo.findById(accountId)
                .orElseThrow(() -> new NoSuchElementException("Account not found."));
    }

    private void checkEmailChangeCooldown(Account acc) {
        LocalDateTime lastChange = acc.getLastEmailChangedAt();
        if (lastChange == null) return;

        LocalDateTime limitTime = LocalDateTime.now().minusMinutes(CHANGE_INTERVAL_MINUTES);
        if (lastChange.isAfter(limitTime)) {
            throw new BadRequestException(
                    "You can only change your email once every " + CHANGE_INTERVAL_MINUTES + " minutes."
            );
        }
    }

    private void checkPhoneChangeCooldown(Account acc) {
        LocalDateTime lastChange = acc.getLastPhoneChangedAt();
        if (lastChange == null) return;

        LocalDateTime limitTime = LocalDateTime.now().minusMinutes(CHANGE_INTERVAL_MINUTES);
        if (lastChange.isAfter(limitTime)) {
            throw new BadRequestException(
                    "You can only change your phone number once every " + CHANGE_INTERVAL_MINUTES + " minutes."
            );
        }
    }

    private MeProfileResponse toMeProfileResponse(Account acc) {
        List<String> roles = acc.getAccountRoles().stream()
                .map(ar -> ar.getRole().getRoleName().name())
                .toList();

        return MeProfileResponse.builder()
                .id(acc.getId())
                .fullName(acc.getFullName())
                .displayName(acc.getDisplayName())
                .email(acc.getEmail())
                .phone(acc.getPhone())
                .avatarUrl(acc.getAvatarUrl())
                .bio(acc.getBio())
                .status(acc.getStatus())
                .presenceStatus(acc.getPresenceStatus())
                .lastOnlineAt(acc.getLastOnlineAt())
                .phoneVerified(acc.isPhoneVerified())
                .emailVerified(acc.isEmailVerified())
                .createdAt(acc.getCreatedAt())
                .roles(roles)
                .build();
    }

    /**
     * Tạo request đổi email/phone (AccountChangeRequest).
     * Vì mình đã deleteByAccountAndType() trước khi gọi, nên ở đây cứ save mới là đủ.
     */
    private AccountChangeRequest createOrUpdateChangeRequest(Account acc,
                                                             AccountChangeType type,
                                                             String newValue) {
        String otp = OtpUtil.generateOtp(6);

        AccountChangeRequest req = AccountChangeRequest.builder()
                .account(acc)
                .type(type)
                .newValue(newValue)
                .otp(otp)
                .expiryDate(LocalDateTime.now().plusMinutes(OTP_EXPIRE_MINUTES))
                .build();

        return accountChangeRequestRepo.save(req);
    }

    private String buildEmailVerificationContent(String displayName, String otp) {
        return """
                <h3>Hello %s,</h3>
                <p>Your email verification code is:</p>
                <h2>%s</h2>
                <p>This code will expire in %d minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
                <br/>
                <p>Best regards,<br/>Lumo Team</p>
                """.formatted(displayName, otp, OTP_EXPIRE_MINUTES);
    }

    private String buildPhoneVerificationContent(String displayName, String otp, String phone) {
        return """
                <h3>Hello %s,</h3>
                <p>You requested to verify your phone number: <b>%s</b></p>
                <p>Your verification code is:</p>
                <h2>%s</h2>
                <p>This code will expire in %d minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
                <br/>
                <p>Best regards,<br/>Lumo Team</p>
                """.formatted(displayName, phone, otp, OTP_EXPIRE_MINUTES);
    }

    private String buildEmailChangeContent(String displayName, String otp, String newEmail) {
        return """
                <h3>Hello %s,</h3>
                <p>You requested to change your email to: <b>%s</b></p>
                <p>Your confirmation code is:</p>
                <h2>%s</h2>
                <p>This code will expire in %d minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
                <br/>
                <p>Best regards,<br/>Lumo Team</p>
                """.formatted(displayName, newEmail, otp, OTP_EXPIRE_MINUTES);
    }

    private String buildPhoneChangeContent(String displayName, String otp, String newPhone) {
        return """
                <h3>Hello %s,</h3>
                <p>You requested to change your phone number to: <b>%s</b></p>
                <p>Your confirmation code is:</p>
                <h2>%s</h2>
                <p>This code will expire in %d minutes.</p>
                <p>If you did not request this, please ignore this email.</p>
                <br/>
                <p>Best regards,<br/>Lumo Team</p>
                """.formatted(displayName, newPhone, otp, OTP_EXPIRE_MINUTES);
    }

}
