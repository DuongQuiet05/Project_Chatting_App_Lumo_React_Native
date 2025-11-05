package com.duong.lumo.model.entity.weeks;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.Role;
import com.duong.lumo.model.entity.ids.AccountRoleId;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
        name = "account_role"
)
@Getter
@Setter
@NoArgsConstructor
public class AccountRole {

    @EmbeddedId
    private AccountRoleId id;

    @ManyToOne(optional = false)
    @MapsId("accountId")
    @JoinColumn(
            name = "account_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_accountrole_user")
    )
    private Account account;

    @ManyToOne(optional = false)
    @MapsId("roleId")
    @JoinColumn(
            name = "role_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_accountrole_role")
    )
    private Role role;
}


