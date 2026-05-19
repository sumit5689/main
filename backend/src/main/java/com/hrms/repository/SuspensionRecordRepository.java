package com.hrms.repository;

import com.hrms.model.SuspensionRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SuspensionRecordRepository extends JpaRepository<SuspensionRecord, Long> {
    List<SuspensionRecord> findByEmployeeId(Long employeeId);
}
