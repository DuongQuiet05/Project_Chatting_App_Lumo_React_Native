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
import com.duong.lumo.model.entity.chat.ChatRoom;
import com.duong.lumo.model.entity.chat.ChatRoomParticipant;
import com.duong.lumo.model.entity.ids.ChatRoomParticipantId;
import com.duong.lumo.model.enums.BlockType;
import com.duong.lumo.model.enums.ChatParticipantRole;
import com.duong.lumo.model.enums.ChatRoomType;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.chat.ChatRoomParticipantRepo;
import com.duong.lumo.repository.chat.ChatRoomRepo;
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
            int page,
            int size,
            AccountPrincipal principal
    ) {
        Integer currentId = principal.getId();

        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.max(size, 1),
                Sort.by(Sort.Direction.DESC, "updatedAt")
        );

        Page<ChatRoom> rooms = chatRoomRepo.findByParticipant(currentId, pageable);

        List<ChatRoomSummaryResponse> items = rooms.getContent().stream()
                .map(room -> toRoomSummary(room, getAccountOrThrow(currentId)))
                .collect(Collectors.toList());

        PaginationDTO paginationDTO = PaginationDTO.builder()
                .currentPage(rooms.getNumber())
                .pageSize(rooms.getSize())
                .totalPages(rooms.getTotalPages())
                .totalItems(rooms.getTotalElements())
                .build();

        PaginationResponse<ChatRoomSummaryResponse> res = PaginationResponse.<ChatRoomSummaryResponse>builder()
                .items(items)
                .pagination(paginationDTO)
                .build();

        return ApiResponse.success(res, "Get chat rooms successfully.");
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
        String name;
        String avatarUrl;

        if (room.getType() == ChatRoomType.DIRECT) {
            // Tìm participant còn lại trong phòng
            Account other = room.getParticipants().stream()
                    .map(ChatRoomParticipant::getAccount)
                    .filter(acc -> !acc.getId().equals(currentUser.getId()))
                    .findFirst()
                    // fallback nếu có lỗi dữ liệu thì vẫn không để null
                    .orElse(currentUser);

            name = other.getDisplayName();
            avatarUrl = other.getAvatarUrl();
        } else {
            name = room.getName();
            avatarUrl = room.getAvatarUrl();
        }

        // TODO: sau này tính lastMessagePreview/lastMessageAt cho đẹp
        String lastMessagePreview = null;
        LocalDateTime lastMessageAt = room.getUpdatedAt();

        return ChatRoomSummaryResponse.builder()
                .id(room.getId())
                .type(room.getType())
                .name(name)
                .avatarUrl(avatarUrl)
                .lastMessagePreview(lastMessagePreview)
                .lastMessageAt(lastMessageAt)
                .unreadCount(0)
                .build();
    }

}
