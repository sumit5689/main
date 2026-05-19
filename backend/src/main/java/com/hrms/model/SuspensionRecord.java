package com.hrms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Entity
@Table(name = "hr_suspension_record")
@Getter
@Setter
public class SuspensionRecord extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "suspension_date", nullable = false)
    private LocalDate suspensionDate;

    @Column(name = "reason", nullable = false)
    private String reason;
    
    @Column(name = "status")
    private String status; // ACTIVE, EXTENDED, REVOKED
    
    @Column(name = "revocation_date")
    private LocalDate revocationDate;

    @Column(name = "revocation_reason")
    private String revocationReason;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "authorized_by")
    private Employee authorizedBy;
}
