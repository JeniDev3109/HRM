package com.example.HRM.Repository;

import com.example.HRM.Entity.ExperienceDetails;
import com.example.HRM.Entity.PersonalDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ExperienceDetailsRepository extends JpaRepository<ExperienceDetails, String>
{

    @Query("SELECT e FROM ExperienceDetails e WHERE e.empId = :empId")
    ExperienceDetails findByEmpId(@Param("empId") String empId);

}
