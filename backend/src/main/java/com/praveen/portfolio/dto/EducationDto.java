package com.praveen.portfolio.dto;

import jakarta.validation.constraints.NotBlank;

public class EducationDto {
    private String id;

    @NotBlank(message = "Institution name is required")
    private String institution;

    @NotBlank(message = "Degree is required")
    private String degree;

    private String specialization;

    @NotBlank(message = "Start year is required")
    private String startYear;

    private String endYear;
    private String description;

    public EducationDto() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getInstitution() { return institution; }
    public void setInstitution(String institution) { this.institution = institution; }

    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }

    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }

    public String getStartYear() { return startYear; }
    public void setStartYear(String startYear) { this.startYear = startYear; }

    public String getEndYear() { return endYear; }
    public void setEndYear(String endYear) { this.endYear = endYear; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
