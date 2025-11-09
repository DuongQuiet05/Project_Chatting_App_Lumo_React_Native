package com.duong.lumo.dto.request.chat;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CreateDirectRoomRequest {

    @NotNull(message = "Target account id is required")
    private Integer targetAccountId;
}