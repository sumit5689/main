package com.hrms.service;

import com.hrms.model.GenericMaster;
import com.hrms.repository.GenericMasterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class GenericMasterService {

    @Autowired
    private GenericMasterRepository genericMasterRepository;

    public List<GenericMaster> getMastersByType(String masterType) {
        return genericMasterRepository.findByMasterType(masterType);
    }

    public Optional<GenericMaster> getMasterById(Long id) {
        return genericMasterRepository.findById(id);
    }

    public GenericMaster createMaster(GenericMaster master) {
        return genericMasterRepository.save(master);
    }

    public GenericMaster updateMaster(Long id, GenericMaster details) {
        return genericMasterRepository.findById(id).map(master -> {
            master.setCode(details.getCode());
            master.setName(details.getName());
            master.setDescription(details.getDescription());
            master.setMetadata(details.getMetadata());
            master.setIsActive(details.getIsActive());
            return genericMasterRepository.save(master);
        }).orElseThrow(() -> new RuntimeException("Master not found with id " + id));
    }

    public void deleteMaster(Long id) {
        genericMasterRepository.deleteById(id);
    }
}
