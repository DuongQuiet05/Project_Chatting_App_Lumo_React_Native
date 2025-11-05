package com.duong.lumo.model.entity.auth;

import com.duong.lumo.model.BaseObject;
import com.duong.lumo.model.entity.Account;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "account_verify_token")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AccountVerifyToken extends BaseObject {

    @Column(nullable = false, unique = true, length = 6)
    private String otp;

    @OneToOne
    @JoinColumn(name = "account_id", nullable = false,
            foreignKey = @ForeignKey(name = "fk_verify_token_account"))
    private Account account;

    @Column(nullable = false)
    private LocalDateTime expiryDate;
}
