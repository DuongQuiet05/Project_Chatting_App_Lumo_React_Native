package com.duong.lumo.dto.response.account;

import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.PresenceStatus;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MeProfileResponse {
    private Integer id;
    private String fullName;
    private String displayName;
    private String email;
    private String phone;

    private String avatarUrl;
    private String bio;

    private AccountStatus status;
    private PresenceStatus presenceStatus;
    private LocalDateTime lastOnlineAt;

    private boolean phoneVerified;
    private boolean emailVerified;

    private LocalDateTime createdAt;

    private List<String> roles;
}
