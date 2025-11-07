package com.duong.lumo.repository.friendship;

import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.FriendshipId;
import com.duong.lumo.model.entity.weeks.Friendship;
import com.duong.lumo.model.enums.FriendshipStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface FriendshipRepo extends JpaRepository<Friendship, Integer> {
    Optional<Friendship> findByAccount1IdAndAccount2Id(Integer account1Id, Integer account2Id);
    Optional<Friendship> findById(FriendshipId id);

    Page<Friendship> findByAccount2IdAndStatus(Integer account2Id,
                                               FriendshipStatus status,
                                               Pageable pageable);

    @Query("""
        SELECT f FROM Friendship f
        WHERE f.status = :status
          AND (f.account1.id = :accountId OR f.account2.id = :accountId)
    """)
    Page<Friendship> findByAccountAndStatus(@Param("accountId") Integer accountId,
                                            @Param("status") FriendshipStatus status,
                                            Pageable pageable);


    @Query("""
        SELECT f FROM Friendship f
        WHERE f.status = :status
          AND (
            (f.account1.id = :accountId AND LOWER(f.account2.displayName) LIKE LOWER(CONCAT('%', :kw, '%')))
            OR
            (f.account2.id = :accountId AND LOWER(f.account1.displayName) LIKE LOWER(CONCAT('%', :kw, '%')))
          )
    """)
    Page<Friendship> searchFriendsByName(@Param("accountId") Integer accountId,
                                         @Param("status") FriendshipStatus status,
                                         @Param("kw") String keyword,
                                         Pageable pageable);
}
