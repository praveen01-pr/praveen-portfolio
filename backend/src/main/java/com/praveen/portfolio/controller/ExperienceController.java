package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.ExperienceDto;
import com.praveen.portfolio.model.Experience;
import com.praveen.portfolio.service.ExperienceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ExperienceController {

    @Autowired
    private ExperienceService experienceService;

    @GetMapping("/experience")
    public ResponseEntity<ApiResponse<List<Experience>>> getAllExperience() {
        return ResponseEntity.ok(ApiResponse.success(experienceService.getAllExperience()));
    }

    @PostMapping("/admin/experience")
    public ResponseEntity<ApiResponse<Experience>> createExperience(@Valid @RequestBody ExperienceDto dto) {
        Experience created = experienceService.createExperience(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Experience added successfully", created));
    }

    @PutMapping("/admin/experience/{id}")
    public ResponseEntity<ApiResponse<Experience>> updateExperience(
            @PathVariable String id,
            @Valid @RequestBody ExperienceDto dto) {
        Experience updated = experienceService.updateExperience(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Experience updated successfully", updated));
    }

    @DeleteMapping("/admin/experience/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExperience(@PathVariable String id) {
        experienceService.deleteExperience(id);
        return ResponseEntity.ok(ApiResponse.success("Experience deleted successfully", null));
    }
}
