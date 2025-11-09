package com.duong.lumo.controller.chat;

import com.duong.lumo.config.security.principle.AccountPrincipal;
import com.duong.lumo.constants.ConstantsValue;
import com.duong.lumo.dto.request.chat.CreateDirectRoomRequest;
import com.duong.lumo.dto.response.ApiResponse;
import com.duong.lumo.dto.response.chat.ChatRoomSummaryResponse;
import com.duong.lumo.services.ChatRoomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(
        value = ConstantsValue.API_VERSION + "/chat",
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
}