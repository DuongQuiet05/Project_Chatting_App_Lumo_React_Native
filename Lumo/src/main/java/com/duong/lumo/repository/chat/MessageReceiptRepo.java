package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.MessageReceipt;
import com.duong.lumo.model.entity.ids.MessageReceiptId;
import com.duong.lumo.model.enums.MessageStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MessageReceiptRepo extends JpaRepository<MessageReceipt, MessageReceiptId> {

    List<MessageReceipt> findByMessage_Id(Integer messageId);

    List<MessageReceipt> findByAccount_IdAndStatus(Integer accountId, MessageStatus status);

}
