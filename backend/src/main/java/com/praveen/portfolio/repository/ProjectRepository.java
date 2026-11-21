package com.praveen.portfolio.repository;

import com.praveen.portfolio.model.Project;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends MongoRepository<Project, String> {
    Optional<Project> findBySlug(String slug);
    List<Project> findByFeaturedTrueOrderByCreatedAtDesc();
    List<Project> findAllByOrderByCreatedAtDesc();
}
