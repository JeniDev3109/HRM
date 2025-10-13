package com.example.HRM.Service;

import com.example.HRM.Entity.Attendance;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;


public interface AttendanceService {
    Attendance checkIn(Attendance attendance);
    Attendance checkOut(String empId, LocalDate date, LocalTime checkOutTime);
    List<Attendance> getAllAttendance();
    Attendance getAttendanceById(Long id);
    List<Attendance> getAttendanceByEmpId(String empId);
    List<Attendance> updateAttendanceByEmpId(String empId, Attendance updatedData);


}

