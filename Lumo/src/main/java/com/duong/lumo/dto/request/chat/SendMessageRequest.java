package com.duong.lumo.dto.request.chat;

import com.duong.lumo.model.enums.MessageType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class SendMessageRequest {

    @NotNull(message = "Room id is required")
    private Integer roomId;

    @NotBlank(message = "Message content must not be blank")
    private String content;

    @NotNull(message = "Message type is required")
    private MessageType type = MessageType.TEXT;

    private String attachmentUrl; // nếu type = IMAGE/VIDEO/FILE
}