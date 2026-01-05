package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.ChatRoomParticipant;
import com.duong.lumo.model.entity.ids.ChatRoomParticipantId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ChatRoomParticipantRepo extends JpaRepository<ChatRoomParticipant, ChatRoomParticipantId> {

    @Query("select p from ChatRoomParticipant p where p.room.id = :roomId and p.account.id = :accountId")
    Optional<ChatRoomParticipant> findByRoomIdAndAccountId(@Param("roomId") Integer roomId, @Param("accountId") Integer accountId);


    @Query("select p from ChatRoomParticipant p where p.room.id = :roomId")
    List<ChatRoomParticipant> findByRoomId(@Param("roomId") Integer roomId);

    boolean existsByRoom_IdAndAccount_Id(Integer roomId, Integer accountId);


    @Query("""
           select p from ChatRoomParticipant p
           join fetch p.account a
           where p.room.id = :roomId
           """)
    List<ChatRoomParticipant> findByRoomIdWithAccount(@Param("roomId") Integer roomId);


}