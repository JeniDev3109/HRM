package com.example.HRM.Repository;

import com.example.HRM.Entity.PersonalDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface PersonalDetailsRepository extends JpaRepository<PersonalDetails, String>
{

    @Query("SELECT p FROM PersonalDetails p WHERE p.empId = :empId")
    PersonalDetails findByEmpId(@Param("empId") String empId);

}
