package com.example.HRM.ServiceImpl;

import com.example.HRM.Entity.EmployeeProfileImage;
import com.example.HRM.Repository.EmployeeProfileImageRepository;
import com.example.HRM.Service.EmployeeProfileImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
public class EmployeeProfileImageServiceImpl implements EmployeeProfileImageService {

    @Autowired
    private EmployeeProfileImageRepository repository;

    @Override
    public String uploadProfileImage(String empId, String name, MultipartFile file) {
        try {
            EmployeeProfileImage profile = new EmployeeProfileImage();
            profile.setEmpId(empId);
            profile.setName(name);
            profile.setProfileImage(file.getBytes());

            repository.save(profile);
            return "Profile image uploaded successfully.";
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload image", e);
        }
    }

    @Override
    public EmployeeProfileImage getProfileImageByEmpId(String empId) {
        return repository.findById(empId)
                .orElseThrow(() -> new RuntimeException("Profile not found for Emp ID: " + empId));
    }

    @Override
    public void updateProfileImage(String empId, MultipartFile file, String name) throws IOException {
        EmployeeProfileImage profile = repository.findById(empId)
                .orElseThrow(() -> new RuntimeException("Profile not found for Emp ID: " + empId));

        profile.setName(name);
        profile.setProfileImage(file.getBytes()); // ✅ updating image bytes
        repository.save(profile);
    }
}