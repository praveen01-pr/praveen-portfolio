package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.ProjectDto;
import com.praveen.portfolio.exception.BadRequestException;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Project;
import com.praveen.portfolio.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Locale;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Project> getFeaturedProjects() {
        return projectRepository.findByFeaturedTrueOrderByCreatedAtDesc();
    }

    public Project getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with slug: " + slug));
    }

    public Project createProject(ProjectDto dto) {
        String slug = dto.getSlug();
        if (slug == null || slug.trim().isEmpty()) {
            slug = generateSlug(dto.getTitle());
        } else {
            slug = slug.trim().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9-]", "-");
        }

        if (projectRepository.findBySlug(slug).isPresent()) {
            slug = slug + "-" + System.currentTimeMillis() % 10000;
        }

        Project project = new Project();
        project.setTitle(dto.getTitle());
        project.setSlug(slug);
        project.setDescription(dto.getDescription());
        project.setDetailedDescription(dto.getDetailedDescription());
        project.setTechnologies(dto.getTechnologies());
        project.setImageUrl(dto.getImageUrl());
        project.setGithubUrl(dto.getGithubUrl());
        project.setLiveDemoUrl(dto.getLiveDemoUrl());
        project.setFeatured(dto.isFeatured());
        project.setCreatedAt(Instant.now());
        project.setUpdatedAt(Instant.now());

        return projectRepository.save(project);
    }

    public Project updateProject(String id, ProjectDto dto) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        project.setTitle(dto.getTitle());
        if (dto.getSlug() != null && !dto.getSlug().trim().isEmpty()) {
            String newSlug = dto.getSlug().trim().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9-]", "-");
            if (!newSlug.equals(project.getSlug()) && projectRepository.findBySlug(newSlug).isPresent()) {
                throw new BadRequestException("Project slug already exists: " + newSlug);
            }
            project.setSlug(newSlug);
        }
        project.setDescription(dto.getDescription());
        project.setDetailedDescription(dto.getDetailedDescription());
        project.setTechnologies(dto.getTechnologies());
        project.setImageUrl(dto.getImageUrl());
        project.setGithubUrl(dto.getGithubUrl());
        project.setLiveDemoUrl(dto.getLiveDemoUrl());
        project.setFeatured(dto.isFeatured());
        project.setUpdatedAt(Instant.now());

        return projectRepository.save(project);
    }

    public void deleteProject(String id) {
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project not found with id: " + id);
        }
        projectRepository.deleteById(id);
    }

    private String generateSlug(String title) {
        if (title == null) return "project-" + System.currentTimeMillis();
        return title.trim().toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-");
    }
}
