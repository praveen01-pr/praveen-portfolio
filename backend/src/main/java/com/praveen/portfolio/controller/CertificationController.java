package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.CertificationDto;
import com.praveen.portfolio.model.Certification;
import com.praveen.portfolio.service.CertificationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CertificationController {

    @Autowired
    private CertificationService certificationService;

    @GetMapping("/certifications")
    public ResponseEntity<ApiResponse<List<Certification>>> getAllCertifications() {
        return ResponseEntity.ok(ApiResponse.success(certificationService.getAllCertifications()));
    }

    @PostMapping("/admin/certifications")
    public ResponseEntity<ApiResponse<Certification>> createCertification(@Valid @RequestBody CertificationDto dto) {
        Certification created = certificationService.createCertification(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Certification added successfully", created));
    }

    @PutMapping("/admin/certifications/{id}")
    public ResponseEntity<ApiResponse<Certification>> updateCertification(
            @PathVariable String id,
            @Valid @RequestBody CertificationDto dto) {
        Certification updated = certificationService.updateCertification(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Certification updated successfully", updated));
    }

    @DeleteMapping("/admin/certifications/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCertification(@PathVariable String id) {
        certificationService.deleteCertification(id);
        return ResponseEntity.ok(ApiResponse.success("Certification deleted successfully", null));
    }
}
