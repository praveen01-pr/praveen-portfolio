package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.EducationDto;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Education;
import com.praveen.portfolio.repository.EducationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EducationService {

    @Autowired
    private EducationRepository educationRepository;

    public List<Education> getAllEducation() {
        return educationRepository.findAll();
    }

    public Education createEducation(EducationDto dto) {
        Education education = new Education();
        education.setInstitution(dto.getInstitution());
        education.setDegree(dto.getDegree());
        education.setSpecialization(dto.getSpecialization());
        education.setStartYear(dto.getStartYear());
        education.setEndYear(dto.getEndYear());
        education.setDescription(dto.getDescription());
        return educationRepository.save(education);
    }

    public Education updateEducation(String id, EducationDto dto) {
        Education education = educationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Education not found with id: " + id));

        education.setInstitution(dto.getInstitution());
        education.setDegree(dto.getDegree());
        education.setSpecialization(dto.getSpecialization());
        education.setStartYear(dto.getStartYear());
        education.setEndYear(dto.getEndYear());
        education.setDescription(dto.getDescription());
        return educationRepository.save(education);
    }

    public void deleteEducation(String id) {
        if (!educationRepository.existsById(id)) {
            throw new ResourceNotFoundException("Education not found with id: " + id);
        }
        educationRepository.deleteById(id);
    }
}
