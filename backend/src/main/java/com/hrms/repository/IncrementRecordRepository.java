package com.hrms.repository;

import com.hrms.model.IncrementRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface IncrementRecordRepository extends JpaRepository<IncrementRecord, Long> {
    List<IncrementRecord> findByEmployeeId(Long employeeId);
}
