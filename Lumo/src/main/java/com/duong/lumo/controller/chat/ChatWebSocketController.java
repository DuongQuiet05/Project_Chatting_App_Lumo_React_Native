package com.duong.lumo.controller.chat;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.chat.WsSendMessagePayload;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.services.ChatWsService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@RequiredArgsConstructor
public class ChatWebSocketController {

    private final ChatWsService chatWsService;

    @MessageMapping("/chat.send")
    public void handleSendMessage(WsSendMessagePayload payload, Principal principal) {
        if (principal == null) {
            throw new BadRequestException("Unauthorized: missing principal in WebSocket session.");
        }

        if (!(principal instanceof org.springframework.security.core.Authentication auth)
                || !(auth.getPrincipal() instanceof AccountPrincipal accountPrincipal)) {
            throw new BadRequestException("Invalid WebSocket authentication principal.");
        }

        // Delegate to ChatWsService
        chatWsService.handleIncomingMessage(payload, accountPrincipal);
    }
}
