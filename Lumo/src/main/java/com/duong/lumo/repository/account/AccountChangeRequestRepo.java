package com.duong.lumo.repository.account;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.weeks.AccountChangeRequest;
import com.duong.lumo.model.enums.AccountChangeType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AccountChangeRequestRepo extends JpaRepository<AccountChangeRequest, Integer> {

    Optional<AccountChangeRequest> findByAccountAndType(Account account, AccountChangeType type);

    Optional<AccountChangeRequest> findByAccountAndTypeAndOtp(Account account,
                                                              AccountChangeType type,
                                                              String otp);

    void deleteByAccountAndType(Account account, AccountChangeType type);
}
