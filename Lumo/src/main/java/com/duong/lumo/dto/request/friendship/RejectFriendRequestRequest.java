package com.duong.lumo.dto.request.friendship;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RejectFriendRequestRequest {

    // Người nhận (current user) từ chối lời mời từ sender
    @NotNull(message = "Sender id is required")
    private Integer senderId;
}
