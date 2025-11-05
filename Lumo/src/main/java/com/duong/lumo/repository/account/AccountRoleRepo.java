package com.duong.lumo.repository.account;


import com.duong.lumo.model.entity.ids.AccountRoleId;
import com.duong.lumo.model.entity.weeks.AccountRole;
import com.duong.lumo.model.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface AccountRoleRepo extends JpaRepository<AccountRole, AccountRoleId> {
    @Query("""
       select r.roleName from AccountRole ar
       join ar.role r
       where ar.account.id = :accountId
       """)
    List<RoleName> findRoleNamesByAccountId(@Param("accountId") Integer accountId);

}