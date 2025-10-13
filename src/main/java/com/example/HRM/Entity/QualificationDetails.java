package com.example.HRM.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "EmployeeQualification")
@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class QualificationDetails {
    @Id
    private String empId;
    private String sslcSchoolName;
    private String sslcYearOfPassing;
    private String hscSchoolName;
    private String hscYearOfPassing;
    private String ugDegree;
    private String ugStream;
    private String ugYearOfPassing;
    private String ugCgpa;
    private String pgDegree;
    private String pgStream;
    private String pgYearOfPassing;
    private String pgCgpa;

    public void setUser(User user) {
    }
}

