package com.duong.lumo.model.entity.chat;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.MessageReceiptId;
import com.duong.lumo.model.enums.MessageStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "message_receipt")
@Getter
@Setter
@NoArgsConstructor
public class MessageReceipt {

    @EmbeddedId
    private MessageReceiptId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("messageId")
    @JoinColumn(
            name = "message_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_message_receipt_message")
    )
    private ChatMessage message;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("accountId")
    @JoinColumn(
            name = "account_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_message_receipt_account")
    )
    private Account account;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 20, nullable = false)
    private MessageStatus status = MessageStatus.SENT; // SENT, DELIVERED, READ

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
