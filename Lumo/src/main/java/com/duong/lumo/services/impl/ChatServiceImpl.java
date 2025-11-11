//package com.duong.lumo.services.impl;
//
//import com.duong.lumo.config.security.principle.AccountPrincipal;
//import com.duong.lumo.dto.request.chat.SendMessageRequest;
//import com.duong.lumo.dto.response.ApiResponse;
//import com.duong.lumo.dto.response.chat.ChatMessageResponse;
//import com.duong.lumo.dto.response.page.PaginationDTO;
//import com.duong.lumo.dto.response.page.PaginationResponse;
//import com.duong.lumo.exception.BadRequestException;
//import com.duong.lumo.model.entity.Account;
//import com.duong.lumo.model.entity.chat.ChatMessage;
//import com.duong.lumo.model.entity.chat.ChatRoom;
//import com.duong.lumo.model.entity.chat.ChatRoomParticipant;
//import com.duong.lumo.model.entity.chat.MessageReceipt;
//import com.duong.lumo.model.entity.ids.MessageReceiptId;
//import com.duong.lumo.model.enums.BlockType;
//
//import com.duong.lumo.model.enums.ChatRoomType;
//import com.duong.lumo.model.enums.MessageStatus;
//import com.duong.lumo.model.enums.MessageType;
//import com.duong.lumo.repository.account.AccountRepo;
//import com.duong.lumo.repository.chat.ChatMessageRepo;
//import com.duong.lumo.repository.chat.ChatRoomParticipantRepo;
//import com.duong.lumo.repository.chat.ChatRoomRepo;
//import com.duong.lumo.repository.chat.MessageReceiptRepo;
//import com.duong.lumo.repository.friendship.BlockedAccountRepo;
//import com.duong.lumo.services.ChatService;
//
//import jakarta.transaction.Transactional;
//import lombok.RequiredArgsConstructor;
//
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.PageRequest;
//import org.springframework.data.domain.Pageable;
//import org.springframework.stereotype.Service;
//
//import java.time.LocalDateTime;
//import java.util.List;
//import java.util.NoSuchElementException;
//
//
//@Service
//@RequiredArgsConstructor
//public class ChatServiceImpl implements ChatService {
//    private final ChatRoomRepo chatRoomRepo;
//    private final ChatRoomParticipantRepo chatRoomParticipantRepo;
//    private final ChatMessageRepo chatMessageRepo;
//    private final AccountRepo accountRepo;
//    private final BlockedAccountRepo blockedAccountRepo;
//    private final MessageReceiptRepo messageReceiptRepo;
//
//
//    @Override
//    @Transactional
//    public ApiResponse<ChatMessageResponse> sendMessage(
//            SendMessageRequest request,
//            AccountPrincipal principal
//    ) {
//        Integer currentId = principal.getId();
//        Integer roomId = request.getRoomId();
//
//        // 1. Kiểm tra user có nằm trong room không
//        ChatRoomParticipant participant = chatRoomParticipantRepo
//                .findByRoomIdAndAccountId(roomId, currentId)
//                .orElseThrow(() -> new BadRequestException("You are not a participant of this room."));
//
//        ChatRoom room = participant.getRoom();
//
//        // 2. Nếu là DIRECT thì check block MESSAGE/FULL giữa 2 người
//        if (room.getType() == ChatRoomType.DIRECT) {
//            Account other = room.getParticipants().stream()
//                    .map(ChatRoomParticipant::getAccount)
//                    .filter(acc -> !acc.getId().equals(currentId))
//                    .findFirst()
//                    .orElseThrow(() -> new BadRequestException("Invalid direct room configuration."));
//
//            if (isBlockedForMessage(currentId, other.getId())) {
//                throw new BadRequestException("You cannot send messages in this room because one of you has blocked the other.");
//            }
//        }
//
//        // 3. Validate type + nội dung
//        MessageType type = request.getType();
//        String content = request.getContent() != null ? request.getContent().trim() : "";
//
//        if (type == MessageType.TEXT) {
//            if (content.isBlank()) {
//                throw new BadRequestException("Message content must not be blank.");
//            }
//            //  OPTION 1: TEXT thì bỏ attachmentUrl luôn, cho dù FE/Swagger có gửi cũng kệ
//            request.setAttachmentUrl(null);
//        } else {
//            // Non-text thì bắt buộc phải có attachmentUrl
//            if (request.getAttachmentUrl() == null || request.getAttachmentUrl().isBlank()) {
//                throw new BadRequestException("Attachment URL is required for non-text messages.");
//            }
//        }
//
//        Account sender = getAccountOrThrow(currentId);
//
//        ChatMessage msg = new ChatMessage();
//        msg.setRoom(room);
//        msg.setSender(sender);
//        msg.setType(type);
//        msg.setContent(content);
//        msg.setAttachmentUrl(request.getAttachmentUrl()); // TEXT thì chắc chắn là null
//        msg.setSystem(false);
//        msg.setDeleted(false);
//
//        ChatMessage saved = chatMessageRepo.save(msg);
//
//        // tạo receipts cho các người nhận
//        createReceiptsForMessage(saved);
//
//        // cập nhật updatedAt room để sort theo phòng hoạt động gần nhất
//        room.setUpdatedAt(LocalDateTime.now());
//        chatRoomRepo.save(room);
//
//        ChatMessageResponse dto = toMessageResponse(saved);
//        return ApiResponse.success(dto, "Send message successfully.");
//    }
//
//    @Override
//    public ApiResponse<PaginationResponse<ChatMessageResponse>> getMessagesByRoom(
//            Integer roomId,
//            int page,
//            int size,
//            AccountPrincipal principal
//    ) {
//        Integer currentId = principal.getId();
//
//        // 1. Check tham gia phòng
//        boolean isParticipant = chatRoomParticipantRepo
//                .existsByRoom_IdAndAccount_Id(roomId, currentId);
//
//        if (!isParticipant) {
//            throw new BadRequestException("You are not a participant of this room.");
//        }
//
//        // 2. PageRequest – sort DESC theo createdAt (mới nhất trước)
//        Pageable pageable = PageRequest.of(page, size);
//        Page<ChatMessage> messages = chatMessageRepo.findByRoomIdOrderByCreatedAtDesc(roomId, pageable);
//
//        List<ChatMessageResponse> items = messages.getContent().stream()
//                .map(this::toMessageResponse)
//                .toList();
//
//        PaginationDTO paginationDTO = PaginationDTO.builder()
//                .currentPage(messages.getNumber())
//                .pageSize(messages.getSize())
//                .totalPages(messages.getTotalPages())
//                .totalItems(messages.getTotalElements())
//                .build();
//
//        PaginationResponse<ChatMessageResponse> body = PaginationResponse.<ChatMessageResponse>builder()
//                .items(items)
//                .pagination(paginationDTO)
//                .build();
//
//        return ApiResponse.success(body, "Get messages successfully.");
//    }
//
//
//    //helper ---------------------------------------------
//    private Account getAccountOrThrow(Integer id) {
//        return accountRepo.findById(id)
//                .orElseThrow(() -> new NoSuchElementException("Account not found: " + id));
//    }
//    private boolean isBlockedForMessage(Integer userAId, Integer userBId) {
//        // message bị chặn nếu có FULL hoặc MESSAGE_ONLY 2 chiều
//        boolean aBlockedB = blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
//                userAId, userBId, BlockType.FULL
//        ) || blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
//                userAId, userBId, BlockType.MESSAGE_ONLY
//        );
//
//        boolean bBlockedA = blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
//                userBId, userAId, BlockType.FULL
//        ) || blockedAccountRepo.existsByBlockerIdAndBlockedIdAndType(
//                userBId, userAId, BlockType.MESSAGE_ONLY
//        );
//
//        return aBlockedB || bBlockedA;
//    }
//
//    private ChatMessageResponse toMessageResponse(ChatMessage entity) {
//        Account sender = entity.getSender();
//
//        return ChatMessageResponse.builder()
//                .id(entity.getId())
//                .roomId(entity.getRoom().getId())
//                .senderId(sender.getId())
//                .senderDisplayName(sender.getDisplayName())
//                .senderAvatarUrl(sender.getAvatarUrl())
//                .type(entity.getType())
//                .content(entity.getContent())
//                .attachmentUrl(entity.getAttachmentUrl())
//                .system(entity.isSystem())
//                .deleted(entity.isDeleted())
//                .createdAt(entity.getCreatedAt())
//                .build();
//    }
//
//    private void createReceiptsForMessage(ChatMessage message) {
//        ChatRoom room = message.getRoom();
//        Integer roomId = room.getId();
//        Integer senderId = message.getSender().getId();
//
//        // Lấy tất cả participant của phòng (kèm account)
//        List<ChatRoomParticipant> participants =
//                chatRoomParticipantRepo.findByRoomIdWithAccount(roomId);
//
//        LocalDateTime now = LocalDateTime.now();
//
//        for (ChatRoomParticipant p : participants) {
//            Account acc = p.getAccount();
//            if (acc.getId().equals(senderId)) {
//                // thường không cần receipt cho chính sender, bỏ qua
//                continue;
//            }
//
//            MessageReceiptId id = new MessageReceiptId(
//                    message.getId(),
//                    acc.getId()
//            );
//
//            MessageReceipt receipt = new MessageReceipt();
//            receipt.setId(id);
//            receipt.setMessage(message);
//            receipt.setAccount(acc);
//            receipt.setStatus(MessageStatus.SENT);
//            receipt.setUpdatedAt(now);
//
//            messageReceiptRepo.save(receipt);
//        }
//    }
//
//}