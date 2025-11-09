package com.duong.lumo.dto.request.chat;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class CreateGroupRoomRequest {

    @NotBlank(message = "Group name is required")
    private String name;

    private String avatarUrl; // optional

    @NotEmpty(message = "Member list must not be empty")
    private List<Integer> memberIds; // bao gồm các member khác (không bắt buộc chứa owner)
}