package com.hrms.controller;

import com.hrms.model.IncrementRecord;
import com.hrms.model.Employee;
import com.hrms.repository.IncrementRecordRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/increment")
@CrossOrigin(origins = "*")
public class IncrementController {

    @Autowired
    private IncrementRecordRepository incrementRecordRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<IncrementRecord> getAll() {
        return incrementRecordRepository.findAll();
    }

    @PostMapping
    public IncrementRecord createOrUpdate(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        IncrementRecord record;
        if (payload.containsKey("id") && payload.get("id") != null) {
            record = incrementRecordRepository.findById(Long.valueOf(payload.get("id").toString()))
                    .orElse(new IncrementRecord());
        } else {
            record = new IncrementRecord();
        }

        record.setEmployee(employee);
        
        if (payload.get("effectiveDate") != null) {
            record.setEffectiveDate(LocalDate.parse(payload.get("effectiveDate").toString()));
        } else {
            record.setEffectiveDate(LocalDate.now());
        }

        if (payload.get("incrementAmount") != null) {
            record.setIncrementAmount(new BigDecimal(payload.get("incrementAmount").toString()));
        }
        if (payload.get("incrementPercentage") != null) {
            record.setIncrementPercentage(new BigDecimal(payload.get("incrementPercentage").toString()));
        }

        record.setIncrementType(payload.getOrDefault("incrementType", "REGULAR").toString());
        record.setReason(payload.getOrDefault("reason", "").toString());
        record.setStatus(payload.getOrDefault("status", "PROPOSED").toString());

        if (payload.containsKey("approvedById") && payload.get("approvedById") != null) {
            Employee app = employeeRepository.findById(Long.valueOf(payload.get("approvedById").toString()))
                    .orElse(null);
            record.setApprovedBy(app);
        }

        return incrementRecordRepository.save(record);
    }
}
