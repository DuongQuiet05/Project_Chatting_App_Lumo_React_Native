package com.duong.lumo.config.security.principle;


import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.Role;
import com.duong.lumo.model.entity.weeks.AccountRole;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.RoleName;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;

@Getter
@RequiredArgsConstructor
public class AccountPrincipal implements UserDetails {

    private final Account account;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // account.getAccountRoles() -> AccountRole -> Role -> RoleName
        return account.getAccountRoles().stream()
                .map(AccountRole::getRole)
                .map(Role::getRoleName)
                .map(roleName -> new SimpleGrantedAuthority(roleName.name()))
                .toList();
    }

    @Override
    public String getPassword() {
        return account.getPassword();
    }

    @Override
    public String getUsername() {
        return account.getEmail();
    }


    @Override
    public boolean isAccountNonLocked() {
        return account.getStatus() == AccountStatus.ACTIVE;
    }

    public boolean hasRole(RoleName role) {
        return getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals(role.name()));
    }



    @Override
    public boolean isEnabled() {
        return account.getStatus() == AccountStatus.ACTIVE;
    }

    public Integer getId() { return account.getId(); }
    public String getFullName() { return account.getFullName(); }
    public String getEmail() { return account.getEmail(); }
    public String getPhone() { return account.getPhone(); }
}
