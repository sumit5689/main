package com.hrms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "master_process")
@Getter
@Setter
public class ProcessMaster extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "process_name", nullable = false, unique = true)
    private String processName;

    @Column(name = "process_code", nullable = false, unique = true)
    private String processCode;

    @Column(name = "description")
    private String description;

    @Column(name = "owner_role_id")
    private Long ownerRoleId; // Points to RoleMaster
}
