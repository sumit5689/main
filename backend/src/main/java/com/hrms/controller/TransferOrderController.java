package com.hrms.controller;

import com.hrms.model.TransferOrder;
import com.hrms.model.Employee;
import com.hrms.repository.TransferOrderRepository;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transfer-order")
@CrossOrigin(origins = "*")
public class TransferOrderController {

    @Autowired
    private TransferOrderRepository transferOrderRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<TransferOrder> getAll() {
        return transferOrderRepository.findAll();
    }

    @PostMapping
    public TransferOrder create(@RequestBody Map<String, Object> payload) {
        Long employeeId = Long.valueOf(payload.get("employeeId").toString());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        TransferOrder record = new TransferOrder();
        record.setEmployee(employee);
        record.setOldDepartment(payload.getOrDefault("oldDepartment", "").toString());
        record.setNewDepartment(payload.get("newDepartment").toString());
        record.setOldDesignation(payload.getOrDefault("oldDesignation", "").toString());
        record.setNewDesignation(payload.get("newDesignation").toString());
        
        if (payload.get("transferDate") != null) {
            record.setTransferDate(LocalDate.parse(payload.get("transferDate").toString()));
        } else {
            record.setTransferDate(LocalDate.now());
        }

        record.setReason(payload.getOrDefault("reason", "").toString());
        record.setStatus(payload.getOrDefault("status", "ISSUED").toString());

        // Save the transfer order record
        return transferOrderRepository.save(record);
    }
}
