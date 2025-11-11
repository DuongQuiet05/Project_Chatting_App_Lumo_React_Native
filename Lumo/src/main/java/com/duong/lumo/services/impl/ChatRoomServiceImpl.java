package com.duong.lumo.services.impl;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.dto.request.chat.CreateDirectRoomRequest;
import com.duong.lumo.dto.request.chat.CreateGroupRoomRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.chat.ChatRoomSummaryResponse;
import com.duong.lumo.dto.response.page.PaginationDTO;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.chat.ChatMessage;
import com.duong.lumo.model.entity.chat.ChatRoom;
import com.duong.lumo.model.entity.chat.ChatRoomParticipant;
import com.duong.lumo.model.entity.ids.ChatRoomParticipantId;
import com.duong.lumo.model.enums.BlockType;
import com.duong.lumo.model.enums.ChatParticipantRole;
import com.duong.lumo.model.enums.ChatRoomFilter;
import com.duong.lumo.model.enums.ChatRoomType;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.chat.ChatMessageRepo;
import com.duong.lumo.repository.chat.ChatRoomParticipantRepo;
import com.duong.lumo.repository.chat.ChatRoomRepo;
import com.duong.lumo.repository.chat.MessageReceiptRepo;
import com.duong.lumo.repository.friendship.BlockedAccountRepo;
import com.duong.lumo.services.ChatRoomService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatRoomServiceImpl implements ChatRoomService {
    private final ChatRoomRepo chatRoomRepo;
    private final AccountRepo accountRepo;
    private final ChatRoomParticipantRepo chatRoomParticipantRepo;
    private final BlockedAccountRepo blockedAccountRepo;
    private final ChatMessageRepo chatMessageRepo;
    private final MessageReceiptRepo messageReceiptRepo;

    // ================== CREATE ROOMS ==================

    @Override
    @Transactional
    public ApiResponse<ChatRoomSummaryResponse> openDirectRoom(
            CreateDirectRoomRequest request,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();
        Integer targetId = request.getTargetAccountId();

        if (currentId.equals(targetId)) {
            throw new BadRequestException("You cannot create a direct room with yourself.");
        }

        Account me = getAccountOrThrow(currentId);
        Account target = getAccountOrThrow(targetId);

        if (isBlockedForChat(currentId, targetId)) {
            throw new BadRequestException(
                    "You cannot create a chat room with this user because one of you has blocked the other."
            );
        }

        Integer acc1 = Math.min(currentId, targetId);
        Integer acc2 = Math.max(currentId, targetId);

        // Tìm xem có room DIRECT sẵn chưa
        Optional<ChatRoom> existingOpt = chatRoomRepo.findDirectRoomBetween(acc1, acc2);

        final boolean existing = existingOpt.isPresent();

        ChatRoom room = existingOpt.orElseGet(() -> {
            ChatRoom newRoom = new ChatRoom();
            newRoom.setType(ChatRoomType.DIRECT);
            newRoom.setName(null);       // FE tự hiển thị tên người còn lại
            newRoom.setAvatarUrl(null);
            newRoom.setCreatedBy(me);

            ChatRoom savedRoom = chatRoomRepo.save(newRoom);

            addParticipant(savedRoom, me, ChatParticipantRole.MEMBER);
            addParticipant(savedRoom, target, ChatParticipantRole.MEMBER);

            return savedRoom;
        });

        ChatRoomSummaryResponse dto = toRoomSummary(room, me);

        String message = existing
                ? "Get direct chat room successfully."
                : "Create direct chat room successfully.";

        return ApiResponse.success(dto, message);
    }


    @Override
    @Transactional
    public ApiResponse<ChatRoomSummaryResponse> createGroupRoom(
            CreateGroupRoomRequest request,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();
        Account owner = getAccountOrThrow(currentId);

        ChatRoom room = new ChatRoom();
        room.setType(ChatRoomType.GROUP);
        room.setName(request.getName());
        room.setAvatarUrl(request.getAvatarUrl());
        room.setCreatedBy(owner);
        room.setCreatedAt(LocalDateTime.now());
        room.setUpdatedAt(LocalDateTime.now());

        ChatRoom saved = chatRoomRepo.save(room);

        // owner
        addParticipant(saved, owner, ChatParticipantRole.OWNER);

        // members
        for (Integer memberId : request.getMemberIds()) {
            if (memberId.equals(currentId)) continue;
            Account member = getAccountOrThrow(memberId);
            addParticipant(saved, member, ChatParticipantRole.MEMBER);
        }

        ChatRoomSummaryResponse dto = toRoomSummary(saved, owner);
        return ApiResponse.success(dto, "Group chat room created successfully.");
    }

    // ================== GET ROOMS  ==================


    @Override
    public ApiResponse<PaginationResponse<ChatRoomSummaryResponse>> getMyRooms(
            String keyword,
            ChatRoomFilter filter,
            int page,
            int size,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();

        if (page < 0) page = 0;
        if (size <= 0) size = 10;

        String kw = (keyword == null) ? "" : keyword.trim();
        ChatRoomFilter effectiveFilter = (filter == null) ? ChatRoomFilter.ALL : filter;
        String filterValue = effectiveFilter.name(); // -> "ALL" | "UNREAD" | "GROUP"

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by(Sort.Direction.DESC, "updatedAt")
        );

        Page<ChatRoom> roomPage = chatRoomRepo.searchMyRooms(
                currentId,
                kw,
                filterValue,
                pageable
        );

        Account currentUser = getAccountOrThrow(currentId);

        List<ChatRoomSummaryResponse> items = roomPage.getContent().stream()
                .map(room -> toRoomSummary(room, currentUser))
                .toList();

        PaginationDTO paginationDTO = PaginationDTO.builder()
                .currentPage(roomPage.getNumber())
                .pageSize(roomPage.getSize())
                .totalPages(roomPage.getTotalPages() == 0 ? 1 : roomPage.getTotalPages())
                .totalItems(roomPage.getTotalElements())
                .build();

        PaginationResponse<ChatRoomSummaryResponse> res =
                PaginationResponse.<ChatRoomSummaryResponse>builder()
                        .items(items)
                        .pagination(paginationDTO)
                        .build();

        String message;
        if (kw.isBlank() && effectiveFilter == ChatRoomFilter.ALL) {
            message = "Get chat rooms successfully.";
        } else if (!kw.isBlank()) {
            message = "Search chat rooms successfully.";
        } else if (effectiveFilter == ChatRoomFilter.UNREAD) {
            message = "Get unread chat rooms successfully.";
        } else { // GROUP
            message = "Get group chat rooms successfully.";
        }

        return ApiResponse.success(res, message);
    }



    // helper ---------------------------------
    private Account getAccountOrThrow(Integer id) {
        return accountRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Account not found: " + id));
    }

    private void addParticipant(ChatRoom room, Account acc, ChatParticipantRole role) {
        ChatRoomParticipantId id = new ChatRoomParticipantId(room.getId(), acc.getId());

        ChatRoomParticipant participant = new ChatRoomParticipant();
        participant.setId(id);
        participant.setRoom(room);
        participant.setAccount(acc);
        participant.setRole(role);
        participant.setMuted(false);

        chatRoomParticipantRepo.save(participant);
    }

    private boolean isBlockedForChat(Integer userAId, Integer userBId) {
        // A chặn B FULL hoặc B chặn A FULL → cấm tạo phòng
        boolean aBlockedB = blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
                userAId,
                userBId,
                BlockType.FULL
        );
        boolean bBlockedA = blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
                userBId,
                userAId,
                BlockType.FULL
        );
        return aBlockedB || bBlockedA;
    }

    private ChatRoomSummaryResponse toRoomSummary(ChatRoom room, Account currentUser) {
        // Lấy participant kèm account để tránh lazy N+1
        List<ChatRoomParticipant> participants =
                chatRoomParticipantRepo.findByRoomIdWithAccount(room.getId());

        // Lấy tin nhắn cuối cùng (nếu có)
        ChatMessage lastMessage = findLastMessage(room.getId());

        LocalDateTime lastMessageAt =
                lastMessage != null ? lastMessage.getCreatedAt() : room.getUpdatedAt();

        Integer lastSenderId = (lastMessage != null && lastMessage.getSender() != null)
                ? lastMessage.getSender().getId()
                : null;

        if (room.getType() == ChatRoomType.DIRECT) {
            // DIRECT: cần 2 account tương ứng account1 / account2
            List<Account> accounts = participants.stream()
                    .map(ChatRoomParticipant::getAccount)
                    .distinct()
                    .sorted(Comparator.comparing(Account::getId))
                    .toList();

            if (accounts.size() < 2) {
                // fallback nhẹ, tránh nổ app, nhưng về logic thì DIRECT phải luôn có 2 người
                Account only = accounts.get(0);
                int unreadOnly = getUnreadCount(room.getId(), only.getId());

                String previewOnly = buildLastMessagePreview(lastMessage, only);

                return ChatRoomSummaryResponse.builder()
                        .id(room.getId())
                        .type(room.getType())
                        .groupName(null)

                        .accountId1(only.getId())
                        .accountId2(null)
                        .accountName1(only.getDisplayName())
                        .accountName2(null)

                        .groupAvatar(null)
                        .accountAvatar1(only.getAvatarUrl())
                        .accountAvatar2(null)

                        .lastMessagePreview1(previewOnly)
                        .lastMessagePreview2(previewOnly)

                        .lastMessageAt(lastMessageAt)
                        .lastMessageAt1(lastMessageAt)
                        .lastMessageAt2(lastMessageAt)

                        .unreadCount1(unreadOnly)
                        .unreadCount2(0)

                        .lastSenderId(lastSenderId)
                        .build();
            }

            Account acc1 = accounts.get(0);
            Account acc2 = accounts.get(1);

            String preview1 = buildLastMessagePreview(lastMessage, acc1);
            String preview2 = buildLastMessagePreview(lastMessage, acc2);

            int unread1 = getUnreadCount(room.getId(), acc1.getId());
            int unread2 = getUnreadCount(room.getId(), acc2.getId());

            return ChatRoomSummaryResponse.builder()
                    .id(room.getId())
                    .type(room.getType())
                    .groupName(null) // direct thì luôn null

                    .accountId1(acc1.getId())
                    .accountId2(acc2.getId())
                    .accountName1(acc1.getDisplayName())
                    .accountName2(acc2.getDisplayName())

                    .groupAvatar(null)
                    .accountAvatar1(acc1.getAvatarUrl())
                    .accountAvatar2(acc2.getAvatarUrl())

                    .lastMessagePreview1(preview1)
                    .lastMessagePreview2(preview2)

                    .lastMessageAt(lastMessageAt) // chung, dùng để sort list
                    .lastMessageAt1(lastMessageAt)
                    .lastMessageAt2(lastMessageAt)

                    .unreadCount1(unread1)
                    .unreadCount2(unread2)

                    .lastSenderId(lastSenderId)
                    .build();

        } else {
            // GROUP: ưu tiên thông tin nhóm + unread của currentUser
            String previewForCurrent = buildLastMessagePreview(lastMessage, currentUser);
            int unreadForCurrent = getUnreadCount(room.getId(), currentUser.getId());

            return ChatRoomSummaryResponse.builder()
                    .id(room.getId())
                    .type(room.getType())

                    .groupName(room.getName())

                    // Ở group: account1 = currentUser, account2 để null (không dùng)
                    .accountId1(currentUser.getId())
                    .accountId2(null)
                    .accountName1(currentUser.getDisplayName())
                    .accountName2(null)

                    .groupAvatar(room.getAvatarUrl())
                    .accountAvatar1(currentUser.getAvatarUrl())
                    .accountAvatar2(null)

                    .lastMessagePreview1(previewForCurrent)
                    .lastMessagePreview2(previewForCurrent)

                    .lastMessageAt(lastMessageAt)
                    .lastMessageAt1(lastMessageAt)
                    .lastMessageAt2(lastMessageAt)

                    .unreadCount1(unreadForCurrent)
                    .unreadCount2(0)

                    .lastSenderId(lastSenderId)
                    .build();
        }
    }


    private ChatMessage findLastMessage(Integer roomId) {
        Page<ChatMessage> page = chatMessageRepo.findByRoomIdOrderByCreatedAtDesc(
                roomId,
                PageRequest.of(0, 1)
        );

        if (page.hasContent()) {
            return page.getContent().get(0);
        }
        return null;
    }
    private int getUnreadCount(Integer roomId, Integer accountId) {
        if (accountId == null) {
            return 0;
        }
        long count = messageReceiptRepo.countUnreadByRoomAndAccount(roomId, accountId);
        if (count > Integer.MAX_VALUE) {
            return Integer.MAX_VALUE;
        }
        return (int) count;
    }
    private String buildLastMessagePreview(ChatMessage message, Account viewer) {
        if (message == null) {
            return null;
        }

        String base;
        if (message.getContent() != null && !message.getContent().isBlank()) {
            base = message.getContent();
        } else if (message.getAttachmentUrl() != null) {
            base = "[Tệp đính kèm]";
        } else {
            base = "[Tin nhắn]";
        }

        boolean isSender = message.getSender() != null
                && message.getSender().getId().equals(viewer.getId());

        if (isSender) {
            return "Bạn: " + base;
        } else if (message.getSender() != null
                && message.getSender().getDisplayName() != null) {
            return message.getSender().getDisplayName() + ": " + base;
        } else {
            return base;
        }
    }

}
