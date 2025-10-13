package com.example.HRM.ServiceImpl;

import com.example.HRM.DTO.EmployeeBankDetailsDTO;
import com.example.HRM.Entity.EmployeeBankDetails;
import com.example.HRM.Repository.EmployeeBankDetailsRepository;
import com.example.HRM.Service.EmployeeBankDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EmployeeBankDetailsServiceImpl implements EmployeeBankDetailsService {

    @Autowired
    private EmployeeBankDetailsRepository employeeBankDetailsRepository;

    @Override
    public EmployeeBankDetailsDTO getEmployeeBankDetails(String empId) {
        EmployeeBankDetails employee = employeeBankDetailsRepository.findByEmpId(empId)
                .orElseThrow(() -> new RuntimeException("Employee not found with ID: " + empId));

        return mapToDTO(employee);
    }

    @Override
    public EmployeeBankDetailsDTO addEmployeeBankDetails(String empId, EmployeeBankDetailsDTO dto) {
        // Prevent duplicate entry
        employeeBankDetailsRepository.findByEmpId(empId).ifPresent(e -> {
            throw new RuntimeException("Bank details already exist for employee ID: " + empId);
        });

        EmployeeBankDetails employee = new EmployeeBankDetails();
        employee.setEmpId(empId);
        employee.setEmpName(dto.getEmpName());
        employee.setLocation(dto.getLocation());
        employee.setDesignation(dto.getDesignation());
        employee.setPfNo(dto.getPfNo());
        employee.setUanNumber(dto.getUanNumber());
        employee.setBankAccount(dto.getBankAccount());
        employee.setDoj(dto.getDoj());

        EmployeeBankDetails saved = employeeBankDetailsRepository.save(employee);
        return mapToDTO(saved);
    }

    @Override
    public EmployeeBankDetailsDTO updateEmployeeBankDetails(String empId, EmployeeBankDetailsDTO dto) {
        EmployeeBankDetails employee = employeeBankDetailsRepository.findByEmpId(empId)
                .orElseThrow(() -> new RuntimeException("Employee not found with ID: " + empId));

        employee.setEmpName(dto.getEmpName());
        employee.setLocation(dto.getLocation());
        employee.setDesignation(dto.getDesignation());
        employee.setPfNo(dto.getPfNo());
        employee.setUanNumber(dto.getUanNumber());
        employee.setBankAccount(dto.getBankAccount());
        employee.setDoj(dto.getDoj());

        EmployeeBankDetails updated = employeeBankDetailsRepository.save(employee);
        return mapToDTO(updated);
    }

    private EmployeeBankDetailsDTO mapToDTO(EmployeeBankDetails employee) {
        return new EmployeeBankDetailsDTO(
                employee.getEmpName(),
                employee.getLocation(),
                employee.getDesignation(),
                employee.getPfNo(),
                employee.getUanNumber(),
                employee.getBankAccount(),
                employee.getDoj(),
                employee.getYearlySalary()
        );
    }

}