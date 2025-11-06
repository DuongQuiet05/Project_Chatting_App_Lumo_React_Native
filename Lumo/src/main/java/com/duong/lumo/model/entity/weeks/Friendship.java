package com.duong.lumo.model.entity.weeks;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.FriendshipId;
import com.duong.lumo.model.enums.FriendshipStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "friendship")
@Getter
@Setter
@NoArgsConstructor
public class Friendship {

    @EmbeddedId
    private FriendshipId id;

    @ManyToOne
    @MapsId("account1")
    @JoinColumn(name = "account_1", nullable = false, foreignKey = @ForeignKey(name = "fk_friendship_account_1"))
    private Account account1;

    @ManyToOne
    @MapsId("account2")
    @JoinColumn(name = "account_2", nullable = false, foreignKey = @ForeignKey(name = "fk_friendship_account_2"))
    private Account account2;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private FriendshipStatus status; // PENDING, ACCEPTED

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
