package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.ChatMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ChatMessageRepo extends JpaRepository<ChatMessage, Integer> {
    @Query("""
           select m from ChatMessage m
           join fetch m.sender s
           join m.room r
           where r.id = :roomId
           order by m.createdAt desc
           """)
    Page<ChatMessage> findByRoomIdOrderByCreatedAtDesc(
            @Param("roomId") Integer roomId,
            Pageable pageable
    );
}