package com.duong.lumo.repository.chat;

import com.duong.lumo.model.entity.chat.ChatRoom;
import com.duong.lumo.model.enums.ChatRoomFilter;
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

// 1. Ẩn phòng DIRECT nếu FULL block
// 2. Lọc theo filter: ALL / GROUP / UNREAD
// 3. Keyword search

    @Query("""
       select distinct r
       from ChatRoom r
       join r.participants pCurrent
       where pCurrent.account.id = :accountId
         and (
             r.type = com.duong.lumo.model.enums.ChatRoomType.GROUP
             or (
                 r.type = com.duong.lumo.model.enums.ChatRoomType.DIRECT
                 and not exists (
                     select 1
                     from BlockedAccount b
                     where b.type = com.duong.lumo.model.enums.BlockType.FULL
                       and (
                           (b.blocker.id = :accountId and b.blocked.id in (
                               select p2.account.id
                               from ChatRoomParticipant p2
                               where p2.room = r
                                 and p2.account.id <> :accountId
                           ))
                           or
                           (b.blocked.id = :accountId and b.blocker.id in (
                               select p3.account.id
                               from ChatRoomParticipant p3
                               where p3.room = r
                                 and p3.account.id <> :accountId
                           ))
                       )
                 )
             )
         )
         and (
             :filter = 'ALL'
             or (
                 :filter = 'GROUP'
                 and r.type = com.duong.lumo.model.enums.ChatRoomType.GROUP
             )
             or (
                 :filter = 'UNREAD'
                 and exists (
                     select 1
                     from MessageReceipt mr
                     join mr.message m
                     where m.room = r
                       and mr.account.id = :accountId
                       and mr.status <> com.duong.lumo.model.enums.MessageStatus.READ
                 )
             )
         )
         and (
             :kw is null
             or :kw = ''
             or (
                 (
                     r.type = com.duong.lumo.model.enums.ChatRoomType.GROUP
                     and lower(r.name) like lower(concat('%', :kw, '%'))
                 )
                 or
                 (
                     r.type = com.duong.lumo.model.enums.ChatRoomType.DIRECT
                     and exists (
                         select 1
                         from ChatRoomParticipant pOther
                         join pOther.account aOther
                         where pOther.room = r
                           and aOther.id <> :accountId
                           and (
                               lower(aOther.displayName) like lower(concat('%', :kw, '%'))
                               or lower(aOther.fullName) like lower(concat('%', :kw, '%'))
                           )
                     )
                 )
             )
         )
       order by r.updatedAt desc
       """)
    Page<ChatRoom> searchMyRooms(
            @Param("accountId") Integer accountId,
            @Param("kw") String keyword,
            @Param("filter") String filter,
            Pageable pageable
    );

}