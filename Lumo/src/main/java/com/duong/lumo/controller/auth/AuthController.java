package com.duong.lumo.controller.auth;

import com.duong.lumo.dto.request.auth.LoginRequest;
import com.duong.lumo.dto.request.auth.RegisterRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.services.auth.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

import static com.duong.lumo.constants.ConstantsValue.API_VERSION;

@RestController
@RequestMapping(
        value = API_VERSION + "/auth",
        produces = MediaType.APPLICATION_JSON_VALUE
)
@RequiredArgsConstructor
@Tag(
        name = "Authentication",
        description = "APIs for user registration, login, and logout"
)
public class AuthController {

    private final AuthService authService;

    @Operation(
            summary = "Register a new account",
            description = "Creates a new user account with basic information such as email, password, and phone number."
    )
    @PostMapping(
            value = "/register",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<ApiResponse<AccountResponse>> register(
            @Valid @RequestBody RegisterRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(authService.register(request));
    }

    @Operation(
            summary = "Login with email and password",
            description = "Authenticates the user and returns an access token and refresh token."
    )
    @PostMapping(
            value = "/login",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<ApiResponse<Map<String, String>>> login(
            @Valid @RequestBody LoginRequest request
    ) {
        return ResponseEntity.ok(authService.login(request));
    }

    @Operation(
            summary = "Logout the current session",
            description = "Logs out the user by invalidating the current access token."
    )
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(
            @Parameter(hidden = true)
            HttpServletRequest request
    ) {
        String token = request.getHeader("Authorization");
        if (StringUtils.hasText(token) && token.startsWith("Bearer ")) {
            token = token.substring(7);
        } else {
            throw new BadRequestException("Token not found in Authorization header.");
        }

        return ResponseEntity.ok(authService.logout(token));
    }
}
