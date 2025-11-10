package com.duong.lumo.controller;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.constants.ConstantsValue;
import com.duong.lumo.dto.request.friendship.*;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.dto.response.friendship.FriendRequestItemResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.services.FriendSuggestionService;
import com.duong.lumo.services.FriendshipService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(
        value = ConstantsValue.API_VERSION + "/friendships",
        produces = MediaType.APPLICATION_JSON_VALUE
)
@RequiredArgsConstructor
@Tag(name = "Friendship", description = "APIs for managing friendship invitations")
public class FriendshipController {

    private final FriendshipService friendshipService;
    private final FriendSuggestionService friendSuggestionService;

    @Operation(
            summary = "Send friend request",
            description = "Send a friend request from the logged-in account to another account."
    )
    @PostMapping("/send-friend-request")
    public ApiResponse<String> sendFriendRequest(
            @RequestBody @Valid SendFriendRequest sendFriendRequest,
            @Parameter(hidden = true) @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.sendFriendRequest(sendFriendRequest, principal);
    }

    @Operation(
            summary = "Accept friend request",
            description = "Accept a pending friend request sent by another account to the current user."
    )
    @PostMapping("/accept-friend-request")
    public ApiResponse<String> acceptFriendRequest(
            @RequestBody @Valid AcceptFriendRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.acceptFriendRequest(request, principal);
    }


    @Operation(
            summary = "Cancel friend request",
            description = "Cancel a pending friend request that the current user has sent."
    )
    @PostMapping("/cancel-friend-request")
    public ApiResponse<String> cancelFriendRequest(
            @RequestBody @Valid CancelFriendRequestRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.cancelFriendRequest(request, principal);
    }

    @Operation(
            summary = "Reject friend request",
            description = "Reject a pending friend request sent to the current user."
    )
    @PostMapping("/reject-friend-request")
    public ApiResponse<String> rejectFriendRequest(
            @RequestBody @Valid RejectFriendRequestRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.rejectFriendRequest(request, principal);
    }

    @Operation(
            summary = "Unfriend",
            description = "Remove an existing friendship between the current user and another account."
    )
    @PostMapping("/unfriend")
    public ApiResponse<String> unfriend(
            @RequestBody @Valid UnfriendRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.unfriend(request, principal);
    }


    @Operation(
            summary = "List incoming friend requests",
            description = "Get paginated list of pending friend requests sent to the current user."
    )
    @GetMapping("/friend-requests")
    public ApiResponse<PaginationResponse<FriendRequestItemResponse>> getIncomingFriendRequests(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.getIncomingFriendRequests(page, size, principal);
    }


    @Operation(
            summary = "List friends",
            description = "Get paginated list of accepted friends for the current user."
    )
    @GetMapping("/friends")
    public ApiResponse<PaginationResponse<AccountResponse>> getFriends(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.getFriends(page, size, principal);
    }

    @Operation(
            summary = "Search friends by name",
            description = "Search in the current user's friends by full name or display name, with pagination."
    )
    @GetMapping("/friends/search")
    public ApiResponse<PaginationResponse<AccountResponse>> searchFriends(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendshipService.searchFriendsByName(keyword, page, size, principal);
    }


    @Operation(
            summary = "Friend suggestions",
            description = "Get paginated suggestions of accounts you may know."
    )
    @GetMapping("/suggestions")
    public ApiResponse<PaginationResponse<AccountResponse>> getFriendSuggestions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendSuggestionService.getFriendSuggestions(page, size, principal);
    }

    @Operation(
            summary = "Search friend suggestions by name",
            description = "Search in friend suggestions by full name or display name."
    )
    @GetMapping("/suggestions/search")
    public ApiResponse<PaginationResponse<AccountResponse>> searchFriendSuggestions(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return friendSuggestionService.searchFriendSuggestions(keyword, page, size, principal);
    }
}


