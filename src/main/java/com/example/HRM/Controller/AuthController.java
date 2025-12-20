package com.example.HRM.Controller;


import com.example.HRM.DTO.FullRegisterRequest;
import com.example.HRM.DTO.LoginRequest;
import com.example.HRM.DTO.LoginResponse;
import com.example.HRM.DTO.RegisterRequest;
import com.example.HRM.ServiceImpl.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            String response = authService.register(request);
            return ResponseEntity.ok(Map.of(
                    "message", response,
                    "status", "Success"
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "message", e.getMessage(),
                    "status", "Failed"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "message", "Server Error: " + e.getMessage(),
                    "status", "Error"
            ));
        }
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            LoginResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Server Error: " + e.getMessage());
        }
    }


    //Register new user by all details

    @PostMapping("/complete-register")
    public ResponseEntity<?> registerNewUser(
            @RequestParam(value = "username", required = false) String username,
            @RequestParam(value = "password", required = false) String password,
            @RequestParam(value = "empId", required = false) String empId,
            @RequestParam("firstName") String firstName,
            @RequestParam("lastName") String lastName,
            @RequestParam("dob") String dob,
            @RequestParam(value = "officialMailId", required = false) String officialMailId,
            @RequestParam(value = "designation", required = false) String designation,
            @RequestParam(value = "role", required = false) String role,
            @RequestParam("mobileNumber") String mobileNumber,
            @RequestParam("location") String location,
            @RequestParam("presentAddress") String presentAddress,
            @RequestParam("permanentAddress") String permanentAddress,
            @RequestParam(value = "reportingManager", required = false) String reportingManager,
            @RequestParam("gender") String gender,
            @RequestParam("salutation") String salutation,
            @RequestParam(value = "age") Integer age,
//            @RequestParam(value = "dob", required = false)
//            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dob,
            @RequestParam("bloodGroup") String bloodGroup,
            @RequestParam("maritalStatus") String maritalStatus,
//            @RequestParam("emergencyContactPerson") String emergencyContactPerson,
            @RequestParam("emergencyContactNumber") String emergencyContactNumber,
            @RequestParam("fatherName") String fatherName,
            @RequestParam("motherName") String motherName,
            @RequestParam("uanNumber") String uanNumber,
            @RequestParam("aadharNumber") String aadharNumber,
            @RequestParam("panNumber") String panNumber,
            @RequestParam("personalMailId") String personalMailId,

            @RequestParam("sslcSchoolName") String sslcSchoolName,

            // SSLC
//            @RequestParam("sslcSchoolName") String sslcSchoolName,
//            @RequestParam("sslcBoard") String sslcBoard,
//            @RequestParam("sslcYearOfPassing") String sslcYearOfPassing,
//            @RequestParam("sslcPercentage") String sslcPercentage,
//            @RequestParam("sslcLocation") String sslcLocation,
//            @RequestParam("sslcState") String sslcState,

            @RequestParam("sslcYearOfPassing") String sslcYearOfPassing,


            // HSC
//            @RequestParam("hscSchoolName") String hscSchoolName,
//            @RequestParam("hscBoard") String hscBoard,
//            @RequestParam("hscYearOfPassing") String hscYearOfPassing,
//            @RequestParam("hscPercentage") String hscPercentage,
//            @RequestParam("hscLocation") String hscLocation,
//            @RequestParam("hscState") String hscState,


            @RequestParam("hscSchoolName") String hscSchoolName,

            @RequestParam("hscYearOfPassing") String hscYearOfPassing,


            // UG
//            @RequestParam("ugDegree") String ugDegree,
//            @RequestParam("ugStream") String ugStream,
//            @RequestParam("ugCollegeName") String ugCollegeName,
//            @RequestParam("ugUniversity") String ugUniversity,
//            @RequestParam("ugYearOfPassing") String ugYearOfPassing,
//            @RequestParam("ugCgpa") String ugCgpa,


            @RequestParam("ugDegree") String ugDegree,
            @RequestParam("ugStream") String ugStream,

            @RequestParam("ugYearOfPassing") String ugYearOfPassing,
            @RequestParam("ugCgpa") String ugCgpa,


            // PG
//            @RequestParam("pgDegree") String pgDegree,
//            @RequestParam("pgStream") String pgStream,
//            @RequestParam("pgCollegeName") String pgCollegeName,
//            @RequestParam("pgUniversity") String pgUniversity,
//            @RequestParam("pgYearOfPassing") String pgYearOfPassing,
//            @RequestParam("pgCgpa") String pgCgpa,


            @RequestParam("pgDegree") String pgDegree,
            @RequestParam("pgStream") String pgStream,

            @RequestParam("pgYearOfPassing") String pgYearOfPassing,
            @RequestParam("pgCgpa") String pgCgpa,

            @RequestParam("overallExperience") String overallExperience,
            @RequestParam("previousCompanyName") String previousCompanyName,
            @RequestParam("previousOrgEmploymentDuration") String previousOrgEmploymentDuration,
            @RequestParam("previousOrgJoiningDate") String previousOrgJoiningDate,
            @RequestParam("previousOrgRelievingDate") String previousOrgRelievingDate,
            @RequestParam("previousOrgDesignation") String previousOrgDesignation,
            @ModelAttribute
            @RequestParam(value = "profileImage", required = false) MultipartFile profileImage
    ) {
        try {
            FullRegisterRequest request = new FullRegisterRequest();
            request.setUsername(username);
            request.setPassword(password);
            request.setEmpId(empId);
            request.setFirstName(firstName);
            request.setLastName(lastName);
            request.setDob(dob);
            request.setOfficialMailId(officialMailId);
            request.setDesignation(designation);
            request.setRole(role);
            request.setMobileNumber(mobileNumber);
            request.setLocation(location);
            request.setPresentAddress(presentAddress);
            request.setPermanentAddress(permanentAddress);
            request.setReportingManager(reportingManager);
            request.setGender(gender);
            request.setSalutation(salutation);
            request.setAge(age);
            request.setBloodGroup(bloodGroup);
            request.setMaritalStatus(maritalStatus);
//            request.setEmergencyContactPerson(emergencyContactPerson);
            request.setEmergencyContactNumber(emergencyContactNumber);
            request.setFatherName(fatherName);
            request.setMotherName(motherName);
            request.setUanNumber(uanNumber);
            request.setAadharNumber(aadharNumber);
            request.setPanNumber(panNumber);
            request.setPersonalMailId(personalMailId);

            request.setSslcSchoolName(sslcSchoolName);
            request.setSslcYearOfPassing(sslcYearOfPassing);

            // SSLC
//            request.setSslcSchoolName(sslcSchoolName);
//            request.setSslcBoard(sslcBoard);
//            request.setSslcYearOfPassing(sslcYearOfPassing);
//            request.setSslcPercentage(sslcPercentage);
//            request.setSslcLocation(sslcLocation);
//            request.setSslcState(sslcState);


            request.setHscSchoolName(hscSchoolName);
            request.setHscYearOfPassing(hscYearOfPassing);

            // HSC
//            request.setHscSchoolName(hscSchoolName);
//            request.setHscBoard(hscBoard);
//            request.setHscYearOfPassing(hscYearOfPassing);
//            request.setHscPercentage(hscPercentage);
//            request.setHscLocation(hscLocation);
//            request.setHscState(hscState);

            request.setUgDegree(ugDegree);
            request.setUgStream(ugStream);
            request.setUgYearOfPassing(ugYearOfPassing);
            request.setUgCgpa(ugCgpa);

            // UG
//            request.setUgDegree(ugDegree);
//            request.setUgStream(ugStream);
//            request.setUgCollegeName(ugCollegeName);
//            request.setUgUniversity(ugUniversity);
//            request.setUgYearOfPassing(ugYearOfPassing);
//            request.setUgCgpa(ugCgpa);


            request.setPgDegree(pgDegree);
            request.setPgStream(pgStream);
            request.setPgYearOfPassing(pgYearOfPassing);
            request.setPgCgpa(pgCgpa);

            // PG
//            request.setPgDegree(pgDegree);
//            request.setPgStream(pgStream);
//            request.setPgCollegeName(pgCollegeName);
//            request.setPgUniversity(pgUniversity);
//            request.setPgYearOfPassing(pgYearOfPassing);
//            request.setPgCgpa(pgCgpa);


            request.setOverallExperience(overallExperience);
            request.setPreviousCompanyName(previousCompanyName);
            request.setPreviousOrgEmploymentDuration(previousOrgEmploymentDuration);
            request.setPreviousOrgJoiningDate(previousOrgJoiningDate);
            request.setPreviousOrgRelievingDate(previousOrgRelievingDate);
            request.setPreviousOrgDesignation(previousOrgDesignation);
            request.setProfileImage(profileImage);

            String response = authService.registerNewUser(request);
            return ResponseEntity.ok(Map.of(
                    "message", response,
                    "status", "Success"
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "message", "Server Error: " + e.getMessage(),
                    "status", "Error"
            ));
        }
    }

}