package com.praveen.portfolio.dto;

import com.praveen.portfolio.model.ContactMessage;
import com.praveen.portfolio.model.Project;
import java.util.List;

public class DashboardStatsDto {
    private long totalProjects;
    private long totalSkills;
    private long totalMessages;
    private long unreadMessages;
    private long totalExperience;
    private List<ContactMessage> recentMessages;
    private List<Project> recentlyUpdatedProjects;

    public DashboardStatsDto() {}

    public long getTotalProjects() { return totalProjects; }
    public void setTotalProjects(long totalProjects) { this.totalProjects = totalProjects; }

    public long getTotalSkills() { return totalSkills; }
    public void setTotalSkills(long totalSkills) { this.totalSkills = totalSkills; }

    public long getTotalMessages() { return totalMessages; }
    public void setTotalMessages(long totalMessages) { this.totalMessages = totalMessages; }

    public long getUnreadMessages() { return unreadMessages; }
    public void setUnreadMessages(long unreadMessages) { this.unreadMessages = unreadMessages; }

    public long getTotalExperience() { return totalExperience; }
    public void setTotalExperience(long totalExperience) { this.totalExperience = totalExperience; }

    public List<ContactMessage> getRecentMessages() { return recentMessages; }
    public void setRecentMessages(List<ContactMessage> recentMessages) { this.recentMessages = recentMessages; }

    public List<Project> getRecentlyUpdatedProjects() { return recentlyUpdatedProjects; }
    public void setRecentlyUpdatedProjects(List<Project> recentlyUpdatedProjects) { this.recentlyUpdatedProjects = recentlyUpdatedProjects; }
}
