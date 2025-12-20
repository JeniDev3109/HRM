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
//    private String sslcBoard;
    private String sslcYearOfPassing;
//    private String sslcPercentage;
//    private String sslcLocation;
//    private String sslcState;

    private String hscSchoolName;
//    private String hscBoard;
    private String hscYearOfPassing;
//    private String hscPercentage;
//    private String hscLocation;
//    private String hscState;

    private String ugDegree;
    private String ugStream;
//    private String ugCollegeName;
//    private String ugUniversity;
    private String ugYearOfPassing;
    private String ugCgpa;

    private String pgDegree;
    private String pgStream;
//    private String pgCollegeName;
//    private String pgUniversity;
    private String pgYearOfPassing;
    private String pgCgpa;

    public void setUser(User user)
    {
    }
}

