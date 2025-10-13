package com.example.HRM.ServiceImpl;

import com.example.HRM.Entity.Attendance;
import com.example.HRM.Repository.AttendanceRepository;
import com.example.HRM.Service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@Service
public class AttendanceServiceImpl implements AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Override
    public Attendance checkIn(Attendance attendance) {
        Optional<Attendance> existing = attendanceRepository.findByEmpIdAndDate(attendance.getEmpId(), attendance.getDate());
        if (existing.isPresent()) {
            throw new RuntimeException("Employee already checked in for today.");
        }
        attendance.setProductionHours(0.0);
        return attendanceRepository.save(attendance);
    }


    @Override
    public Attendance checkOut(String empId, LocalDate date, LocalTime checkOutTime) {
        Attendance attendance = attendanceRepository.findByEmpIdAndDate(empId, date)
                .orElseThrow(() -> new RuntimeException("Check-in record not found for employee on this date."));

        attendance.setCheckOut(checkOutTime);

        if (attendance.getCheckIn() != null && checkOutTime != null) {
            Duration duration = Duration.between(attendance.getCheckIn(), checkOutTime);
            double hours = duration.toHours() + (duration.toMinutesPart() / 60.0);
            attendance.setProductionHours(hours);

            // 🟢 Set status based on production hours
            if (hours >= 8.0) {
                attendance.setStatus("Present");
            } else {
                attendance.setStatus("Incomplete");
            }
        }

        return attendanceRepository.save(attendance);
    }


    @Override
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    @Override
    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id).orElse(null);
    }


    @Override
    public List<Attendance> getAttendanceByEmpId(String empId) {
        return attendanceRepository.findByEmpId(empId);
    }

    @Override
    public List<Attendance> updateAttendanceByEmpId(String empId, Attendance updatedData) {
        List<Attendance> attendances = attendanceRepository.findByEmpId(empId);

        for (Attendance att : attendances) {
            if (updatedData.getCheckIn() != null) att.setCheckIn(updatedData.getCheckIn());
            if (updatedData.getCheckOut() != null) att.setCheckOut(updatedData.getCheckOut());
            if (updatedData.getStatus() != null) att.setStatus(updatedData.getStatus());
            if (updatedData.getProductionHours() != null) att.setProductionHours(updatedData.getProductionHours());
            if (updatedData.getDate() != null) att.setDate(updatedData.getDate());
            if (updatedData.getName() != null) att.setName(updatedData.getName());
        }

        return attendanceRepository.saveAll(attendances);
    }


}
