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
public class BlockedAccountId implements Serializable {

    @Column(name = "blocker_id")
    private Integer blockerId;

    @Column(name = "blocked_id")
    private Integer blockedId;
}