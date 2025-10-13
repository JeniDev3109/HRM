package com.example.HRM.Controller;

import com.example.HRM.DTO.EmployeeBasicDTO;
import com.example.HRM.DTO.ExperienceDetailsDTO;
import com.example.HRM.DTO.PersonalDetailsDTO;
import com.example.HRM.DTO.QualificationDetailsDTO;
import com.example.HRM.Service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@RequestMapping("/api/employee")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    //Get API for Employee Details
    @GetMapping("/get-personal/{empId}")
    public ResponseEntity<PersonalDetailsDTO> getPersonalDetails(@PathVariable String empId) {
        return ResponseEntity.ok(employeeService.getPersonalDetails(empId));
    }

    @GetMapping("/get-qualification/{empId}")
    public ResponseEntity<QualificationDetailsDTO> getQualificationDetails(@PathVariable String empId) {
        return ResponseEntity.ok(employeeService.getQualificationDetails(empId));
    }

    @GetMapping("/get-experience/{empId}")
    public ResponseEntity<ExperienceDetailsDTO> getExperienceDetails(@PathVariable String empId) {
        return ResponseEntity.ok(employeeService.getExperienceDetails(empId));
    }

    //Post API for Employee Details

    @PostMapping("/post-personal")
    public ResponseEntity<String> createPersonalDetails(@RequestBody PersonalDetailsDTO personalDetailsDTO) {
        employeeService.createPersonalDetails(personalDetailsDTO);
        return ResponseEntity.ok("Employee personal details created successfully.");
    }


    //Update API for Employee Details

    // Personal Update
    @PutMapping("/personal/update/{empId}")
    public ResponseEntity<?> updatePersonalDetails(@PathVariable String empId, @RequestBody PersonalDetailsDTO dto) {
        employeeService.updatePersonalDetails(empId, dto);
        return ResponseEntity.ok("Updated successfully");
    }

    // Qualification Update
    @PutMapping("/qualification/update/{empId}")
    public ResponseEntity<?> updateQualificationDetails(@PathVariable String empId, @RequestBody QualificationDetailsDTO dto) {
        employeeService.updateQualificationDetails(empId, dto);
        return ResponseEntity.ok("Updated successfully");
    }

    // Experience Update
    @PutMapping("/experience/update/{empId}")
    public ResponseEntity<?> updateExperienceDetails(@PathVariable String empId, @RequestBody ExperienceDetailsDTO dto) {
        employeeService.updateExperienceDetails(empId, dto);
        return ResponseEntity.ok("Updated successfully");
    }


    //Employee Basic API
    @GetMapping("/all")
    public ResponseEntity<List<EmployeeBasicDTO>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployeesBasic());
    }

    // POST API - Add new employee
    @PostMapping("/add")
    public ResponseEntity<Map<String, String>> addEmployee(@RequestBody EmployeeBasicDTO employeeDTO) {
        EmployeeBasicDTO savedEmployee = employeeService.addEmployee(employeeDTO);
        Map<String, String> response = new HashMap<>();
        if (savedEmployee == null) {
            response.put("message", "EmpId " + employeeDTO.getEmpId() + " and Name " + employeeDTO.getEmpName() + " already exists, not able to add again");
            response.put("status", "Failed");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response); // 409 Conflict
        }
        response.put("message", "EmpId " + savedEmployee.getEmpId() + " and Name " + savedEmployee.getEmpName() + " added successfully");
        response.put("status", "Success");
        return ResponseEntity.ok(response);
    }

}
