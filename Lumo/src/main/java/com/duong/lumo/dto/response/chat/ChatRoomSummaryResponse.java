package com.duong.lumo.dto.response.chat;

import com.duong.lumo.model.enums.ChatRoomType;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ChatRoomSummaryResponse {

    private Integer id;
    private ChatRoomType type;

    private String name;       // với DIRECT có thể là tên người kia
    private String avatarUrl;  // avatar phòng hoặc avatar người kia

    private String lastMessagePreview;
    private LocalDateTime lastMessageAt;

    private Integer unreadCount; // để dành sau này, tạm thời có thể set 0
}