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
public class FriendshipId implements Serializable {

    @Column(name = "account_1", nullable = false)
    private Integer account1;

    @Column(name = "account_2", nullable = false)
    private Integer account2;
}
