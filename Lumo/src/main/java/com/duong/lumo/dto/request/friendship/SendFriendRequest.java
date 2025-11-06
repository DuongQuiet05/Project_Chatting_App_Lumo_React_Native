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
public class SendFriendRequest {
    @NotNull(message = "Receiver account ID cannot be null")
    private Integer receiverAccountId;
}
