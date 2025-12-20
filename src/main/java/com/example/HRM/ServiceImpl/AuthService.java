package com.example.HRM.ServiceImpl;


import com.example.HRM.DTO.FullRegisterRequest;
import com.example.HRM.DTO.LoginRequest;
import com.example.HRM.DTO.LoginResponse;
import com.example.HRM.DTO.RegisterRequest;
import com.example.HRM.Entity.*;
import com.example.HRM.Repository.*;
import com.example.HRM.Util.JwtUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;
    private final PersonalDetailsRepository personalDetailsRepository;
    private final QualificationDetailsRepository qualificationDetailsRepository;
    private final ExperienceDetailsRepository experienceDetailsRepository;
    private final EmployeeProfileImageRepository employeeProfileImageRepository;
    private final EmployeeBasicRepository employeeBasicRepository;

    public AuthService(UserRepository userRepository,
                       JwtUtil jwtUtil,
                       BCryptPasswordEncoder passwordEncoder, PersonalDetailsRepository personalDetailsRepository, QualificationDetailsRepository qualificationDetailsRepository, ExperienceDetailsRepository experienceDetailsRepository, EmployeeProfileImageRepository employeeProfileImageRepository, EmployeeBasicRepository employeeBasicRepository) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
        this.personalDetailsRepository = personalDetailsRepository;
        this.qualificationDetailsRepository = qualificationDetailsRepository;
        this.experienceDetailsRepository = experienceDetailsRepository;
        this.employeeProfileImageRepository = employeeProfileImageRepository;
        this.employeeBasicRepository = employeeBasicRepository;
    }


    public LoginResponse login(LoginRequest request) {
        if (request.getUsername() == null || request.getUsername().isBlank()) {
            throw new IllegalArgumentException("Please provide a username");
        }

        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new IllegalArgumentException("Please provide a password");
        }

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Please provide correct credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Please provide correct credentials");
        }

        String accessToken = jwtUtil.generateAccessToken(user.getUsername());
        String refreshToken = jwtUtil.generateRefreshToken(user.getUsername());

        return new LoginResponse(accessToken, refreshToken, user.getUsername(), user.getEmpId(), user.getRole());
    }

    public String register(RegisterRequest request) {
        if (request.getEmpId() == null || request.getEmpId().isBlank()) {
            throw new IllegalArgumentException("Employee ID cannot be empty");
        }

        if (userRepository.existsByEmpId(request.getEmpId())) {
            throw new RuntimeException("Employee ID already exists");
        }

        if (request.getUsername() == null || request.getUsername().isBlank()) {
            throw new IllegalArgumentException("Please provide a username");
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new IllegalArgumentException("Please provide a password");
        }

        if (request.getRole() == null || request.getRole().isBlank()) {
            throw new IllegalArgumentException("Role is required");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmpId(request.getEmpId());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());
        userRepository.save(user);

        return "User registered successfully with role: " + request.getRole();
    }



