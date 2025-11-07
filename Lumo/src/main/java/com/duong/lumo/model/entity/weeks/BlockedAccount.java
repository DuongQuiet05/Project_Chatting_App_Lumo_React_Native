package com.duong.lumo.model.entity.weeks;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.BlockedAccountId;
import com.duong.lumo.model.enums.BlockType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "blocked_user")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BlockedAccount {

    @EmbeddedId
    private BlockedAccountId id;

    @ManyToOne(optional = false)
    @MapsId("blockerId")
    @JoinColumn(name = "blocker_id", nullable = false,
            foreignKey = @ForeignKey(name = "fk_blocked_user_blocker"))
    private Account blocker;

    @ManyToOne(optional = false)
    @MapsId("blockedId")
    @JoinColumn(name = "blocked_id", nullable = false,
            foreignKey = @ForeignKey(name = "fk_blocked_user_blocked"))
    private Account blocked;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", length = 20, nullable = false)
    private BlockType type; // MESSAGE_ONLY, FULL

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}