package com.hrms.repository;

import com.hrms.model.ProcessMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProcessMasterRepository extends JpaRepository<ProcessMaster, Long> {
}
