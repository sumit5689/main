package com.hrms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "master_organogram")
@Getter
@Setter
public class OrganogramMaster extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "department_name", nullable = false, unique = true)
    private String departmentName;

    @Column(name = "department_code", nullable = false, unique = true)
    private String departmentCode;

    @Column(name = "parent_department_id")
    private Long parentDepartmentId;
    
    @Column(name = "manager_id")
    private Long managerId; // Points to Employee ID eventually

    @Column(name = "description")
    private String description;
}