// Register new user by all details

    public String registerNewUser(FullRegisterRequest req) {
        // 1. Save User
        User user = new User();
        user.setUsername(req.getUsername());
//        user.setPassword(req.getPassword()); // hash in production
        // ✅ Encode password before saving
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setEmpId(req.getEmpId());
        user.setRole(req.getRole());
        userRepository.save(user);

        // 2. Save Personal Details
        PersonalDetails personal = new PersonalDetails();
        personal.setUser(user);
        personal.setEmpId(req.getEmpId());
        personal.setFirstName(req.getFirstName());
        personal.setLastName(req.getLastName());
        personal.setDob(req.getDob());
        personal.setOfficialMailId(req.getOfficialMailId());
        personal.setDesignation(req.getDesignation());
        personal.setRole(req.getRole());
        personal.setMobileNumber(req.getMobileNumber());
        personal.setLocation(req.getLocation());
        personal.setPresentAddress(req.getPresentAddress());
        personal.setPermanentAddress(req.getPermanentAddress());
        personal.setReportingManager(req.getReportingManager());
        personal.setGender(req.getGender());
        personal.setSalutation(req.getSalutation());
        personal.setAge(req.getAge());
        personal.setBloodGroup(req.getBloodGroup());
        personal.setMaritalStatus(req.getMaritalStatus());
//        personal.setEmergencyContactPerson(req.getEmergencyContactPerson());
        personal.setEmergencyContactNumber(req.getEmergencyContactNumber());
        personal.setFatherName(req.getFatherName());
        personal.setMotherName(req.getMotherName());
        personal.setUanNumber(req.getUanNumber());
        personal.setAadharNumber(req.getAadharNumber());
        personal.setPanNumber(req.getPanNumber());
        personal.setPersonalMailId(req.getPersonalMailId());

        personalDetailsRepository.save(personal);

        // 3. Qualification Details
        QualificationDetails qualification = new QualificationDetails();
        qualification.setUser(user);
        qualification.setEmpId(req.getEmpId());

        qualification.setSslcSchoolName(req.getSslcSchoolName());
//        qualification.setSslcBoard(req.getSslcBoard());
        qualification.setSslcYearOfPassing(req.getSslcYearOfPassing());
//        qualification.setSslcPercentage(req.getSslcPercentage());
//        qualification.setSslcLocation(req.getSslcLocation());
//        qualification.setSslcState(req.getSslcState());

        qualification.setHscSchoolName(req.getHscSchoolName());
//        qualification.setHscBoard(req.getHscBoard());
        qualification.setHscYearOfPassing(req.getHscYearOfPassing());
//        qualification.setHscPercentage(req.getHscPercentage());
//        qualification.setHscLocation(req.getHscLocation());
//        qualification.setHscState(req.getHscState());

        qualification.setUgDegree(req.getUgDegree());
        qualification.setUgStream(req.getUgStream());
//        qualification.setUgCollegeName(req.getUgCollegeName());
//        qualification.setUgUniversity(req.getUgUniversity());
        qualification.setUgYearOfPassing(req.getUgYearOfPassing());
        qualification.setUgCgpa(req.getUgCgpa());

        qualification.setPgDegree(req.getPgDegree());
        qualification.setPgStream(req.getPgStream());
//        qualification.setPgCollegeName(req.getPgCollegeName());
//        qualification.setPgUniversity(req.getPgUniversity());
        qualification.setPgYearOfPassing(req.getPgYearOfPassing());
        qualification.setPgCgpa(req.getPgCgpa());

        qualificationDetailsRepository.save(qualification);

        // 4. Experience Details
        ExperienceDetails experience = new ExperienceDetails();
        experience.setUser(user);
        experience.setEmpId(req.getEmpId());
        experience.setOverallExperience(req.getOverallExperience());
        experience.setPreviousCompanyName(req.getPreviousCompanyName());
        experience.setPreviousOrgEmploymentDuration(req.getPreviousOrgEmploymentDuration());
        experience.setPreviousOrgJoiningDate(req.getPreviousOrgJoiningDate());
        experience.setPreviousOrgRelievingDate(req.getPreviousOrgRelievingDate());
        experience.setPreviousOrgDesignation(req.getPreviousOrgDesignation());

        experienceDetailsRepository.save(experience);



        //6. Employee basic Add Details
        Employee employee = new Employee();
        employee.setEmpName(req.getEmpId());
        employee.setEmpId(req.getEmpId());

        employeeBasicRepository.save(employee);


        // 5. Save Profile Image (if provided)
        try {
            if (req.getProfileImage() != null && !req.getProfileImage().isEmpty()) {
                EmployeeProfileImage profile = new EmployeeProfileImage();
                profile.setEmpId(req.getEmpId());
                profile.setName(req.getFirstName() + " " + req.getLastName());
                profile.setProfileImage(req.getProfileImage().getBytes());

                employeeProfileImageRepository.save(profile);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to upload profile image", e);
        }

        return "User registered successfully with all details!";
    }

}