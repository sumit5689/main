package com.hrms.controller;

import com.hrms.model.StatusChangeRecord;
import com.hrms.model.Employee;
import com.hrms.repository.StatusChangeRecordRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/status-change")
@CrossOrigin(origins = "*")
public class StatusChangeRecordController {

    @Autowired
    private StatusChangeRecordRepository statusChangeRecordRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<StatusChangeRecord> getAll() {
        return statusChangeRecordRepository.findAll();
    }

    @PostMapping
    public StatusChangeRecord create(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        StatusChangeRecord record = new StatusChangeRecord();
        record.setEmployee(employee);
        record.setOldStatus(payload.getOrDefault("oldStatus", "PROBATION").toString());
        record.setNewStatus(payload.get("newStatus").toString());
        
        if (payload.get("effectiveDate") != null) {
            record.setEffectiveDate(LocalDate.parse(payload.get("effectiveDate").toString()));
        } else {
            record.setEffectiveDate(LocalDate.now());
        }

        record.setReason(payload.getOrDefault("reason", "").toString());
        
        if (payload.get("extensionPeriodMonths") != null) {
            record.setExtensionPeriodMonths(Integer.valueOf(payload.get("extensionPeriodMonths").toString()));
        }

        // Auto update employee status in the DB
        employee.setIsActive(!"SUSPENDED".equalsIgnoreCase(record.getNewStatus()));
        employeeRepository.save(employee);

        return statusChangeRecordRepository.save(record);
    }
}
