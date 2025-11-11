//package com.duong.lumo.controller.chat;
//
//import com.duong.lumo.config.security.principle.AccountPrincipal;
//import com.duong.lumo.constants.ConstantsValue;
//import com.duong.lumo.dto.request.chat.SendMessageRequest;
//import com.duong.lumo.dto.response.ApiResponse;
//import com.duong.lumo.dto.response.chat.ChatMessageResponse;
//import com.duong.lumo.dto.response.page.PaginationResponse;
//import com.duong.lumo.services.ChatService;
//import io.swagger.v3.oas.annotations.Operation;
//import io.swagger.v3.oas.annotations.Parameter;
//import io.swagger.v3.oas.annotations.tags.Tag;
//import jakarta.validation.Valid;
//import lombok.RequiredArgsConstructor;
//import org.springframework.http.MediaType;
//import org.springframework.security.core.annotation.AuthenticationPrincipal;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping(
//        value = ConstantsValue.API_VERSION + "/chat",
//        produces = MediaType.APPLICATION_JSON_VALUE
//)
//@RequiredArgsConstructor
//@Tag(
//        name = "Chat Message",
//        description = "APIs for sending and retrieving chat messages."
//)
//public class ChatMessageController {
//
//    private final ChatService chatService;
//
//    @Operation(
//            summary = "Send a message in a chat room",
//            description = "Send a new message to a specific chat room. User must be a participant of that room."
//    )
//    @PostMapping(
//            value = "/messages",
//            consumes = MediaType.APPLICATION_JSON_VALUE
//    )
//    public ApiResponse<ChatMessageResponse> sendMessage(
//            @Valid @RequestBody SendMessageRequest request,
//            @Parameter(hidden = true)
//            @AuthenticationPrincipal AccountPrincipal principal
//    ) {
//        return chatService.sendMessage(request, principal);
//    }
//
//    @Operation(
//            summary = "Get messages in a room (paginated)",
//            description = "Retrieve messages of a chat room, ordered by newest first."
//    )
//    @GetMapping("/rooms/{roomId}/messages")
//    public ApiResponse<PaginationResponse<ChatMessageResponse>> getMessagesByRoom(
//            @PathVariable Integer roomId,
//            @RequestParam(defaultValue = "0") int page,
//            @RequestParam(defaultValue = "10") int size,
//            @Parameter(hidden = true)
//            @AuthenticationPrincipal AccountPrincipal principal
//    ) {
//        return chatService.getMessagesByRoom(roomId, page, size, principal);
//    }
//}