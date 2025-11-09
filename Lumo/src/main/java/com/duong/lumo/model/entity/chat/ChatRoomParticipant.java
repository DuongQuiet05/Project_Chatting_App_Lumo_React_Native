package com.duong.lumo.model.entity.chat;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.ChatRoomParticipantId;
import com.duong.lumo.model.enums.ChatParticipantRole;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "chat_room_participant",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_chat_room_participant_room_account",
                        columnNames = {"room_id", "account_id"}
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
public class ChatRoomParticipant {

    @EmbeddedId
    private ChatRoomParticipantId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("roomId")
    @JoinColumn(
            name = "room_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_chat_room_part_room")
    )
    private ChatRoom room;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("accountId")
    @JoinColumn(
            name = "account_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_chat_room_part_account")
    )
    private Account account;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", length = 20, nullable = false)
    private ChatParticipantRole role = ChatParticipantRole.MEMBER;

    @Column(name = "muted", nullable = false)
    private boolean muted = false; // user tự mute phòng này

    @CreationTimestamp
    @Column(name = "joined_at", updatable = false)
    private LocalDateTime joinedAt;
}
