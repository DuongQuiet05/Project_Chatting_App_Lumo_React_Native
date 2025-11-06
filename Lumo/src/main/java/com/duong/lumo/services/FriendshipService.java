package com.duong.lumo.services;

import com.duong.lumo.dto.request.friendship.*;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.security.principle.AccountPrincipal;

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
}
