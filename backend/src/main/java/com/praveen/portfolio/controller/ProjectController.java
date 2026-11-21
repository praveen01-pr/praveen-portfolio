package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.ProjectDto;
import com.praveen.portfolio.model.Project;
import com.praveen.portfolio.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @GetMapping("/projects")
    public ResponseEntity<ApiResponse<List<Project>>> getAllProjects() {
        return ResponseEntity.ok(ApiResponse.success(projectService.getAllProjects()));
    }

    @GetMapping("/projects/featured")
    public ResponseEntity<ApiResponse<List<Project>>> getFeaturedProjects() {
        return ResponseEntity.ok(ApiResponse.success(projectService.getFeaturedProjects()));
    }

    @GetMapping("/projects/{slug}")
    public ResponseEntity<ApiResponse<Project>> getProjectBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(ApiResponse.success(projectService.getProjectBySlug(slug)));
    }

    @PostMapping("/admin/projects")
    public ResponseEntity<ApiResponse<Project>> createProject(@Valid @RequestBody ProjectDto dto) {
        Project created = projectService.createProject(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Project created successfully", created));
    }

    @PutMapping("/admin/projects/{id}")
    public ResponseEntity<ApiResponse<Project>> updateProject(
            @PathVariable String id,
            @Valid @RequestBody ProjectDto dto) {
        Project updated = projectService.updateProject(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Project updated successfully", updated));
    }

    @DeleteMapping("/admin/projects/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(@PathVariable String id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted successfully", null));
    }
}
