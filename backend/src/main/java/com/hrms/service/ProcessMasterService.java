package com.hrms.service;

import com.hrms.model.ProcessMaster;
import com.hrms.repository.ProcessMasterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProcessMasterService {

    @Autowired
    private ProcessMasterRepository processMasterRepository;

    public List<ProcessMaster> getAllProcesses() {
        return processMasterRepository.findAll();
    }

    public Optional<ProcessMaster> getProcessById(Long id) {
        return processMasterRepository.findById(id);
    }

    public ProcessMaster createProcess(ProcessMaster process) {
        return processMasterRepository.save(process);
    }

    public ProcessMaster updateProcess(Long id, ProcessMaster details) {
        return processMasterRepository.findById(id).map(process -> {
            process.setProcessName(details.getProcessName());
            process.setProcessCode(details.getProcessCode());
            process.setDescription(details.getDescription());
            process.setOwnerRoleId(details.getOwnerRoleId());
            process.setIsActive(details.getIsActive());
            return processMasterRepository.save(process);
        }).orElseThrow(() -> new RuntimeException("Process not found with id " + id));
    }

    public void deleteProcess(Long id) {
        processMasterRepository.deleteById(id);
    }
}
