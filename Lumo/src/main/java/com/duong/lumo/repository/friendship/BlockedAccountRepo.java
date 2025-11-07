package com.duong.lumo.repository.friendship;

import com.duong.lumo.model.entity.ids.BlockedAccountId;
import com.duong.lumo.model.entity.weeks.BlockedAccount;
import com.duong.lumo.model.enums.BlockType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface BlockedAccountRepo extends JpaRepository<BlockedAccount, BlockedAccountId> {

    Optional<BlockedAccount> findByBlockerIdAndBlockedId(Integer blockerId, Integer blockedId);

    @Query("""
        SELECT b FROM BlockedAccount b
        WHERE b.blocker.id = :blockerId
    """)
    Page<BlockedAccount> findAllByBlockerId(Integer blockerId, Pageable pageable);


    boolean existsByBlockerIdAndBlockedIdAndType(Integer blockerId,
                                                 Integer blockedId,
                                                 BlockType type);
}