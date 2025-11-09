package com.duong.lumo.services;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.chat.WsSendMessagePayload;

public interface ChatWsService {

    void handleIncomingMessage(WsSendMessagePayload payload, AccountPrincipal principal);
}