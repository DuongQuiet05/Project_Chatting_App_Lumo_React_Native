package com.duong.lumo.services.impl.auth;


import com.duong.lumo.dto.request.auth.LoginRequest;
import com.duong.lumo.dto.request.auth.RegisterRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.exception.ForbiddenException;
import com.duong.lumo.model.entity.auth.BlacklistToken;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.Role;
import com.duong.lumo.model.entity.ids.AccountRoleId;
import com.duong.lumo.model.entity.weeks.AccountRole;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.RoleName;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.account.AccountRoleRepo;
import com.duong.lumo.repository.account.BlacklistTokenRepo;
import com.duong.lumo.repository.account.RoleRepo;
import com.duong.lumo.config.security.jwt.JwtTokenProvider;
import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.services.auth.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.ZoneId;
import java.util.*;

import static com.duong.lumo.constants.ConstantsValue.DEFAULT_BIO;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AccountRepo accountRepo;
    private final RoleRepo roleRepo;
    private final AccountRoleRepo accountRoleRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final BlacklistTokenRepo blacklistTokenRepo;
    private final EmailService emailService;

    @Override
    public ApiResponse<AccountResponse> register(RegisterRequest request) {
        if (accountRepo.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }
        if (accountRepo.existsByPhone(request.getPhone())) {
            throw new BadRequestException("Phone number already exists");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("Passwords do not match");
        }


        Account account = Account.builder()
                .fullName(request.getFullName())
                .displayName(request.getDisplayName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .bio(DEFAULT_BIO)
                .status(AccountStatus.NOT_ACTIVATED)
                .build();


        account = accountRepo.save(account);

        Role role = roleRepo.findByRoleName(RoleName.ROLE_USER)
                .orElseThrow(() -> new NoSuchElementException("Default role does not exist"));

        AccountRole accountRole = new AccountRole();
        accountRole.setId(new AccountRoleId(account.getId(), role.getId()));
        accountRole.setAccount(account);
        accountRole.setRole(role);
        accountRoleRepo.save(accountRole);

        List<RoleName> roles = accountRoleRepo.findRoleNamesByAccountId(account.getId());

        // Gửi OTP kích hoạt
//        accountActivationService.createActivationToken(account);

        AccountResponse dto = new AccountResponse(
                account.getId(),
                account.getFullName(),
                account.getDisplayName(),
                account.getEmail(),
                account.getPhone(),
                account.getBio(),
                account.getStatus(),
                roles.stream().map(Enum::name).toList()
        );

        return ApiResponse.success(dto, "Register successfully!");
    }


    @Override
    public ApiResponse<Map<String, String>> login(LoginRequest req) {
        Account acc = accountRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new BadRequestException("Email or password is incorrect"));

        if (!passwordEncoder.matches(req.getPassword(), acc.getPassword())) {
            // Trường hợp mật khẩu trong DB chưa được mã hóa (do thêm thủ công)
            // thì kiểm tra raw text luôn
            if (!req.getPassword().equals(acc.getPassword())) {
                throw new BadRequestException("Email or password is incorrect");
            }
        }

        if (acc.getStatus() == AccountStatus.BLOCKED) {
            throw new ForbiddenException("Account is locked");
        }



        AccountPrincipal principal = new AccountPrincipal(acc);
        String token = jwtTokenProvider.generateToken(principal);

        Map<String, String> data = Map.of("accessToken", token);

        return ApiResponse.success(data, "Login successful");
    }

    @Override
    public ApiResponse<String> logout(String token) {
        if (!StringUtils.hasText(token)) {
            throw new BadRequestException("Invalid token!");
        }

        Date expiry = jwtTokenProvider.getExpiryDateFromToken(token);

        BlacklistToken blacklist = new BlacklistToken();
        blacklist.setToken(token);
        blacklist.setExpiryDate(expiry.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime());

        blacklistTokenRepo.save(blacklist);

        return ApiResponse.success("Logout successful", "The token has been invalidated");
    }


//    @Override
//    @Transactional
//    public ApiResponse<Object> sendResetPasswordToken(String email) {
//        Account account = accountRepo.findByEmail(email)
//                .orElseThrow(() -> new NoSuchElementException("No account found with email: " + email));
//
//        final int TOKEN_EXP_MIN = 15;  // token sống 15'
//        final int THROTTLE_MIN = 20;   // 20' mới cho gửi lại
//
//        LocalDateTime now = LocalDateTime.now();
//
//        // khóa hàng nếu có token hiện có để chống spam song song
//        Optional<ResetPasswordToken> optExisting = resetPasswordTokenRepo.findAndLockByAccountId(account.getId());
//
//        if (optExisting.isPresent()) {
//            ResetPasswordToken existing = optExisting.get();
//
//            // lần gửi gần nhất = expiryDate - TOKEN_EXP_MIN
//            LocalDateTime lastSentAt = existing.getExpiryDate().minusMinutes(TOKEN_EXP_MIN);
//            LocalDateTime allowAfter = lastSentAt.plusMinutes(THROTTLE_MIN);
//
//            if (now.isBefore(allowAfter)) {
//                long secondsLeft = Duration.between(now, allowAfter).getSeconds();
//                long minLeft = secondsLeft / 60;
//                long secLeft = secondsLeft % 60;
//                throw new HttpBadRequest(
//                        String.format("You have just requested recently. Try again in %d minutes %d seconds.", minLeft, secLeft)
//                );
//            }
//
//            // qua cửa 20': XÓA token cũ rồi tạo mới
//            resetPasswordTokenRepo.deleteByAccount_Id(account.getId());
//        }
//
//        String token = UUID.randomUUID().toString();
//        ResetPasswordToken resetToken = new ResetPasswordToken(token, account, now.plusMinutes(TOKEN_EXP_MIN));
//        resetPasswordTokenRepo.save(resetToken);
//
//        String appBaseUrl = "http://localhost:8080";
//        String resetLink = appBaseUrl + "/reset-password?token=" + token;
//        String content = "Click the following link to reset your password: " + resetLink;
//
//        emailService.sendMail(account.getEmail(), "Password Reset", content);
//
//        return ApiResponse.success(null, "Password reset email has been sent!");
//    }
//
//
//    @Override
//    public ApiResponse<Object> resetPassword(String token, String newPassword) {
//        String PASSWORD_REGEX = "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$";
//
//        if (newPassword == null || !newPassword.matches(PASSWORD_REGEX)) {
//            throw new HttpBadRequest("Mật khẩu phải tối thiểu 8 ký tự, gồm cả chữ và số.");
//        }
//
//        ResetPasswordToken resetToken = resetPasswordTokenRepo.findByToken(token)
//                .orElseThrow(() -> new HttpBadRequest("Invalid token!"));
//
//        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
//            throw new HttpBadRequest("Token has expired!");
//        }
//
//
//        Account account = resetToken.getAccount();
//
//        if (passwordEncoder.matches(newPassword, account.getPassword())) {
//            throw new HttpBadRequest("The new password cannot be the same as the old password.");
//        }
//
//        account.setPassword(passwordEncoder.encode(newPassword));
//        accountRepo.save(account);
//
//        resetPasswordTokenRepo.delete(resetToken);
//
//        return ApiResponse.success(null, "Password has been reset successfully!");
//    }
//
//    @Override
//    public ApiResponse<Object> activateAccount(String email, String otp) {
//        accountActivationService.activateAccount(email, otp);
//        return ApiResponse.success(null, "Account activated successfully!");
//    }


}
