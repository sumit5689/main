package com.hrms.repository;

import com.hrms.model.HrDeskValidation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface HrDeskValidationRepository extends JpaRepository<HrDeskValidation, Long> {
    Optional<HrDeskValidation> findByEmployeeId(Long employeeId);
}
