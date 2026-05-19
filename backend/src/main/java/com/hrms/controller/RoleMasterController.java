package com.hrms.controller;

import com.hrms.model.RoleMaster;
import com.hrms.service.RoleMasterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/master/roles")
public class RoleMasterController {

    @Autowired
    private RoleMasterService roleMasterService;

    @GetMapping
    public List<RoleMaster> getAllRoles() {
        return roleMasterService.getAllRoles();
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoleMaster> getRoleById(@PathVariable Long id) {
        return roleMasterService.getRoleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public RoleMaster createRole(@RequestBody RoleMaster role) {
        return roleMasterService.createRole(role);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoleMaster> updateRole(@PathVariable Long id, @RequestBody RoleMaster roleDetails) {
        try {
            RoleMaster updatedRole = roleMasterService.updateRole(id, roleDetails);
            return ResponseEntity.ok(updatedRole);
        } catch (RuntimeException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRole(@PathVariable Long id) {
        roleMasterService.deleteRole(id);
        return ResponseEntity.ok().build();
    }
}
