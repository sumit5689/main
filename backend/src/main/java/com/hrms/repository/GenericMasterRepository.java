package com.hrms.repository;

import com.hrms.model.GenericMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface GenericMasterRepository extends JpaRepository<GenericMaster, Long> {
    List<GenericMaster> findByMasterType(String masterType);
}
