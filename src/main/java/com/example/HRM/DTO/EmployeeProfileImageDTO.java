package com.example.HRM.DTO;


import lombok.*;
import org.springframework.web.multipart.MultipartFile;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeProfileImageDTO {
    private String empId;
    private String name;
    private MultipartFile profileImage;
}