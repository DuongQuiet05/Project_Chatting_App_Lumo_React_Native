package com.duong.lumo.model.entity.chat;

import com.duong.lumo.model.BaseObject;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.enums.MessageType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "chat_message",
        indexes = {
                @Index(
                        name = "idx_chat_message_room_created_at",
                        columnList = "room_id, created_at"
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
public class ChatMessage extends BaseObject {

    @Enumerated(EnumType.STRING)
    @Column(name = "type", length = 20, nullable = false)
    private MessageType type;

    // Nội dung tin nhắn (nếu là file media thì có thể null)
    @Column(name = "content", columnDefinition = "TEXT")
    private String content;

    // Nếu type = IMAGE/VIDEO/FILE thì lưu link cloudinary
    @Column(name = "attachment_url", length = 500)
    private String attachmentUrl;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "deleted", nullable = false)
    private boolean deleted = false;

    @Column(name = "`system`", nullable = false)
    private boolean system = false; // true nếu là tin nhắn hệ thống


    @Column(name = "reply_to_message_id")
    private Long replyToMessageId;

    // Emoji reaction (string, nullable)
    @Column(name = "reaction")
    private String reaction;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "room_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_chat_message_room")
    )
    private ChatRoom room;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "sender_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_chat_message_sender")
    )
    private Account sender;
}

