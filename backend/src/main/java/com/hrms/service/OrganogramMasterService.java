package com.hrms.service;

import com.hrms.model.OrganogramMaster;
import com.hrms.repository.OrganogramMasterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrganogramMasterService {

    @Autowired
    private OrganogramMasterRepository organogramMasterRepository;

    public List<OrganogramMaster> getAllDepartments() {
        return organogramMasterRepository.findAll();
    }

    public Optional<OrganogramMaster> getDepartmentById(Long id) {
        return organogramMasterRepository.findById(id);
    }

    public OrganogramMaster createDepartment(OrganogramMaster organogramMaster) {
        return organogramMasterRepository.save(organogramMaster);
    }

    public OrganogramMaster updateDepartment(Long id, OrganogramMaster details) {
        return organogramMasterRepository.findById(id).map(dept -> {
            dept.setDepartmentName(details.getDepartmentName());
            dept.setDepartmentCode(details.getDepartmentCode());
            dept.setParentDepartmentId(details.getParentDepartmentId());
            dept.setManagerId(details.getManagerId());
            dept.setDescription(details.getDescription());
            dept.setIsActive(details.getIsActive());
            return organogramMasterRepository.save(dept);
        }).orElseThrow(() -> new RuntimeException("Department not found with id " + id));
    }

    public void deleteDepartment(Long id) {
        organogramMasterRepository.deleteById(id);
    }
}
