//package com.duong.lumo.controller.chat;
//
//import com.duong.lumo.config.security.principle.AccountPrincipal;
//import com.duong.lumo.dto.request.chat.SendMessageRequest;
//import com.duong.lumo.dto.request.chat.WsSendMessagePayload;
//import com.duong.lumo.dto.response.ApiResponse;
//import com.duong.lumo.dto.response.chat.ChatMessageResponse;
//import com.duong.lumo.exception.BadRequestException;
//import com.duong.lumo.model.enums.MessageType;
//import com.duong.lumo.services.ChatService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.messaging.handler.annotation.MessageMapping;
//import org.springframework.messaging.simp.SimpMessagingTemplate;
//import org.springframework.stereotype.Controller;
//
//import java.security.Principal;
//
//@Controller
//@RequiredArgsConstructor
//public class ChatWebSocketController {
//
//    private final ChatService chatService;
//    private final SimpMessagingTemplate messagingTemplate;
//
//    @MessageMapping("/chat.send")
//    public void handleSendMessage(WsSendMessagePayload payload, Principal principal) {
//        if (principal == null) {
//            throw new BadRequestException("Unauthorized: missing principal in WebSocket session.");
//        }
//
//        if (!(principal instanceof org.springframework.security.core.Authentication auth)
//                || !(auth.getPrincipal() instanceof AccountPrincipal accountPrincipal)) {
//            throw new BadRequestException("Invalid WebSocket authentication principal.");
//        }
//
//        // map từ WS payload -> SendMessageRequest (dùng chung logic với REST)
//        SendMessageRequest request = new SendMessageRequest();
//        request.setRoomId(payload.getRoomId());
//        request.setContent(payload.getContent());
//        request.setType(
//                payload.getType() != null
//                        ? payload.getType()
//                        : MessageType.TEXT
//        );
//        request.setAttachmentUrl(payload.getAttachmentUrl());
//
//        // gọi lại service gửi tin nhắn (lưu DB, validate các kiểu)
//        ApiResponse<ChatMessageResponse> res = chatService.sendMessage(request, accountPrincipal);
//
//        ChatMessageResponse msg = res.getData();
//        if (msg == null) {
//            throw new BadRequestException("Failed to send message.");
//        }
//
//        String destination = "/topic/room." + msg.getRoomId();
//
//        // broadcast tới tất cả client đang subscribe room này
//        messagingTemplate.convertAndSend(destination, msg);
//    }
//}
