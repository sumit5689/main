package com.hrms.controller;

import com.hrms.model.GenericMaster;
import com.hrms.service.GenericMasterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/generic-master")
public class GenericMasterController {

    @Autowired
    private GenericMasterService genericMasterService;

    @GetMapping
    public List<GenericMaster> getMasters(@RequestParam("type") String masterType) {
        return genericMasterService.getMastersByType(masterType);
    }

    @GetMapping("/{id}")
    public ResponseEntity<GenericMaster> getMasterById(@PathVariable Long id) {
        return genericMasterService.getMasterById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public GenericMaster createMaster(@RequestParam("type") String masterType, @RequestBody GenericMaster master) {
        master.setMasterType(masterType);
        return genericMasterService.createMaster(master);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GenericMaster> updateMaster(@PathVariable Long id, @RequestBody GenericMaster details) {
        try {
            GenericMaster updated = genericMasterService.updateMaster(id, details);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMaster(@PathVariable Long id) {
        genericMasterService.deleteMaster(id);
        return ResponseEntity.ok().build();
    }
}
