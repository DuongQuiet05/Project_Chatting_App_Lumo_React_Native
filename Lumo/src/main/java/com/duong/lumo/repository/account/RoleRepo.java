package com.duong.lumo.repository.account;


import com.duong.lumo.model.entity.Role;
import com.duong.lumo.model.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepo extends JpaRepository<Role, Integer> {
    Optional<Role> findByRoleName(RoleName roleName);
}
