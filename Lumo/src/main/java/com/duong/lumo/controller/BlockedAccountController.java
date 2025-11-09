package com.duong.lumo.controller;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.constants.ConstantsValue;
import com.duong.lumo.dto.request.friendship.block.BlockAccountRequest;
import com.duong.lumo.dto.request.friendship.block.UnblockAccountRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.friendship.block.BlockedAccountResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.services.BlockedAccountService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(value = ConstantsValue.API_VERSION + "/blocks", produces = MediaType.APPLICATION_JSON_VALUE)
@RequiredArgsConstructor
@Tag(name = "Block", description = "APIs for managing blocked users")
public class BlockedAccountController {

    private final BlockedAccountService blockedAccountService;

    @Operation(summary = "Block a user", description = "Block another user, optionally fully or just for messages.")
    @PostMapping
    public ApiResponse<String> blockAccount(
            @RequestBody @Valid BlockAccountRequest request,
            @Parameter(hidden = true) @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return blockedAccountService.blockAccount(request, principal);
    }

    @Operation(summary = "Unblock a user", description = "Remove a user from your blocked list.")
    @PostMapping("/unblock")
    public ApiResponse<String> unblockAccount(
            @RequestBody @Valid UnblockAccountRequest request,
            @Parameter(hidden = true) @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return blockedAccountService.unblockAccount(request, principal);
    }

    @Operation(summary = "Get blocked users", description = "Get paginated list of blocked users.")
    @GetMapping
    public ApiResponse<PaginationResponse<BlockedAccountResponse>> getBlockedAccounts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true) @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return blockedAccountService.getBlockedList(page, size, principal);
    }
}
