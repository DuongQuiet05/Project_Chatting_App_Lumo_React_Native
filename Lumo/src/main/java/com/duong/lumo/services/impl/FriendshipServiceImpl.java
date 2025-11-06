package com.duong.lumo.services.impl;

import com.duong.lumo.dto.request.friendship.*;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.exception.ForbiddenException;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.FriendshipId;
import com.duong.lumo.model.entity.weeks.Friendship;
import com.duong.lumo.model.enums.FriendshipStatus;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.friendship.FriendshipRepo;
import com.duong.lumo.security.principle.AccountPrincipal;
import com.duong.lumo.services.FriendshipService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.NoSuchElementException;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class FriendshipServiceImpl implements FriendshipService {

    private final AccountRepo accountRepo;
    private final FriendshipRepo friendshipRepo;

    @Override
    @Transactional
    public ApiResponse<String> sendFriendRequest(SendFriendRequest request,
                                                 AccountPrincipal principal) {
        Integer senderId = principal.getId();
        Integer receiverId = request.getReceiverAccountId();

        if (senderId.equals(receiverId)) {
            throw new BadRequestException("You cannot send a friend request to yourself.");
        }

        Account sender = getAccountOrThrow(senderId);
        Account receiver = getAccountOrThrow(receiverId);

        //  Check cả 2 chiều A–B và B–A
        Optional<Friendship> existingOpt = findFriendshipBetween(senderId, receiverId);

        if (existingOpt.isPresent()) {
            Friendship existing = existingOpt.get();

            if (existing.getStatus() == FriendshipStatus.ACCEPTED) {
                throw new BadRequestException("You are already friends with this user.");
            }

            if (existing.getStatus() == FriendshipStatus.PENDING) {
                // account1 là người gửi lời mời
                Integer requesterId = existing.getAccount1().getId();

                if (requesterId.equals(senderId)) {
                    // Mình đã gửi trước rồi
                    throw new BadRequestException("You have already sent a friend request to this user.");
                } else {
                    // Người ta đã gửi cho mình
                    throw new BadRequestException("This user has already sent you a friend request. Please accept it instead.");
                }
            }
        }

        // Nếu không tồn tại mối quan hệ nào → tạo request mới
        FriendshipId id = new FriendshipId(senderId, receiverId);

        Friendship friendship = new Friendship();
        friendship.setId(id);
        friendship.setAccount1(sender);
        friendship.setAccount2(receiver);
        friendship.setStatus(FriendshipStatus.PENDING);

        friendshipRepo.save(friendship);

        return ApiResponse.success(null,
                "Friend request sent to " + receiver.getDisplayName());
    }

    @Override
    public ApiResponse<String> acceptFriendRequest(AcceptFriendRequest req,
                                                   AccountPrincipal principal) {
        Integer receiverId = principal.getId();

        FriendshipId id = new FriendshipId(req.getSenderId(), receiverId);

        Friendship friendship = friendshipRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Friendship not found"));

        if (!friendship.getStatus().equals(FriendshipStatus.PENDING)) {
            throw new BadRequestException("This friend request is not pending.");
        }

        if (!friendship.getAccount2().getId().equals(receiverId)) {
            throw new ForbiddenException("You cannot accept this request.");
        }

        friendship.setStatus(FriendshipStatus.ACCEPTED);
        friendshipRepo.save(friendship);

        return ApiResponse.success(null,
                "You are now friends with " + friendship.getAccount1().getDisplayName());
    }


    @Override
    @Transactional
    public ApiResponse<String> cancelFriendRequest(CancelFriendRequestRequest request,
                                                   AccountPrincipal principal) {
        Integer senderId = principal.getId();
        Integer receiverId = request.getReceiverId();

        FriendshipId id = new FriendshipId(senderId, receiverId);
        Friendship friendship = friendshipRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Friend request not found."));

        if (friendship.getStatus() != FriendshipStatus.PENDING) {
            throw new BadRequestException("Only pending friend requests can be cancelled.");
        }

        if (!friendship.getAccount1().getId().equals(senderId)) {
            throw new ForbiddenException("You are not the sender of this friend request.");
        }

        friendshipRepo.delete(friendship);

        return ApiResponse.success(null,
                "Friend request to " + friendship.getAccount2().getDisplayName() + " has been cancelled.");
    }

    @Override
    @Transactional
    public ApiResponse<String> rejectFriendRequest(RejectFriendRequestRequest request,
                                                   AccountPrincipal principal) {
        Integer receiverId = principal.getId();
        Integer senderId = request.getSenderId();

        FriendshipId id = new FriendshipId(senderId, receiverId);
        Friendship friendship = friendshipRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Friend request not found."));

        if (friendship.getStatus() != FriendshipStatus.PENDING) {
            throw new BadRequestException("Only pending friend requests can be rejected.");
        }

        if (!friendship.getAccount2().getId().equals(receiverId)) {
            throw new ForbiddenException("You are not the receiver of this friend request.");
        }

        friendshipRepo.delete(friendship);

        return ApiResponse.success(null,
                "Friend request from " + friendship.getAccount1().getDisplayName() + " has been rejected.");
    }

    @Override
    @Transactional
    public ApiResponse<String> unfriend(UnfriendRequest request,
                                        AccountPrincipal principal) {
        Integer meId = principal.getId();
        Integer friendId = request.getFriendId();

        // Có thể lưu 1 chiều (sender, receiver) nên ta check cả hai hướng
        Friendship friendship = findFriendshipBetween(meId, friendId)
                .orElseThrow(() -> new NoSuchElementException("Friendship not found."));

        if (friendship.getStatus() != FriendshipStatus.ACCEPTED) {
            throw new BadRequestException("Only accepted friendships can be removed.");
        }

        if (!friendship.getAccount1().getId().equals(meId)
                && !friendship.getAccount2().getId().equals(meId)) {
            throw new ForbiddenException("You are not part of this friendship.");
        }

        friendshipRepo.delete(friendship);

        return ApiResponse.success(null,
                "You are no longer friends with " + getOtherDisplayName(friendship, meId));
    }

//    helper ----------------------------------------

    private Optional<Friendship> findFriendshipBetween(Integer id1, Integer id2) {
        return friendshipRepo.findByAccount1IdAndAccount2Id(id1, id2)
                .or(() -> friendshipRepo.findByAccount1IdAndAccount2Id(id2, id1));
    }

    private Account getAccountOrThrow(Integer id) {
        return accountRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Account not found with id: " + id));
    }

    private String getOtherDisplayName(Friendship friendship, Integer meId) {
        if (friendship.getAccount1().getId().equals(meId)) {
            return friendship.getAccount2().getDisplayName();
        }
        return friendship.getAccount1().getDisplayName();
    }
}
