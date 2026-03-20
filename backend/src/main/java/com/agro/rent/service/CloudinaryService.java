package com.agro.rent.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CloudinaryService {

    private final Cloudinary cloudinary;

    public String uploadFile(MultipartFile file, String folder) throws IOException {
        String resourceType = "auto"; // Automatically detect image or video
        
        Map<?, ?> uploadResult = cloudinary.uploader().upload(file.getBytes(),
                ObjectUtils.asMap(
                        "folder", "agroconnect/" + folder,
                        "resource_type", resourceType
                ));
        
        return (String) uploadResult.get("secure_url");
    }

    public void deleteFile(String url) {
        if (url == null || !url.contains("cloudinary.com") || !url.contains("agroconnect/")) {
            return;
        }

        try {
            // Extract public_id (e.g., agroconnect/machines/images/uuid)
            String publicIdWithExt = url.substring(url.lastIndexOf("agroconnect/"));
            String publicId = publicIdWithExt.substring(0, publicIdWithExt.lastIndexOf("."));
            
            String resourceType = url.contains("/video/") ? "video" : "image";
            
            cloudinary.uploader().destroy(publicId, ObjectUtils.asMap("resource_type", resourceType));
        } catch (IOException e) {
            // Log error but don't fail the transaction (or handles as needed)
            System.err.println("Failed to delete file from Cloudinary: " + url);
        }
    }
}
