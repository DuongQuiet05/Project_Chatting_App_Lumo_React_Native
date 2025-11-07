package com.duong.lumo.dto.request.friendship.block;

import com.duong.lumo.model.enums.BlockType;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BlockAccountRequest {
    @NotNull
    private Integer blockedId;

    @NotNull
    private BlockType type;
}