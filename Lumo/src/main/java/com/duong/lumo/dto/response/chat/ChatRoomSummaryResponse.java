package com.duong.lumo.dto.response.chat;

import com.duong.lumo.model.enums.ChatRoomType;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ChatRoomSummaryResponse {
    // việc tách ra 1 và 2 để tiện cho fe hiển thị khi đứng ở góc nhìn người đối diện
    private Integer id;
    private ChatRoomType type; // DIRECT | GROUP

    private String groupName; // direct = null

    private Integer accountId1;
    private Integer accountId2;

    private String accountName1;
    private String accountName2;

    private String groupAvatar;
    private String accountAvatar1;
    private String accountAvatar2;

    private String lastMessagePreview1;
    private String lastMessagePreview2;

    private LocalDateTime lastMessageAt; // max(lastMessageAt1, lastMessageAt2)
    private LocalDateTime lastMessageAt1;
    private LocalDateTime lastMessageAt2;

    private Integer unreadCount1;
    private Integer unreadCount2;

    private Integer lastSenderId;

}