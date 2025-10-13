package com.example.HRM.Service;

import com.example.HRM.DTO.EmployeeBankDetailsDTO;

public interface EmployeeBankDetailsService
{
    EmployeeBankDetailsDTO getEmployeeBankDetails(String empId);
    EmployeeBankDetailsDTO addEmployeeBankDetails(String empId, EmployeeBankDetailsDTO dto);
    EmployeeBankDetailsDTO updateEmployeeBankDetails(String empId, EmployeeBankDetailsDTO dto);

}