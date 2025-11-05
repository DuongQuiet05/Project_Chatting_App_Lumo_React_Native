package com.duong.lumo.model.entity;
import com.duong.lumo.model.BaseObject;
import com.duong.lumo.model.entity.weeks.AccountRole;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.PresenceStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "account")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Account extends BaseObject {

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "display_name", nullable = false, length = 150)
    private String displayName;

    @Column(name = "email", unique = true)
    private String email;

    @Column(name = "phone", length = 15, unique = true, nullable = false)
    private String phone;

    @Column(nullable = false)
    private String password;

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(name = "bio", length = 255)
    private String bio;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AccountStatus status;

    @Column(name = "last_online_at")
    private LocalDateTime lastOnlineAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "presence_status", length = 20)
    private PresenceStatus presenceStatus;

    @Column(name = "is_phone_verified", nullable = false)
    private boolean phoneVerified = false;

    @Column(name = "is_email_verified", nullable = false)
    private boolean emailVerified = false;

    @Column(name = "last_email_changed_at")
    private LocalDateTime lastEmailChangedAt;

    @Column(name = "last_phone_changed_at")
    private LocalDateTime lastPhoneChangedAt;



    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private Set<AccountRole> accountRoles = new HashSet<>();

}
