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
public class UnfriendRequest {

    // Unfriend với người này
    @NotNull(message = "Friend id is required")
    private Integer friendId;
}
