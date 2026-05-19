package com.hrms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDate;

@Entity
@Table(name = "hr_performance_appraisal")
@Getter
@Setter
public class PerformanceAppraisal extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "review_period_start")
    private LocalDate reviewPeriodStart;

    @Column(name = "review_period_end")
    private LocalDate reviewPeriodEnd;

    @Column(name = "self_rating")
    private Integer selfRating; // 1-5 scale
    
    @Column(name = "manager_rating")
    private Integer managerRating; // 1-5 scale

    @Column(name = "self_comments")
    private String selfComments;

    @Column(name = "manager_comments")
    private String managerComments;

    @Column(name = "status")
    private String status; // INITIALIZED, SELF_FILLED, COMPLETED
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewer_id")
    private Employee reviewer;
}
