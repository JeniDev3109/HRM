package com.example.HRM.Repository;

import com.example.HRM.Entity.Salary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface SalaryRepository extends JpaRepository<Salary, Long> {
    List<Salary> findByEmpId(String empId);
    List<Salary> findBySalaryMonth(String salaryMonth);
    List<Salary> findByEmpIdAndSalaryMonth(String empId, String salaryMonth);
}
