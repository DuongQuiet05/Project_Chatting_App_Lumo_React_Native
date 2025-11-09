package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.ChatRoom;
import com.duong.lumo.model.enums.ChatRoomType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ChatRoomRepo extends JpaRepository<ChatRoom, Integer> {

    @Query("""
       select r from ChatRoom r
       join r.participants p1
       join r.participants p2
       where r.type = com.duong.lumo.model.enums.ChatRoomType.DIRECT
         and p1.account.id = :accountId1
         and p2.account.id = :accountId2
       """)
    Optional<ChatRoom> findDirectRoomBetween(
            @Param("accountId1") Integer accountId1,
            @Param("accountId2") Integer accountId2
    );


    @Query("""
           select distinct r from ChatRoom r
           join r.participants p
           where p.account.id = :accountId
           order by r.updatedAt desc
           """)
    Page<ChatRoom> findByParticipant(
            @Param("accountId") Integer accountId,
            Pageable pageable
    );
}