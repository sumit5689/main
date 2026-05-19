package com.hrms.controller;

import com.hrms.model.HrDeskValidation;
import com.hrms.model.Employee;
import com.hrms.repository.HrDeskValidationRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/desk-validation")
@CrossOrigin(origins = "*")
public class HrDeskValidationController {

    @Autowired
    private HrDeskValidationRepository hrDeskValidationRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<HrDeskValidation> getAll() {
        return hrDeskValidationRepository.findAll();
    }

    @PostMapping
    public HrDeskValidation createOrUpdate(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        HrDeskValidation validation = hrDeskValidationRepository.findByEmployeeId(employeeId)
                .orElse(new HrDeskValidation());

        validation.setEmployee(employee);
        validation.setValidationStatus(payload.getOrDefault("validationStatus", "PENDING").toString());
        validation.setRemarks(payload.getOrDefault("remarks", "").toString());

        if (payload.containsKey("validatorId") && payload.get("validatorId") != null) {
            Employee validator = employeeRepository.findById(Long.valueOf(payload.get("validatorId").toString()))
                    .orElse(null);
            validation.setValidator(validator);
        }

        return hrDeskValidationRepository.save(validation);
    }
}
