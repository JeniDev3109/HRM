package com.example.HRM.Service;

import com.example.HRM.DTO.EmployeeBasicDTO;
import com.example.HRM.DTO.ExperienceDetailsDTO;
import com.example.HRM.DTO.PersonalDetailsDTO;
import com.example.HRM.DTO.QualificationDetailsDTO;

import java.util.List;

public interface EmployeeService
{
    PersonalDetailsDTO getPersonalDetails(String empId);
    QualificationDetailsDTO getQualificationDetails(String empId);
    ExperienceDetailsDTO getExperienceDetails(String empId);
    void createPersonalDetails(PersonalDetailsDTO personalDetailsDTO);

    void updatePersonalDetails(String empId, PersonalDetailsDTO dto);
    void updateQualificationDetails(String empId, QualificationDetailsDTO dto);
    void updateExperienceDetails(String empId, ExperienceDetailsDTO dto);

    //Employee Basic
    List<EmployeeBasicDTO> getAllEmployeesBasic();
    EmployeeBasicDTO addEmployee(EmployeeBasicDTO employeeDTO);


}

