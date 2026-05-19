package com.hrms.controller;

import com.hrms.model.PerformanceAppraisal;
import com.hrms.model.Employee;
import com.hrms.repository.PerformanceAppraisalRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/performance-appraisal")
@CrossOrigin(origins = "*")
public class PerformanceAppraisalController {

    @Autowired
    private PerformanceAppraisalRepository performanceAppraisalRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<PerformanceAppraisal> getAll() {
        return performanceAppraisalRepository.findAll();
    }

    @PostMapping
    public PerformanceAppraisal createOrUpdate(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        PerformanceAppraisal appraisal;
        if (payload.containsKey("id") && payload.get("id") != null) {
            appraisal = performanceAppraisalRepository.findById(Long.valueOf(payload.get("id").toString()))
                    .orElse(new PerformanceAppraisal());
        } else {
            appraisal = new PerformanceAppraisal();
        }

        appraisal.setEmployee(employee);
        
        if (payload.get("reviewPeriodStart") != null) {
            appraisal.setReviewPeriodStart(LocalDate.parse(payload.get("reviewPeriodStart").toString()));
        }
        if (payload.get("reviewPeriodEnd") != null) {
            appraisal.setReviewPeriodEnd(LocalDate.parse(payload.get("reviewPeriodEnd").toString()));
        }

        if (payload.get("selfRating") != null) {
            appraisal.setSelfRating(Integer.valueOf(payload.get("selfRating").toString()));
        }
        if (payload.get("managerRating") != null) {
            appraisal.setManagerRating(Integer.valueOf(payload.get("managerRating").toString()));
        }

        appraisal.setSelfComments(payload.getOrDefault("selfComments", "").toString());
        appraisal.setManagerComments(payload.getOrDefault("managerComments", "").toString());
        appraisal.setStatus(payload.getOrDefault("status", "INITIALIZED").toString());

        if (payload.containsKey("reviewerId") && payload.get("reviewerId") != null) {
            Employee reviewer = employeeRepository.findById(Long.valueOf(payload.get("reviewerId").toString()))
                    .orElse(null);
            appraisal.setReviewer(reviewer);
        }

        return performanceAppraisalRepository.save(appraisal);
    }
}
