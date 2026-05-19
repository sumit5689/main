package com.hrms.repository;

import com.hrms.model.TransferOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TransferOrderRepository extends JpaRepository<TransferOrder, Long> {
    List<TransferOrder> findByEmployeeId(Long employeeId);
}
