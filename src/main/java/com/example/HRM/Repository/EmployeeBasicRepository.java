package com.example.HRM.Repository;

import com.example.HRM.Entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeBasicRepository extends JpaRepository<Employee, Long>
{
    boolean existsByEmpIdAndEmpName(String empId, String empName);

}
