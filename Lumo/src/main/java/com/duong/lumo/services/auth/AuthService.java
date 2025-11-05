package com.duong.lumo.services.auth;


import com.duong.lumo.dto.request.auth.LoginRequest;
import com.duong.lumo.dto.request.auth.RegisterRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;

import java.util.Map;

public interface AuthService {
    ApiResponse<AccountResponse> register(RegisterRequest request);
    ApiResponse<Map<String, String>> login(LoginRequest request);
    ApiResponse<String> logout(String token);
}
