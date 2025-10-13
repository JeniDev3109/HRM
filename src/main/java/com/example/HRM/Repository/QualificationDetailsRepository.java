package com.example.HRM.Repository;

import com.example.HRM.Entity.PersonalDetails;
import com.example.HRM.Entity.QualificationDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface QualificationDetailsRepository extends JpaRepository<QualificationDetails, String>
{
    @Query("SELECT q FROM QualificationDetails q WHERE q.empId = :empId")
    QualificationDetails findByEmpId(@Param("empId") String empId);

}
