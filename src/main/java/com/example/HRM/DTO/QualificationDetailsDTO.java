package com.example.HRM.DTO;

import lombok.*;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class QualificationDetailsDTO
{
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
}
