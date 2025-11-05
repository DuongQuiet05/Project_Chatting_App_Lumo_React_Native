package com.duong.lumo.repository.account;


import com.duong.lumo.model.entity.auth.BlacklistToken;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlacklistTokenRepo extends JpaRepository<BlacklistToken, Integer> {
    boolean existsByToken(String token);
}
