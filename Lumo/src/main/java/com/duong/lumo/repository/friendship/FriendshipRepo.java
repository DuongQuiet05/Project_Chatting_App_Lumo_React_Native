package com.duong.lumo.repository.friendship;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.FriendshipId;
import com.duong.lumo.model.entity.weeks.Friendship;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FriendshipRepo extends JpaRepository<Friendship, Integer> {
    Optional<Friendship> findByAccount1AndAccount2(Account account1, Account account2);
    Optional<Friendship> findByAccount1IdAndAccount2Id(Integer account1Id, Integer account2Id);
    Optional<Friendship> findById(FriendshipId id);
}
