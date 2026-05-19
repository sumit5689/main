package com.hrms.repository;

import com.hrms.model.StatusChangeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StatusChangeRecordRepository extends JpaRepository<StatusChangeRecord, Long> {
    List<StatusChangeRecord> findByEmployeeId(Long employeeId);
}
