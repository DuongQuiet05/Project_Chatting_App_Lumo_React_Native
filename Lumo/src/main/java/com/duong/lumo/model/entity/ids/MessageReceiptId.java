package com.duong.lumo.model.entity.ids;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.*;

import java.io.Serializable;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class MessageReceiptId implements Serializable {

    @Column(name = "message_id", nullable = false)
    private Integer messageId;

    @Column(name = "account_id", nullable = false)
    private Integer accountId;
}
