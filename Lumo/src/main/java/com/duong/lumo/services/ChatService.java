//package com.duong.lumo.services;
//
//import com.duong.lumo.config.security.principle.AccountPrincipal;
//import com.duong.lumo.dto.request.chat.CreateDirectRoomRequest;
//import com.duong.lumo.dto.request.chat.CreateGroupRoomRequest;
//import com.duong.lumo.dto.request.chat.SendMessageRequest;
//import com.duong.lumo.dto.response.ApiResponse;
//import com.duong.lumo.dto.response.chat.ChatMessageResponse;
//import com.duong.lumo.dto.response.chat.ChatRoomSummaryResponse;
//import com.duong.lumo.dto.response.page.PaginationResponse;
//
//public interface ChatService {
//    ApiResponse<ChatMessageResponse> sendMessage(
//            SendMessageRequest request,
//            AccountPrincipal principal
//    );
//
//    ApiResponse<PaginationResponse<ChatMessageResponse>> getMessagesByRoom(
//            Integer roomId,
//            int page,
//            int size,
//            AccountPrincipal principal
//    );
//
//
//}
