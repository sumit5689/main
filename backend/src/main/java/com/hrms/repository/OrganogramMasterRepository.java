package com.hrms.repository;

import com.hrms.model.OrganogramMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrganogramMasterRepository extends JpaRepository<OrganogramMaster, Long> {
}
