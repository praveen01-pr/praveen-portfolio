package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.ProfileDto;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Profile;
import com.praveen.portfolio.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    public Profile getProfile() {
        List<Profile> profiles = profileRepository.findAll();
        if (profiles.isEmpty()) {
            throw new ResourceNotFoundException("Profile not found");
        }
        return profiles.get(0);
    }

    public Profile updateProfile(ProfileDto dto) {
        List<Profile> profiles = profileRepository.findAll();
        Profile profile = profiles.isEmpty() ? new Profile() : profiles.get(0);

        profile.setName(dto.getName());
        profile.setTitle(dto.getTitle());
        profile.setBio(dto.getBio());
        profile.setLocation(dto.getLocation());
        profile.setEmail(dto.getEmail());
        profile.setProfileImage(dto.getProfileImage());
        profile.setResumeUrl(dto.getResumeUrl());
        profile.setGithubUrl(dto.getGithubUrl());
        profile.setLinkedinUrl(dto.getLinkedinUrl());

        return profileRepository.save(profile);
    }
}
