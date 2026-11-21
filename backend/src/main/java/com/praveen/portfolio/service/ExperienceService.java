package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.ExperienceDto;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Experience;
import com.praveen.portfolio.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public List<Experience> getAllExperience() {
        return experienceRepository.findAll();
    }

    public Experience createExperience(ExperienceDto dto) {
        Experience experience = new Experience();
        experience.setCompany(dto.getCompany());
        experience.setPosition(dto.getPosition());
        experience.setDescription(dto.getDescription());
        experience.setStartDate(dto.getStartDate());
        experience.setEndDate(dto.getEndDate());
        experience.setTechnologies(dto.getTechnologies());
        return experienceRepository.save(experience);
    }

    public Experience updateExperience(String id, ExperienceDto dto) {
        Experience experience = experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));

        experience.setCompany(dto.getCompany());
        experience.setPosition(dto.getPosition());
        experience.setDescription(dto.getDescription());
        experience.setStartDate(dto.getStartDate());
        experience.setEndDate(dto.getEndDate());
        experience.setTechnologies(dto.getTechnologies());
        return experienceRepository.save(experience);
    }

    public void deleteExperience(String id) {
        if (!experienceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Experience not found with id: " + id);
        }
        experienceRepository.deleteById(id);
    }
}
