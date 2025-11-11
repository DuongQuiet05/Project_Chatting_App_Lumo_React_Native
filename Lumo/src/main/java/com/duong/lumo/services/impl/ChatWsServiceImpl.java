//package com.duong.lumo.services.impl;
//
//import com.duong.lumo.config.security.principle.AccountPrincipal;
//import com.duong.lumo.dto.request.chat.SendMessageRequest;
//import com.duong.lumo.dto.request.chat.WsSendMessagePayload;
//import com.duong.lumo.dto.response.ApiResponse;
//import com.duong.lumo.dto.response.chat.ChatMessageResponse;
//import com.duong.lumo.exception.BadRequestException;
//import com.duong.lumo.services.ChatService;
//import com.duong.lumo.services.ChatWsService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.messaging.simp.SimpMessagingTemplate;
//import org.springframework.stereotype.Service;
//
//@Service
//@RequiredArgsConstructor
//public class ChatWsServiceImpl implements ChatWsService {
//
//    private final ChatService chatService;
//    private final SimpMessagingTemplate messagingTemplate;
//
//    @Override
//    public void handleIncomingMessage(WsSendMessagePayload payload, AccountPrincipal principal) {
//        // 1. Validate cơ bản
//        if (payload.getRoomId() == null) {
//            throw new BadRequestException("Room id is required.");
//        }
//        if (payload.getContent() == null || payload.getContent().isBlank()) {
//            throw new BadRequestException("Message content must not be blank.");
//        }
//
//        // 2. Map sang SendMessageRequest (để dùng lại ChatService)
//        SendMessageRequest request = new SendMessageRequest();
//        request.setRoomId(payload.getRoomId());
//        request.setContent(payload.getContent());
//        request.setType(payload.getType());
//        request.setAttachmentUrl(payload.getAttachmentUrl());
//
//        // 3. Gọi ChatService để lưu DB + update room
//        ApiResponse<ChatMessageResponse> res = chatService.sendMessage(request, principal);
//
//        if (!res.isSuccess() || res.getData() == null) {
//            throw new BadRequestException(
//                    res.getMessage() != null ? res.getMessage() : "Failed to send message."
//            );
//        }
//
//        ChatMessageResponse msg = res.getData();
//
//        // 4. Broadcast tới các client subscribe room
//        String destination = "/topic/room." + msg.getRoomId();
//        messagingTemplate.convertAndSend(destination, msg);
//    }
//}