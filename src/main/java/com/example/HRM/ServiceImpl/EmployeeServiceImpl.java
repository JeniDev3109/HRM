package com.example.HRM.ServiceImpl;

import com.example.HRM.DTO.EmployeeBasicDTO;
import com.example.HRM.DTO.ExperienceDetailsDTO;
import com.example.HRM.DTO.PersonalDetailsDTO;
import com.example.HRM.DTO.QualificationDetailsDTO;
import com.example.HRM.Entity.Employee;
import com.example.HRM.Entity.ExperienceDetails;
import com.example.HRM.Entity.PersonalDetails;
import com.example.HRM.Entity.QualificationDetails;
import com.example.HRM.Repository.EmployeeBasicRepository;
import com.example.HRM.Repository.ExperienceDetailsRepository;
import com.example.HRM.Repository.PersonalDetailsRepository;
import com.example.HRM.Repository.QualificationDetailsRepository;
import com.example.HRM.Service.EmployeeService;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private PersonalDetailsRepository personalRepo;

    @Autowired
    private QualificationDetailsRepository qualificationRepo;

    @Autowired
    private ExperienceDetailsRepository experienceRepo;

    @Autowired
    private EmployeeBasicRepository employeeBasicRepository;

    //Get API for Employee Details

    @Override
    public PersonalDetailsDTO getPersonalDetails(String empId)
    {

        PersonalDetails personalDetails = personalRepo.findByEmpId(empId);

        if (personalDetails == null) {
            throw new RuntimeException("Employee Personal Details not found with empId: " + empId);
        }
        // Create and populate the DTO
        PersonalDetailsDTO dto = new PersonalDetailsDTO();
        dto.setFirstName(personalDetails.getFirstName());
        dto.setLastName(personalDetails.getLastName());
        dto.setEmpId(personalDetails.getEmpId());
        dto.setRole(personalDetails.getRole());
        dto.setDesignation(personalDetails.getDesignation());
        dto.setAge(personalDetails.getAge());
        dto.setGender(personalDetails.getGender());
        dto.setDob(personalDetails.getDob());
        dto.setBloodGroup(personalDetails.getBloodGroup());
        dto.setAadharNumber(personalDetails.getAadharNumber());
        dto.setPanNumber(personalDetails.getPanNumber());
        dto.setUanNumber(personalDetails.getUanNumber());
        dto.setOfficialMailId(personalDetails.getOfficialMailId());
        dto.setEmergencyContactNumber(personalDetails.getEmergencyContactNumber());
//        dto.setEmergencyContactPerson(personalDetails.getEmergencyContactPerson());
        dto.setFatherName(personalDetails.getFatherName());
        dto.setMotherName(personalDetails.getMotherName());
        dto.setMobileNumber(personalDetails.getMobileNumber());
        dto.setMaritalStatus(personalDetails.getMaritalStatus());
        dto.setPersonalMailId(personalDetails.getPersonalMailId());
        dto.setPresentAddress(personalDetails.getPresentAddress());
        dto.setPermanentAddress(personalDetails.getPermanentAddress());
        dto.setReportingManager(personalDetails.getReportingManager());
        dto.setLocation(personalDetails.getLocation());
        dto.setSalutation(personalDetails.getSalutation());
        return dto;

    }

    @Override
    public QualificationDetailsDTO getQualificationDetails(String empId)
    {
        QualificationDetails qualificationDetails = qualificationRepo.findByEmpId(empId);

        if (qualificationDetails == null) {
            throw new RuntimeException("Employee Qualification Details not found with empId: " + empId);
        }
        // Create and populate the DTO
        QualificationDetailsDTO dto = new QualificationDetailsDTO();
        dto.setEmpId(qualificationDetails.getEmpId());
        dto.setSslcSchoolName(qualificationDetails.getSslcSchoolName());
        dto.setSslcYearOfPassing(qualificationDetails.getSslcYearOfPassing());
        dto.setHscSchoolName(qualificationDetails.getHscSchoolName());
        dto.setHscYearOfPassing(qualificationDetails.getHscYearOfPassing());
        dto.setUgDegree(qualificationDetails.getUgDegree());
        dto.setUgStream(qualificationDetails.getUgStream());
        dto.setUgYearOfPassing(qualificationDetails.getUgYearOfPassing());
        dto.setUgCgpa(qualificationDetails.getUgCgpa());
        dto.setPgDegree(qualificationDetails.getPgDegree());
        dto.setPgStream(qualificationDetails.getPgStream());
        dto.setPgYearOfPassing(qualificationDetails.getPgYearOfPassing());
        dto.setPgCgpa(qualificationDetails.getPgCgpa());
        return dto;

    }

    @Override
    public ExperienceDetailsDTO getExperienceDetails(String empId) 
    {
        ExperienceDetails experienceDetails = experienceRepo.findByEmpId(empId);
        
        if(experienceDetails == null) {
            throw new RuntimeException("Employee Experience Details not found with empId: " + empId);
        }
        // Create and populate the DTO
        ExperienceDetailsDTO dto = new ExperienceDetailsDTO();
        dto.setEmpId(experienceDetails.getEmpId());
        dto.setOverallExperience(experienceDetails.getOverallExperience());
        dto.setPreviousCompanyName(experienceDetails.getPreviousCompanyName());
        dto.setPreviousOrgDesignation(experienceDetails.getPreviousOrgDesignation());
        dto.setPreviousOrgJoiningDate(experienceDetails.getPreviousOrgJoiningDate());
        dto.setPreviousOrgRelievingDate(experienceDetails.getPreviousOrgRelievingDate());
        dto.setPreviousOrgEmploymentDuration(experienceDetails.getPreviousOrgEmploymentDuration());
        return dto;

    }

    //Post API for Employee Details

    @Override
    public void createPersonalDetails(PersonalDetailsDTO dto) {
        // Check if empId already exists
        if (personalRepo.existsById(dto.getEmpId())) {
            throw new RuntimeException("Employee with empId " + dto.getEmpId() + " already exists.");
        }

        PersonalDetails entity = new PersonalDetails();
        entity.setEmpId(dto.getEmpId());
        entity.setFirstName(dto.getFirstName());
        entity.setLastName(dto.getLastName());
        entity.setDob(dto.getDob());
        entity.setOfficialMailId(dto.getOfficialMailId());
        entity.setDesignation(dto.getDesignation());
        entity.setRole(dto.getRole());
        entity.setMobileNumber(dto.getMobileNumber());
        entity.setLocation(dto.getLocation());
        entity.setPresentAddress(dto.getPresentAddress());
        entity.setPermanentAddress(dto.getPermanentAddress());
        entity.setReportingManager(dto.getReportingManager());
        entity.setGender(dto.getGender());
        entity.setSalutation(dto.getSalutation());
        entity.setAge(dto.getAge());
        entity.setBloodGroup(dto.getBloodGroup());
        entity.setMaritalStatus(dto.getMaritalStatus());
//        entity.setEmergencyContactPerson(dto.getEmergencyContactPerson());
        entity.setEmergencyContactNumber(dto.getEmergencyContactNumber());
        entity.setFatherName(dto.getFatherName());
        entity.setMotherName(dto.getMotherName());
        entity.setUanNumber(dto.getUanNumber());
        entity.setAadharNumber(dto.getAadharNumber());
        entity.setPanNumber(dto.getPanNumber());
        entity.setPersonalMailId(dto.getPersonalMailId());

        personalRepo.save(entity);
    }


    @Override
    public void updatePersonalDetails(String empId, PersonalDetailsDTO dto) {
        PersonalDetails entity = personalRepo.findByEmpId(empId);
        if (entity != null) {
            BeanUtils.copyProperties(dto, entity);
            personalRepo.save(entity);
        }
    }

    @Override
    public void updateQualificationDetails(String empId, QualificationDetailsDTO dto) {
        QualificationDetails entity = qualificationRepo.findByEmpId(empId);
        if (entity != null) {
            BeanUtils.copyProperties(dto, entity);
            qualificationRepo.save(entity);
        }
    }

    @Override
    public void updateExperienceDetails(String empId, ExperienceDetailsDTO dto) {
        ExperienceDetails entity = experienceRepo.findByEmpId(empId);
        if (entity != null) {
            BeanUtils.copyProperties(dto, entity);
            experienceRepo.save(entity);
        }
    }

    //Employee Basic

    @Override
    public List<EmployeeBasicDTO> getAllEmployeesBasic() {
        return employeeBasicRepository.findAll().stream()
                .map(emp -> new EmployeeBasicDTO(
                        emp.getEmpId(),
                        emp.getEmpName()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeBasicDTO addEmployee(EmployeeBasicDTO employeeDTO) {
        // Check if empId and empName already exist
        boolean exists = employeeBasicRepository.existsByEmpIdAndEmpName(
                employeeDTO.getEmpId(), employeeDTO.getEmpName()
        );

        if (exists) {
            return null; // Will handle in controller
        }

        Employee employee = new Employee();
        employee.setEmpId(employeeDTO.getEmpId());
        employee.setEmpName(employeeDTO.getEmpName());

        Employee saved = employeeBasicRepository.save(employee);
        return new EmployeeBasicDTO(saved.getEmpId(), saved.getEmpName());
    }


}
