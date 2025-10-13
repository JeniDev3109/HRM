package com.example.HRM.Controller;


import com.example.HRM.Entity.EmployeeProfileImage;
import com.example.HRM.Service.EmployeeProfileImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/profile-image")
public class EmployeeProfileImageController {

    @Autowired
    private EmployeeProfileImageService service;

    @PostMapping("/upload")
    public ResponseEntity<String> uploadProfileImage(
            @RequestParam("empId") String empId,
            @RequestParam("name") String name,
            @RequestParam("profileImage") MultipartFile file) {

        String message = service.uploadProfileImage(empId, name, file);
        return ResponseEntity.ok(message);
    }

    @GetMapping("/get/{empId}")
    public ResponseEntity<byte[]> getProfileImage(@PathVariable String empId) {
        EmployeeProfileImage profile = service.getProfileImageByEmpId(empId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.IMAGE_JPEG); // or PNG based on your upload
        headers.setContentLength(profile.getProfileImage().length);

        return new ResponseEntity<>(profile.getProfileImage(), headers, HttpStatus.OK);
    }

    // ✅ Update profile image
    @PutMapping("/update/{empId}")
    public ResponseEntity<String> updateProfileImage(
            @PathVariable String empId,
            @RequestParam("profileImage") MultipartFile file,
            @RequestParam("name") String name) {

        try {
            service.updateProfileImage(empId, file, name);
            return ResponseEntity.ok("Profile image updated successfully for Emp ID: " + empId);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error updating profile image: " + e.getMessage());
        }
    }
}
