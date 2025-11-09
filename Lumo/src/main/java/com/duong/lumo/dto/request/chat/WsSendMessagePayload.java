package com.duong.lumo.dto.request.chat;

import com.duong.lumo.model.enums.MessageType;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class WsSendMessagePayload {

    private Integer roomId;
    private String content;
    private MessageType type = MessageType.TEXT;
    private String attachmentUrl;
}