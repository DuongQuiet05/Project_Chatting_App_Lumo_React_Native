package com.duong.lumo.model.entity.weeks;

import com.duong.lumo.model.BaseObject;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.enums.AccountChangeType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "account_change_request")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccountChangeRequest extends BaseObject {

    @Column(nullable = false, length = 6)
    private String otp;

    @ManyToOne
    @JoinColumn(
            name = "account_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_change_request_account")
    )
    private Account account;

    @Enumerated(EnumType.STRING)
    @Column(name = "change_type", nullable = false, length = 20)
    private AccountChangeType type;

    @Column(name = "new_value", nullable = false, length = 255)
    private String newValue;

    @Column(nullable = false)
    private LocalDateTime expiryDate;
}
