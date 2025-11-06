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
public class CancelFriendRequestRequest {

    // Người gửi (current user) hủy lời mời đã gửi cho receiver
    @NotNull(message = "Receiver id is required")
    private Integer receiverId;
}
