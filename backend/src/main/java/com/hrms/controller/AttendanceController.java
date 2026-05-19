package com.hrms.controller;

import com.hrms.model.AttendanceRecord;
import com.hrms.model.Employee;
import com.hrms.repository.AttendanceRecordRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceRecordRepository attendanceRecordRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<AttendanceRecord> getAll() {
        return attendanceRecordRepository.findAll();
    }

    @PostMapping
    public AttendanceRecord create(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        AttendanceRecord record = new AttendanceRecord();
        record.setEmployee(employee);
        
        if (payload.get("attendanceDate") != null) {
            record.setAttendanceDate(LocalDate.parse(payload.get("attendanceDate").toString()));
        } else {
            record.setAttendanceDate(LocalDate.now());
        }

        if (payload.get("inTime") != null) {
            record.setInTime(LocalTime.parse(payload.get("inTime").toString()));
        }
        if (payload.get("outTime") != null) {
            record.setOutTime(LocalTime.parse(payload.get("outTime").toString()));
        }
        
        record.setStatus(payload.getOrDefault("status", "PRESENT").toString());
        record.setRemarks(payload.getOrDefault("remarks", "").toString());
        
        return attendanceRecordRepository.save(record);
    }
}
