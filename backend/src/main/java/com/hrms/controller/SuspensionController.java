package com.hrms.controller;

import com.hrms.model.SuspensionRecord;
import com.hrms.model.Employee;
import com.hrms.repository.SuspensionRecordRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/suspension")
@CrossOrigin(origins = "*")
public class SuspensionController {

    @Autowired
    private SuspensionRecordRepository suspensionRecordRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<SuspensionRecord> getAll() {
        return suspensionRecordRepository.findAll();
    }

    @PostMapping
    public SuspensionRecord createOrUpdate(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        SuspensionRecord record;
        if (payload.containsKey("id") && payload.get("id") != null) {
            record = suspensionRecordRepository.findById(Long.valueOf(payload.get("id").toString()))
                    .orElse(new SuspensionRecord());
        } else {
            record = new SuspensionRecord();
        }

        record.setEmployee(employee);
        
        if (payload.get("suspensionDate") != null) {
            record.setSuspensionDate(LocalDate.parse(payload.get("suspensionDate").toString()));
        } else {
            record.setSuspensionDate(LocalDate.now());
        }

        record.setReason(payload.getOrDefault("reason", "").toString());
        record.setStatus(payload.getOrDefault("status", "ACTIVE").toString());

        if (payload.get("revocationDate") != null && !payload.get("revocationDate").toString().isEmpty()) {
            record.setRevocationDate(LocalDate.parse(payload.get("revocationDate").toString()));
        }
        record.setRevocationReason(payload.getOrDefault("revocationReason", "").toString());

        if (payload.containsKey("authorizedById") && payload.get("authorizedById") != null) {
            Employee auth = employeeRepository.findById(Long.valueOf(payload.get("authorizedById").toString()))
                    .orElse(null);
            record.setAuthorizedBy(auth);
        }

        return suspensionRecordRepository.save(record);
    }
}
