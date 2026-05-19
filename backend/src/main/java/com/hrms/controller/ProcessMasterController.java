package com.hrms.controller;

import com.hrms.model.ProcessMaster;
import com.hrms.service.ProcessMasterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600)
@RestController
@RequestMapping("/api/master/processes")
public class ProcessMasterController {

    @Autowired
    private ProcessMasterService processMasterService;

    @GetMapping
    public List<ProcessMaster> getAllProcesses() {
        return processMasterService.getAllProcesses();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProcessMaster> getProcessById(@PathVariable Long id) {
        return processMasterService.getProcessById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ProcessMaster createProcess(@RequestBody ProcessMaster process) {
        return processMasterService.createProcess(process);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProcessMaster> updateProcess(@PathVariable Long id, @RequestBody ProcessMaster details) {
        try {
            ProcessMaster updatedProcess = processMasterService.updateProcess(id, details);
            return ResponseEntity.ok(updatedProcess);
        } catch (RuntimeException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProcess(@PathVariable Long id) {
        processMasterService.deleteProcess(id);
        return ResponseEntity.ok().build();
    }
}
