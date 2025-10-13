package com.example.HRM.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "registration_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegistrationRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String password;
    private String empId;
    private String name;
    private String role;
    private String officialMailId;
    private String status; // PENDING, APPROVED, REJECTED

//    @Lob
//    @Column(length = 900000)
//    private byte[] profileImage;

    @Lob
    private String fullRequestJson; // store DTO JSON
}
