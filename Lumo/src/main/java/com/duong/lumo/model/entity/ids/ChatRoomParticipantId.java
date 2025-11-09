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
public class ChatRoomParticipantId implements Serializable {

    @Column(name = "room_id", nullable = false)
    private Integer roomId;

    @Column(name = "account_id", nullable = false)
    private Integer accountId;
}
