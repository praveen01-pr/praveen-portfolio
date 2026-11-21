package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.SkillDto;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Skill;
import com.praveen.portfolio.repository.SkillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillService {

    @Autowired
    private SkillRepository skillRepository;

    public List<Skill> getAllSkills() {
        return skillRepository.findAllByOrderByDisplayOrderAsc();
    }

    public List<Skill> getSkillsByCategory(String category) {
        return skillRepository.findByCategoryOrderByDisplayOrderAsc(category);
    }

    public Skill createSkill(SkillDto dto) {
        Skill skill = new Skill();
        skill.setName(dto.getName());
        skill.setCategory(dto.getCategory());
        skill.setIcon(dto.getIcon());
        skill.setDisplayOrder(dto.getDisplayOrder());
        return skillRepository.save(skill);
    }

    public Skill updateSkill(String id, SkillDto dto) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));

        skill.setName(dto.getName());
        skill.setCategory(dto.getCategory());
        skill.setIcon(dto.getIcon());
        skill.setDisplayOrder(dto.getDisplayOrder());
        return skillRepository.save(skill);
    }

    public void deleteSkill(String id) {
        if (!skillRepository.existsById(id)) {
            throw new ResourceNotFoundException("Skill not found with id: " + id);
        }
        skillRepository.deleteById(id);
    }
}
