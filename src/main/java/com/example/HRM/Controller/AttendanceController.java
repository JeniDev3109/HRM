package com.example.HRM.Controller;

import com.example.HRM.Entity.Attendance;
import com.example.HRM.Service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    // Check-In API
    @PostMapping("/checkin")
    public Attendance checkIn(@RequestBody Attendance attendance) {
        return attendanceService.checkIn(attendance);
    }

    // Check-Out API
    @PostMapping("/checkout")
    public Attendance checkOut(
            @RequestParam String empId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime checkOut
    ) {
        return attendanceService.checkOut(empId, date, checkOut);
    }
//Get all attendance details and also get all by id
    @GetMapping("/all")
    public List<Attendance> getAll() {
        return attendanceService.getAllAttendance();
    }

    @GetMapping("/{id}")
    public Attendance getById(@PathVariable Long id) {
        return attendanceService.getAttendanceById(id);
    }
//Get Attendance by using empId
    @GetMapping("/emp/{empId}")
    public List<Attendance> getByEmpId(@PathVariable String empId) {
        return attendanceService.getAttendanceByEmpId(empId);
    }

    // Update all attendance records for a given empId
    @PutMapping("/update/{empId}")
    public ResponseEntity<String> updateAttendanceByEmpId(
            @PathVariable String empId,
            @RequestBody Attendance updatedData) {

        List<Attendance> updatedAttendances = attendanceService.updateAttendanceByEmpId(empId, updatedData);

        if (updatedAttendances.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No attendance records found for empId: " + empId);
        }

        return ResponseEntity.ok("Updated successfully empId: " + empId);
    }

}
