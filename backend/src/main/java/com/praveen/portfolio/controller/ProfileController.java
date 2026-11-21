package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.ProfileDto;
import com.praveen.portfolio.model.Profile;
import com.praveen.portfolio.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<Profile>> getProfile() {
        return ResponseEntity.ok(ApiResponse.success(profileService.getProfile()));
    }

    @PutMapping("/admin/profile")
    public ResponseEntity<ApiResponse<Profile>> updateProfile(@Valid @RequestBody ProfileDto dto) {
        Profile updated = profileService.updateProfile(dto);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }
}
