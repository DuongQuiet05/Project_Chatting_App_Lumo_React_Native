package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.MessageReceipt;
import com.duong.lumo.model.entity.ids.MessageReceiptId;
import com.duong.lumo.model.enums.MessageStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface MessageReceiptRepo extends JpaRepository<MessageReceipt, MessageReceiptId> {

    List<MessageReceipt> findByMessage_Id(Integer messageId);

    List<MessageReceipt> findByAccount_IdAndStatus(Integer accountId, MessageStatus status);

    @Query("""
        select count(r) 
        from MessageReceipt r
        join r.message m
        where m.room.id = :roomId
          and r.account.id = :accountId
          and m.deleted = false
          and r.status <> com.duong.lumo.model.enums.MessageStatus.READ
        """)
    long countUnreadByRoomAndAccount(
            @Param("roomId") Integer roomId,
            @Param("accountId") Integer accountId
    );

}
