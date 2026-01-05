package com.duong.lumo.controller.chat;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.chat.SendMessageRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.dto.response.chat.ChatMessageResponse;
import com.duong.lumo.services.ChatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
public class ChatRestController {

    private final ChatService chatService;

    /**
     * Get messages in a chat room (paginated)
     * GET /api/v1/chat/rooms/{roomId}/messages?page=0&size=20
     */
    @GetMapping("/rooms/{roomId}/messages")
    public ResponseEntity<ApiResponse<PaginationResponse<ChatMessageResponse>>> getMessages(
            @PathVariable Integer roomId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        ApiResponse<PaginationResponse<ChatMessageResponse>> response =
                chatService.getMessagesByRoom(roomId, page, size, principal);
        return ResponseEntity.ok(response);
    }

    /**
     * Send a message via REST API (alternative to WebSocket)
     * POST /api/v1/chat/messages
     */
    @PostMapping("/messages")
    public ResponseEntity<ApiResponse<ChatMessageResponse>> sendMessage(
            @Valid @RequestBody SendMessageRequest request,
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        ApiResponse<ChatMessageResponse> response =
                chatService.sendMessage(request, principal);
        return ResponseEntity.ok(response);
    }
}
