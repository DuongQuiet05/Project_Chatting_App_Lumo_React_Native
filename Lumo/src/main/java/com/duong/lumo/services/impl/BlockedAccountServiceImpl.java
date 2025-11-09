package com.duong.lumo.services.impl;

import com.duong.lumo.dto.request.friendship.block.BlockAccountRequest;
import com.duong.lumo.dto.request.friendship.block.UnblockAccountRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.friendship.block.BlockedAccountResponse;
import com.duong.lumo.dto.response.page.PaginationDTO;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.model.entity.Account;
import com.duong.lumo.model.entity.ids.BlockedAccountId;
import com.duong.lumo.model.entity.weeks.BlockedAccount;
import com.duong.lumo.repository.account.AccountRepo;
import com.duong.lumo.repository.friendship.BlockedAccountRepo;
import com.duong.lumo.repository.friendship.FriendshipRepo;
import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.services.BlockedAccountService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.NoSuchElementException;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BlockedAccountServiceImpl implements BlockedAccountService {

    private final BlockedAccountRepo blockedAccountRepo;
    private final AccountRepo accountRepo;
    private final FriendshipRepo friendshipRepo;

    @Override
    @Transactional
    public ApiResponse<String> blockAccount(BlockAccountRequest req, AccountPrincipal principal) {
        Integer blockerId = principal.getId();
        Integer blockedId = req.getBlockedId();

        if (blockerId.equals(blockedId)) {
            throw new BadRequestException("You cannot block yourself.");
        }

        // check tồn tại chưa
        Optional<BlockedAccount> existing = blockedAccountRepo.findByBlockerIdAndBlockedId(blockerId, blockedId);
        if (existing.isPresent()) {
            throw new BadRequestException("You already blocked this user.");
        }

        Account blocker = accountRepo.findById(blockerId)
                .orElseThrow(() -> new NoSuchElementException("Blocker not found"));
        Account blocked = accountRepo.findById(blockedId)
                .orElseThrow(() -> new NoSuchElementException("Blocked user not found"));

        // Xóa friendship nếu có
        friendshipRepo.findByAccount1IdAndAccount2Id(blockerId, blockedId)
                .or(() -> friendshipRepo.findByAccount1IdAndAccount2Id(blockedId, blockerId))
                .ifPresent(friendshipRepo::delete);

        BlockedAccount blockedAccount = BlockedAccount.builder()
                .id(new BlockedAccountId(blockerId, blockedId))
                .blocker(blocker)
                .blocked(blocked)
                .type(req.getType())
                .build();

        blockedAccountRepo.save(blockedAccount);

        return ApiResponse.success(null, "Account blocked successfully");
    }

    @Override
    @Transactional
    public ApiResponse<String> unblockAccount(UnblockAccountRequest req, AccountPrincipal principal) {
        Integer blockerId = principal.getId();
        Integer blockedId = req.getBlockedId();

        BlockedAccountId id = new BlockedAccountId(blockerId, blockedId);
        blockedAccountRepo.findById(id)
                .ifPresentOrElse(blockedAccountRepo::delete, () -> {
                    throw new NoSuchElementException("This user is not blocked.");
                });

        return ApiResponse.success(null, "Account unblocked successfully");
    }

    @Override
    public ApiResponse<PaginationResponse<BlockedAccountResponse>> getBlockedList(
            int page, int size, AccountPrincipal principal) {
        Integer blockerId = principal.getId();

        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.max(size, 1), Sort.by("createdAt").descending());
        Page<BlockedAccount> blockedPage = blockedAccountRepo.findAllByBlockerId(blockerId, pageable);

        var items = blockedPage.getContent().stream().map(b -> new BlockedAccountResponse(
                b.getBlocked().getId(),
                b.getBlocked().getDisplayName(),
                b.getBlocked().getFullName(),
                b.getBlocked().getAvatarUrl(),
                b.getType(),
                b.getCreatedAt()
        )).toList();

        PaginationDTO pagination = PaginationDTO.builder()
                .currentPage(page)
                .pageSize(size)
                .totalPages(blockedPage.getTotalPages() == 0 ? 1 : blockedPage.getTotalPages())
                .totalItems(blockedPage.getTotalElements())
                .build();

        PaginationResponse<BlockedAccountResponse> result = PaginationResponse.<BlockedAccountResponse>builder()
                .items(items)
                .pagination(pagination)
                .build();

        return ApiResponse.success(result, "Blocked users list");
    }
}
