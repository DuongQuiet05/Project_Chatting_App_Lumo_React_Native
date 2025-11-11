package com.duong.lumo.controller.chat;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.constants.ConstantsValue;
import com.duong.lumo.dto.request.chat.CreateDirectRoomRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.chat.ChatRoomSummaryResponse;
import com.duong.lumo.dto.response.page.PaginationResponse;
import com.duong.lumo.model.enums.ChatRoomFilter;
import com.duong.lumo.services.ChatRoomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(
        value = ConstantsValue.API_VERSION + "/chat", // /api/v1
        produces = MediaType.APPLICATION_JSON_VALUE
)
@RequiredArgsConstructor
@Tag(
        name = "Chat Room",
        description = "APIs for managing chat rooms (direct & group)."
)
public class ChatRoomController {

    private final ChatRoomService chatRoomService;


    @Operation(
            summary = "Create or get direct chat room",
            description = "Create a direct chat room between current user and target account. " +
                    "If the room already exists, returns the existing room."
    )
    @PostMapping(
            value = "/rooms/direct",
            consumes = MediaType.APPLICATION_JSON_VALUE
    )
    public ApiResponse<ChatRoomSummaryResponse> createDirectRoom(
            @Valid @RequestBody CreateDirectRoomRequest request,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return chatRoomService.openDirectRoom(request, principal);
    }


    @Operation(
            summary = "Get / search my chat rooms",
            description = """
                Lấy danh sách phòng chat của user hiện tại với phân trang.
                - keyword rỗng hoặc không truyền: lấy tất cả theo filter.
                - filter = ALL: tất cả
                - filter = UNREAD: chỉ phòng có tin chưa đọc
                - filter = GROUP: chỉ phòng nhóm
                """
    )
    @GetMapping("/rooms")
    public ApiResponse<PaginationResponse<ChatRoomSummaryResponse>> getMyRooms(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "ALL") ChatRoomFilter filter,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @Parameter(hidden = true)
            @AuthenticationPrincipal AccountPrincipal principal
    ) {
        return chatRoomService.getMyRooms(keyword, filter, page, size, principal);
    }



}