package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.DashboardStatsDto;
import com.praveen.portfolio.model.ContactMessage;
import com.praveen.portfolio.model.Project;
import com.praveen.portfolio.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminDashboardController {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Autowired
    private ExperienceRepository experienceRepository;

    @GetMapping("/dashboard/stats")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getDashboardStats() {
        DashboardStatsDto stats = new DashboardStatsDto();
        stats.setTotalProjects(projectRepository.count());
        stats.setTotalSkills(skillRepository.count());
        stats.setTotalMessages(contactMessageRepository.count());
        stats.setUnreadMessages(contactMessageRepository.countByStatus("UNREAD"));
        stats.setTotalExperience(experienceRepository.count());

        List<ContactMessage> allMessages = contactMessageRepository.findAllByOrderByCreatedAtDesc();
        stats.setRecentMessages(allMessages.size() > 5 ? allMessages.subList(0, 5) : allMessages);

        List<Project> allProjects = projectRepository.findAllByOrderByCreatedAtDesc();
        stats.setRecentlyUpdatedProjects(allProjects.size() > 5 ? allProjects.subList(0, 5) : allProjects);

        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
