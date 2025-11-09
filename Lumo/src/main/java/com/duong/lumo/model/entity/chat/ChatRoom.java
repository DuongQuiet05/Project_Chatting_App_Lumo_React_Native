package com.duong.lumo.model.entity.chat;

import com.duong.lumo.model.BaseObject;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.enums.ChatRoomType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "chat_room")
@Getter
@Setter
@NoArgsConstructor
public class ChatRoom extends BaseObject {

    @Enumerated(EnumType.STRING)
    @Column(name = "type", length = 20, nullable = false)
    private ChatRoomType type; // DIRECT, GROUP

    @Column(name = "name", length = 150)
    private String name; // group name, DIRECT thì có thể null

    @Column(name = "avatar_url")
    private String avatarUrl; // avatar nhóm

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "created_by_id",
            foreignKey = @ForeignKey(name = "fk_chatroom_created_by")
    )
    private Account createdBy;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ChatRoomParticipant> participants = new HashSet<>();
}