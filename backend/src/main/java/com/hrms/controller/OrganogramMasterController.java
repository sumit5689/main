package com.hrms.controller;

import com.hrms.model.OrganogramMaster;
import com.hrms.service.OrganogramMasterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/master/organogram")
public class OrganogramMasterController {

    @Autowired
    private OrganogramMasterService organogramMasterService;

    @GetMapping
    public List<OrganogramMaster> getAllDepartments() {
        return organogramMasterService.getAllDepartments();
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrganogramMaster> getDepartmentById(@PathVariable Long id) {
        return organogramMasterService.getDepartmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public OrganogramMaster createDepartment(@RequestBody OrganogramMaster organogramMaster) {
        return organogramMasterService.createDepartment(organogramMaster);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrganogramMaster> updateDepartment(@PathVariable Long id, @RequestBody OrganogramMaster details) {
        try {
            OrganogramMaster updatedDept = organogramMasterService.updateDepartment(id, details);
            return ResponseEntity.ok(updatedDept);
        } catch (RuntimeException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDepartment(@PathVariable Long id) {
        organogramMasterService.deleteDepartment(id);
        return ResponseEntity.ok().build();
    }
}
