package com.duong.lumo.dto.response.chat;

import com.duong.lumo.model.enums.MessageType;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ChatMessageResponse {

    private Integer id;
    private Integer roomId;

    private Integer senderId;
    private String senderDisplayName;
    private String senderAvatarUrl;

    private MessageType type;
    private String content;
    private String attachmentUrl;

    private boolean system;
    private boolean deleted;

    private LocalDateTime createdAt;
}