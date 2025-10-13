package com.example.HRM.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "employee_profile_image")
public class EmployeeProfileImage {

    @Id
    private String empId;
    private String name;
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] profileImage;
//    @Lob
//    @Column(length = 900000)
//    private byte[] profileImage;
}