package com.example.HRM.Service;

import com.example.HRM.DTO.SalaryDTO;
import com.example.HRM.Entity.Salary;
import java.util.List;

public interface SalaryService
{
    Salary createSalary(SalaryDTO dto);
    List<Salary> getAllSalaries();
    List<Salary> getSalaryByEmployee(String empId);
    Salary updateSalary(Long id, SalaryDTO dto);
    Salary deleteSalary(Long id);
    // Optional: fetch by salary month
    List<Salary> getSalariesByMonth(String salaryMonth);


    //Payslip Calculation
    Salary calculateAndSavePayslip(SalaryDTO dto);
}
