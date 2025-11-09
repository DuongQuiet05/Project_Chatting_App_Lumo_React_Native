package com.duong.lumo.services;

import com.duong.lumo.dto.request.friendship.*;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.account.AccountResponse;
import com.duong.lumo.dto.response.friendship.FriendRequestItemResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.config.security.principle.AccountPrincipal;

public interface FriendshipService {
    ApiResponse<String> sendFriendRequest(SendFriendRequest request, AccountPrincipal principal);
    ApiResponse<String> acceptFriendRequest(AcceptFriendRequest req,
                                            AccountPrincipal principal);

    ApiResponse<String> cancelFriendRequest(CancelFriendRequestRequest request,
                                            AccountPrincipal principal);

    ApiResponse<String> rejectFriendRequest(RejectFriendRequestRequest request,
                                            AccountPrincipal principal);

    ApiResponse<String> unfriend(UnfriendRequest request,
                                 AccountPrincipal principal);


    ApiResponse<PaginationResponse<FriendRequestItemResponse>> getIncomingFriendRequests(
            int page,
            int size,
            AccountPrincipal principal
    );

    ApiResponse<PaginationResponse<AccountResponse>> getFriends(
            int page,
            int size,
            AccountPrincipal principal
    );

    ApiResponse<PaginationResponse<AccountResponse>> searchFriendsByName(
            String keyword,
            int page,
            int size,
            AccountPrincipal principal
    );

}
