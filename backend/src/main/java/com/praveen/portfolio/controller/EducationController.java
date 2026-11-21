package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.EducationDto;
import com.praveen.portfolio.model.Education;
import com.praveen.portfolio.service.EducationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class EducationController {

    @Autowired
    private EducationService educationService;

    @GetMapping("/education")
    public ResponseEntity<ApiResponse<List<Education>>> getAllEducation() {
        return ResponseEntity.ok(ApiResponse.success(educationService.getAllEducation()));
    }

    @PostMapping("/admin/education")
    public ResponseEntity<ApiResponse<Education>> createEducation(@Valid @RequestBody EducationDto dto) {
        Education created = educationService.createEducation(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Education entry added successfully", created));
    }

    @PutMapping("/admin/education/{id}")
    public ResponseEntity<ApiResponse<Education>> updateEducation(
            @PathVariable String id,
            @Valid @RequestBody EducationDto dto) {
        Education updated = educationService.updateEducation(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Education entry updated successfully", updated));
    }

    @DeleteMapping("/admin/education/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEducation(@PathVariable String id) {
        educationService.deleteEducation(id);
        return ResponseEntity.ok(ApiResponse.success("Education entry deleted successfully", null));
    }
}
