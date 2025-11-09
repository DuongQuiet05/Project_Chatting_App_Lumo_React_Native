package com.duong.lumo.services;

import com.duong.lumo.dto.request.friendship.block.BlockAccountRequest;
import com.duong.lumo.dto.request.friendship.block.UnblockAccountRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.friendship.block.BlockedAccountResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.config.security.principle.AccountPrincipal;

public interface BlockedAccountService {
    ApiResponse<String> blockAccount(BlockAccountRequest req, AccountPrincipal principal);
    ApiResponse<String> unblockAccount(UnblockAccountRequest req, AccountPrincipal principal);
    ApiResponse<PaginationResponse<BlockedAccountResponse>> getBlockedList(int page, int size, AccountPrincipal principal);
}
