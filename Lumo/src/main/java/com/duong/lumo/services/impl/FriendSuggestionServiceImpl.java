package com.duong.lumo.services.impl;



import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.dto.response.page.PaginationDTO;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.BlockType;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.services.FriendSuggestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FriendSuggestionServiceImpl implements FriendSuggestionService {

    private final AccountRepo accountRepo;

    @Override
    public ApiResponse<PaginationResponse<AccountResponse>> getFriendSuggestions(
            int page,
            int size,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();

        if (page < 0) page = 0;
        if (size <= 0) size = 10;

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());

        Page<Account> accountPage = accountRepo.findFriendSuggestions(
                currentId,
                BlockType.FULL,
                pageable
        );

        System.out.println("suggestions total = " + accountPage.getTotalElements());

        List<AccountResponse> items = accountPage.getContent().stream()
                .map(this::toAccountResponse)
                .toList();

        PaginationDTO pagination = PaginationDTO.builder()
                .currentPage(page)
                .pageSize(size)
                .totalPages(accountPage.getTotalPages() == 0 ? 1 : accountPage.getTotalPages())
                .totalItems(accountPage.getTotalElements())
                .build();

        PaginationResponse<AccountResponse> result =
                PaginationResponse.<AccountResponse>builder()
                        .items(items)
                        .pagination(pagination)
                        .build();

        return ApiResponse.success(result, "Friend suggestions");
    }

    @Override
    public ApiResponse<PaginationResponse<AccountResponse>> searchFriendSuggestions(
            String keyword,
            int page,
            int size,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();

        if (keyword == null || keyword.isBlank()) {
            throw new BadRequestException("Keyword must not be empty.");
        }

        if (page < 0) page = 0;
        if (size <= 0) size = 10;

        String kw = keyword.trim();

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());

        Page<Account> accountPage = accountRepo.searchFriendSuggestions(
                currentId,
                BlockType.FULL,
                kw,
                pageable
        );

        List<AccountResponse> items = accountPage.getContent().stream()
                .map(this::toAccountResponse)
                .toList();

        PaginationDTO pagination = PaginationDTO.builder()
                .currentPage(page)
                .pageSize(size)
                .totalPages(accountPage.getTotalPages() == 0 ? 1 : accountPage.getTotalPages())
                .totalItems(accountPage.getTotalElements())
                .build();

        PaginationResponse<AccountResponse> result =
                PaginationResponse.<AccountResponse>builder()
                        .items(items)
                        .pagination(pagination)
                        .build();

        return ApiResponse.success(result, "Friend suggestions search result");
    }

    private AccountResponse toAccountResponse(Account acc) {
        List<String> roles = acc.getAccountRoles().stream()
                .map(accountRole -> accountRole.getRole().getRoleName().name())
                .toList();

        return new AccountResponse(
                acc.getId(),
                acc.getFullName(),
                acc.getDisplayName(),
                acc.getEmail(),
                acc.getPhone(),
                acc.getBio(),
                acc.getStatus(),
                roles
        );
    }
}
