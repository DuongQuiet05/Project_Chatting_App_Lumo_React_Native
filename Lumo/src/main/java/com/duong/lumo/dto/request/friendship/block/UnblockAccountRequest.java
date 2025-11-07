package com.duong.lumo.dto.request.friendship.block;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UnblockAccountRequest {
    @NotNull
    private Integer blockedId;
}