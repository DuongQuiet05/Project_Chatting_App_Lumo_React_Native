package com.duong.lumo.repository.account;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.auth.AccountVerifyToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AccountVerifyRepo extends JpaRepository<AccountVerifyToken,Integer> {

    Optional<AccountVerifyToken> findByAccount(Account account);

    Optional<AccountVerifyToken> findByAccountAndOtp(Account account, String otp);

}
