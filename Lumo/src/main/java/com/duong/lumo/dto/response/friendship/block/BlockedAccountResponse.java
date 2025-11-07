package com.duong.lumo.dto.response.friendship.block;

import com.duong.lumo.model.enums.BlockType;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BlockedAccountResponse {
    private Integer id;
    private String displayName;
    private String fullName;
    private String avatarUrl;
    private BlockType type;
    private LocalDateTime blockedAt;
}
