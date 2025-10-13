package com.example.HRM.Repository;

import com.example.HRM.Entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    Optional<Attendance> findByEmpIdAndDate(String empId, LocalDate date);

    List<Attendance> findByEmpId(String empId);

}

