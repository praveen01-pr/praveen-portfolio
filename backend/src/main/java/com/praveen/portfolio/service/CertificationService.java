package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.CertificationDto;
import com.praveen.portfolio.exception.ResourceNotFoundException;
import com.praveen.portfolio.model.Certification;
import com.praveen.portfolio.repository.CertificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CertificationService {

    @Autowired
    private CertificationRepository certificationRepository;

    public List<Certification> getAllCertifications() {
        return certificationRepository.findAll();
    }

    public Certification createCertification(CertificationDto dto) {
        Certification cert = new Certification();
        cert.setName(dto.getName());
        cert.setIssuer(dto.getIssuer());
        cert.setIssueDate(dto.getIssueDate());
        cert.setCredentialUrl(dto.getCredentialUrl());
        return certificationRepository.save(cert);
    }

    public Certification updateCertification(String id, CertificationDto dto) {
        Certification cert = certificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found with id: " + id));

        cert.setName(dto.getName());
        cert.setIssuer(dto.getIssuer());
        cert.setIssueDate(dto.getIssueDate());
        cert.setCredentialUrl(dto.getCredentialUrl());
        return certificationRepository.save(cert);
    }

    public void deleteCertification(String id) {
        if (!certificationRepository.existsById(id)) {
            throw new ResourceNotFoundException("Certification not found with id: " + id);
        }
        certificationRepository.deleteById(id);
    }
}
