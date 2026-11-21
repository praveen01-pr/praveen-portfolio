package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.ContactRequest;
import com.praveen.portfolio.exception.BadRequestException;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.ContactMessage;
import com.praveen.portfolio.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class ContactService {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    // Basic in-memory rate limiting: IP or email cooldown (max 1 message per 30 seconds)
    private final ConcurrentHashMap<String, Long> submissionTimestamps = new ConcurrentHashMap<>();

    public ContactMessage processContactMessage(ContactRequest request, String clientIp) {
        // Honeypot spam protection: if botField is populated, reject quietly
        if (request.getBotField() != null && !request.getBotField().trim().isEmpty()) {
            throw new BadRequestException("Spam submission detected");
        }

        // Basic rate limit check
        String key = clientIp != null ? clientIp : request.getEmail();
        long now = System.currentTimeMillis();
        Long lastTime = submissionTimestamps.get(key);
        if (lastTime != null && (now - lastTime) < 30000) { // 30 seconds cooldown
            throw new BadRequestException("Please wait a few moments before sending another message.");
        }
        submissionTimestamps.put(key, now);

        ContactMessage message = new ContactMessage();
        message.setName(request.getName().trim());
        message.setEmail(request.getEmail().trim().toLowerCase());
        message.setSubject(request.getSubject().trim());
        message.setMessage(request.getMessage().trim());
        message.setCreatedAt(Instant.now());
        message.setStatus("UNREAD");

        return contactMessageRepository.save(message);
    }

    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }

    public ContactMessage getMessageById(String id) {
        return contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found with id: " + id));
    }

    public ContactMessage markMessageAsRead(String id) {
        ContactMessage message = getMessageById(id);
        message.setStatus("READ");
        return contactMessageRepository.save(message);
    }

    public void deleteMessage(String id) {
        if (!contactMessageRepository.existsById(id)) {
            throw new ResourceNotFoundException("Message not found with id: " + id);
        }
        contactMessageRepository.deleteById(id);
    }
}
