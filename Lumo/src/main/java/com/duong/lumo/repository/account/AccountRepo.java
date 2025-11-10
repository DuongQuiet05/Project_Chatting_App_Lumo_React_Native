package com.duong.lumo.repository.account;


import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.enums.AccountStatus;
import com.duong.lumo.model.enums.BlockType;
import com.duong.lumo.model.enums.RoleName;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface AccountRepo extends JpaRepository<Account,Integer> {
    Optional<Account> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);


    @Query("""
   select distinct a from Account a
   left join fetch a.accountRoles ar
   left join fetch ar.role
   where a.email = :email
""")
    Optional<Account> findByEmailWithRoles(@Param("email") String email);

    @Query("""
    SELECT a
    FROM Account a
    LEFT JOIN Friendship f1 
      ON f1.account1.id = :currentId AND f1.account2.id = a.id
    LEFT JOIN Friendship f2 
      ON f2.account2.id = :currentId AND f2.account1.id = a.id
    LEFT JOIN BlockedAccount b1 
      ON b1.blocker.id = :currentId AND b1.blocked.id = a.id AND b1.type = :blockType
    LEFT JOIN BlockedAccount b2 
      ON b2.blocker.id = a.id AND b2.blocked.id = :currentId AND b2.type = :blockType
    WHERE a.id <> :currentId
      AND f1 IS NULL
      AND f2 IS NULL
      AND b1 IS NULL
      AND b2 IS NULL
""")
    Page<Account> findFriendSuggestions(@Param("currentId") Integer currentId,
                                        @Param("blockType") BlockType blockType,
                                        Pageable pageable);


    @Query("""
    SELECT a
    FROM Account a
    LEFT JOIN Friendship f1 
      ON f1.account1.id = :currentId AND f1.account2.id = a.id
    LEFT JOIN Friendship f2 
      ON f2.account2.id = :currentId AND f2.account1.id = a.id
    LEFT JOIN BlockedAccount b1 
      ON b1.blocker.id = :currentId AND b1.blocked.id = a.id AND b1.type = :blockType
    LEFT JOIN BlockedAccount b2 
      ON b2.blocker.id = a.id AND b2.blocked.id = :currentId AND b2.type = :blockType
    WHERE a.id <> :currentId
      AND (LOWER(a.displayName) LIKE LOWER(CONCAT('%', :kw, '%'))
           OR LOWER(a.fullName) LIKE LOWER(CONCAT('%', :kw, '%')))
      AND f1 IS NULL
      AND f2 IS NULL
      AND b1 IS NULL
      AND b2 IS NULL
""")
    Page<Account> searchFriendSuggestions(@Param("currentId") Integer currentId,
                                          @Param("blockType") BlockType blockType,
                                          @Param("kw") String keyword,
                                          Pageable pageable);
}
