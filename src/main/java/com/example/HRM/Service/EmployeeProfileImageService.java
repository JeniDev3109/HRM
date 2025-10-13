package com.example.HRM.Service;

import com.example.HRM.Entity.EmployeeProfileImage;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface EmployeeProfileImageService {

    String uploadProfileImage(String empId, String name, MultipartFile file);

    EmployeeProfileImage getProfileImageByEmpId(String empId);

    void updateProfileImage(String empId, MultipartFile file, String name) throws IOException;

}