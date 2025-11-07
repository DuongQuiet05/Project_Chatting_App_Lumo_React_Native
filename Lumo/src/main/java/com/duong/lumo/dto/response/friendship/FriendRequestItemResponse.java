package com.duong.lumo.dto.response.friendship;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FriendRequestItemResponse {

    private Integer senderId;
    private String senderDisplayName;
    private String senderFullName;
    private String senderAvatarUrl;
    private String senderBio;

    private LocalDateTime requestedAt; // createdAt bên Friendship
}
