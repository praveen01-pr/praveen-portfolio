package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.model.ContactMessage;
import com.praveen.portfolio.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/messages")
public class AdminMessageController {

    @Autowired
    private ContactService contactService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ContactMessage>>> getAllMessages() {
        return ResponseEntity.ok(ApiResponse.success(contactService.getAllMessages()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ContactMessage>> getMessageById(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.success(contactService.getMessageById(id)));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<ApiResponse<ContactMessage>> markAsRead(@PathVariable String id) {
        ContactMessage updated = contactService.markMessageAsRead(id);
        return ResponseEntity.ok(ApiResponse.success("Message marked as read", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMessage(@PathVariable String id) {
        contactService.deleteMessage(id);
        return ResponseEntity.ok(ApiResponse.success("Message deleted successfully", null));
    }
}
