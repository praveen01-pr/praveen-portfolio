package com.praveen.portfolio.controller;

import com.praveen.portfolio.dto.ApiResponse;
import com.praveen.portfolio.dto.SkillDto;
import com.praveen.portfolio.model.Skill;
import com.praveen.portfolio.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SkillController {

    @Autowired
    private SkillService skillService;

    @GetMapping("/skills")
    public ResponseEntity<ApiResponse<List<Skill>>> getAllSkills(
            @RequestParam(required = false) String category) {
        List<Skill> skills = (category != null && !category.isEmpty())
                ? skillService.getSkillsByCategory(category)
                : skillService.getAllSkills();
        return ResponseEntity.ok(ApiResponse.success(skills));
    }

    @PostMapping("/admin/skills")
    public ResponseEntity<ApiResponse<Skill>> createSkill(@Valid @RequestBody SkillDto dto) {
        Skill created = skillService.createSkill(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Skill created successfully", created));
    }

    @PutMapping("/admin/skills/{id}")
    public ResponseEntity<ApiResponse<Skill>> updateSkill(
            @PathVariable String id,
            @Valid @RequestBody SkillDto dto) {
        Skill updated = skillService.updateSkill(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Skill updated successfully", updated));
    }

    @DeleteMapping("/admin/skills/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteSkill(@PathVariable String id) {
        skillService.deleteSkill(id);
        return ResponseEntity.ok(ApiResponse.success("Skill deleted successfully", null));
    }
}
