package com.duong.lumo.services;


import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;

public interface FriendSuggestionService {

    ApiResponse<PaginationResponse<AccountResponse>> getFriendSuggestions(
            int page,
            int size,
            AccountPrincipal principal
    );

    ApiResponse<PaginationResponse<AccountResponse>> searchFriendSuggestions(
            String keyword,
            int page,
            int size,
            AccountPrincipal principal
    );
}
