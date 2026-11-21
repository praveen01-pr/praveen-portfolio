package com.praveen.portfolio.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.praveen.portfolio.exception.BadRequestException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;
import java.util.Map;
import java.util.UUID;

@Service
public class CloudinaryService {

    private static final Logger logger = LoggerFactory.getLogger(CloudinaryService.class);

    @Autowired(required = false)
    private Cloudinary cloudinary;

    @SuppressWarnings("unchecked")
    public String uploadFile(MultipartFile file, String folder) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Uploaded file cannot be empty");
        }

        try {
            if (cloudinary != null) {
                Map<String, Object> uploadParams = ObjectUtils.asMap(
                        "folder", "portfolio/" + (folder != null ? folder : "uploads"),
                        "resource_type", "auto"
                );
                Map<String, Object> uploadResult = cloudinary.uploader().upload(file.getBytes(), uploadParams);
                return (String) uploadResult.get("secure_url");
            } else {
                // Portable fallback: If Cloudinary keys are not provided in local dev, encode as data URL or safe mock asset URL
                logger.info("Cloudinary is not configured. Creating base64 data URI fallback for local dev.");
                String contentType = file.getContentType() != null ? file.getContentType() : "application/octet-stream";
                String base64 = Base64.getEncoder().encodeToString(file.getBytes());
                return "data:" + contentType + ";base64," + base64;
            }
        } catch (IOException e) {
            logger.error("Failed to upload file", e);
            throw new BadRequestException("Failed to upload file: " + e.getMessage());
        }
    }
}
