package com.hrms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Entity
@Table(name = "hr_transfer_order")
@Getter
@Setter
public class TransferOrder extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "old_department")
    private String oldDepartment;

    @Column(name = "new_department", nullable = false)
    private String newDepartment;

    @Column(name = "old_designation")
    private String oldDesignation;

    @Column(name = "new_designation", nullable = false)
    private String newDesignation;

    @Column(name = "transfer_date", nullable = false)
    private LocalDate transferDate;

    @Column(name = "reason")
    private String reason;

    @Column(name = "status")
    private String status; // PENDING, ISSUED, COMPLETED
}
