package com.example.HRM.Repository;

import com.example.HRM.Entity.EmployeeBankDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeBankDetailsRepository extends JpaRepository<EmployeeBankDetails, Long>
{
    Optional<EmployeeBankDetails> findByEmpId(String empId);
}