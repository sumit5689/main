package com.hrms.service;

import com.hrms.model.RoleMaster;
import com.hrms.repository.RoleMasterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoleMasterService {

    @Autowired
    private RoleMasterRepository roleMasterRepository;

    public List<RoleMaster> getAllRoles() {
        return roleMasterRepository.findAll();
    }

    public Optional<RoleMaster> getRoleById(Long id) {
        return roleMasterRepository.findById(id);
    }

    public RoleMaster createRole(RoleMaster role) {
        return roleMasterRepository.save(role);
    }

    public RoleMaster updateRole(Long id, RoleMaster roleDetails) {
        return roleMasterRepository.findById(id).map(role -> {
            role.setRoleName(roleDetails.getRoleName());
            role.setDescription(roleDetails.getDescription());
            role.setHierarchyLevel(roleDetails.getHierarchyLevel());
            role.setIsActive(roleDetails.getIsActive());
            return roleMasterRepository.save(role);
        }).orElseThrow(() -> new RuntimeException("Role not found with id " + id));
    }

    public void deleteRole(Long id) {
        roleMasterRepository.deleteById(id);
    }
}
