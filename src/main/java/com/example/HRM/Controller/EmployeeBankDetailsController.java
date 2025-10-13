package com.example.HRM.Controller;

import com.example.HRM.DTO.EmployeeBankDetailsDTO;
import com.example.HRM.Service.EmployeeBankDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/employees")
public class EmployeeBankDetailsController {

    @Autowired
    private EmployeeBankDetailsService service;

    @GetMapping("/bank-details/{empId}")
    public EmployeeBankDetailsDTO getEmployeeBankDetails(@PathVariable String empId) {
        return service.getEmployeeBankDetails(empId);
    }

//    // ✅ POST API - Add new employee bank details
//    @PostMapping("/bank-details/{empId}")
//    public EmployeeBankDetailsDTO addEmployeeBankDetails(@PathVariable String empId,
//                                                         @RequestBody EmployeeBankDetailsDTO dto) {
//        return service.addEmployeeBankDetails(empId, dto);
//    }
//
//    // ✅ PUT API - Update employee bank details
//    @PutMapping("/bank-details/{empId}")
//    public EmployeeBankDetailsDTO updateEmployeeBankDetails(@PathVariable String empId,
//                                                            @RequestBody EmployeeBankDetailsDTO dto) {
//        return service.updateEmployeeBankDetails(empId, dto);
//    }


    // ✅ POST API - Add new bank details
    @PostMapping("/bank-details/{empId}")
    public ResponseEntity<?> addEmployeeBankDetails(@PathVariable String empId,
                                                    @RequestBody EmployeeBankDetailsDTO dto) {
        try {
            EmployeeBankDetailsDTO saved = service.addEmployeeBankDetails(empId, dto);
            return ResponseEntity.ok(Map.of(
                    "status", "Success",
                    "message", "Successfully created Bank Details for the Employee " + saved.getEmpName() + " with EmpId " + empId,
                    "data", saved
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "status", "Error",
                    "message", "Server Error: " + e.getMessage()
            ));
        }
    }

    // ✅ PUT API - Update bank details
    @PutMapping("/bank-details/{empId}")
    public ResponseEntity<?> updateEmployeeBankDetails(@PathVariable String empId,
                                                       @RequestBody EmployeeBankDetailsDTO dto) {
        try {
            EmployeeBankDetailsDTO updated = service.updateEmployeeBankDetails(empId, dto);
            return ResponseEntity.ok(Map.of(
                    "status", "Success",
                    "message", "Successfully updated Bank Details for the Employee " + updated.getEmpName() + " with EmpId " + empId,
                    "data", updated
            ));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "status", "Error",
                    "message", "Server Error: " + e.getMessage()
            ));
        }
    }


}