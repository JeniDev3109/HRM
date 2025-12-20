package com.example.HRM.DTO;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

@Data
@Getter
@Setter
public class FullRegisterRequest {
    private String username;
    private String password;
    private String empId;
    private String name;

    // Personal details
    private String firstName;
    private String lastName;
    private String dob;
    private String officialMailId;
    private String designation;
    private String role;
    private String mobileNumber;
    private String location;
    private String presentAddress;
    private String permanentAddress;
    private String reportingManager;
    private String gender;
    private String salutation;
    private int age;
    private String bloodGroup;
    private String maritalStatus;
//    private String emergencyContactPerson;
    private String emergencyContactNumber;
    private String fatherName;
    private String motherName;
    private String uanNumber;
    private String aadharNumber;
    private String panNumber;
    private String personalMailId;

    // Qualification details

    //SSLC

    private String sslcSchoolName;
//    private String sslcBoard;
    private String sslcYearOfPassing;
//    private String sslcPercentage;
//    private String sslcLocation;
//    private String sslcState;


    //HSLC

    private String hscSchoolName;
//    private String hscBoard;
    private String hscYearOfPassing;
//    private String hscPercentage;
//    private String hscLocation;
//    private String hscState;

    //UG Degree

    private String ugDegree;
    private String ugStream;
//    private String ugCollegeName;
//    private String ugUniversity;
    private String ugYearOfPassing;
    private String ugCgpa;

    //PG Degree

    private String pgDegree;
    private String pgStream;
//    private String pgCollegeName;
//    private String pgUniversity;
    private String pgYearOfPassing;
    private String pgCgpa;

    // Experience details
    private String overallExperience;
    private String previousCompanyName;
    private String previousOrgEmploymentDuration;
    private String previousOrgJoiningDate;
    private String previousOrgRelievingDate;
    private String previousOrgDesignation;

    // Employee Profile Image
    @JsonIgnore
    private MultipartFile profileImage;

}
