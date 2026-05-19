package com.hrms.controller;

import com.hrms.model.LeaveApplication;
import com.hrms.model.Employee;
import com.hrms.repository.LeaveApplicationRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leave-application")
@CrossOrigin(origins = "*")
public class LeaveApplicationController {

    @Autowired
    private LeaveApplicationRepository leaveApplicationRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<LeaveApplication> getAll() {
        return leaveApplicationRepository.findAll();
    }

    @PostMapping
    public LeaveApplication create(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        LeaveApplication app = new LeaveApplication();
        app.setEmployee(employee);
        app.setStartDate(LocalDate.parse(payload.get("startDate").toString()));
        app.setEndDate(LocalDate.parse(payload.get("endDate").toString()));
        app.setLeaveType(payload.get("leaveType").toString());
        app.setStatus(payload.getOrDefault("status", "PENDING").toString());
        app.setReason(payload.getOrDefault("reason", "").toString());
        
        return leaveApplicationRepository.save(app);
    }

    @PutMapping("/{id}/status")
    public LeaveApplication updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        LeaveApplication app = leaveApplicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave application not found"));
        
        app.setStatus(payload.get("status"));
        if (payload.containsKey("approverId") && payload.get("approverId") != null) {
            Employee approver = employeeRepository.findById(Long.valueOf(payload.get("approverId")))
                    .orElse(null);
            app.setApprover(approver);
        }
        return leaveApplicationRepository.save(app);
    }
}
