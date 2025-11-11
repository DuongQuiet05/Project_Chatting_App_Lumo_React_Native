package com.duong.lumo.services;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.chat.CreateDirectRoomRequest;
import com.duong.lumo.dto.request.chat.CreateGroupRoomRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.chat.ChatRoomSummaryResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.model.enums.ChatRoomFilter;

public interface ChatRoomService {
    ApiResponse<ChatRoomSummaryResponse> openDirectRoom(
            CreateDirectRoomRequest request,
            AccountPrincipal principal
    );

    ApiResponse<ChatRoomSummaryResponse> createGroupRoom(
            CreateGroupRoomRequest request,
            AccountPrincipal principal
    );

    public ApiResponse<PaginationResponse<ChatRoomSummaryResponse>> getMyRooms(
            String keyword,
            ChatRoomFilter filter,
            int page,
            int size,
            AccountPrincipal principal
    );


}
