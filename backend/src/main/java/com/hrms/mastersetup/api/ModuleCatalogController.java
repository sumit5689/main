package com.hrms.mastersetup.api;

import com.hrms.mastersetup.dto.ModuleGroupDto;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/modules")
public class ModuleCatalogController {

    @GetMapping
    public List<ModuleGroupDto> getModules() {
        return List.of(
            new ModuleGroupDto("Master / Setup", List.of(
                "Personal Record Master",
                "System Data Master",
                "Transfer Data Master",
                "Transfer Reason Master",
                "Class of Transportation Master",
                "Measuring Unit Master",
                "Mode of Transportation Master",
                "Order Subject Master",
                "Organogram Master",
                "Process Field Master",
                "Process Field Value Master",
                "Process Master",
                "Role Management Master",
                "Type of Transportation Master",
                "Holiday Master",
                "Leave Club Type Master",
                "Leave Configuration Master",
                "Leave Master",
                "Complaint Category",
                "Complaint Source",
                "Reason Master",
                "Shift Master"
            )),
            new ModuleGroupDto("HR Personal Record", List.of(
                "Desk Validation",
                "Employee Desk",
                "Employee Registration",
                "HR Desk",
                "Status Change and Extension",
                "Status Change and Extension Validation",
                "Validation Personal Record"
            )),
            new ModuleGroupDto("HR Transfer", List.of(
                "Transfer Order Detail",
                "Transfer Order Detail Validation",
                "Transfer Request HR",
                "Transfer Request Recommendation HOD",
                "Transfer Request Employee Specific"
            )),
            new ModuleGroupDto("HR Promotion", List.of(
                "Promotion Due List",
                "Promotion Order Details",
                "Promotion Order Detail Validation",
                "Promotion Order Validation"
            )),
            new ModuleGroupDto("Attendance", List.of(
                "Attendance Record",
                "Attendance Record Employee"
            )),
            new ModuleGroupDto("Leave", List.of(
                "Leave Authorization",
                "Leave Cancellation",
                "Leave Cancellation Authorization",
                "Leave Cancellation Employee",
                "Leave Credit",
                "Leave Credit Employee Wise",
                "Leave Desk"
            )),
            new ModuleGroupDto("Performance Appraisal", List.of(
                "Monthly Performance Appraisal",
                "Fill Performance Appraisal",
                "Performance Initialization and Completion by HR"
            )),
            new ModuleGroupDto("Global", List.of(
                "Order Details",
                "Order Details Process Wise",
                "Organogram",
                "Role Management"
            )),
            new ModuleGroupDto("Suspension", List.of(
                "Revocation Detail",
                "Revocation Detail Validation",
                "Suspension Extension",
                "Suspension Extension Validation",
                "Suspension Order Detail",
                "Suspension Order Detail Validation"
            )),
            new ModuleGroupDto("Increment", List.of(
                "Increment Employee Specific",
                "Increment EOC",
                "Increment EOC Validation",
                "Increment EOS",
                "Increment EOS Validation"
            )),
            new ModuleGroupDto("Reports", List.of(
                "Leave Report",
                "Office Orders",
                "Personal Records Employee Wise Report",
                "Transfer Report",
                "Increment Report",
                "Promotion Report",
                "Suspension Report",
                "Attendance Report",
                "Performance Appraisal Report",
                "Employee Performance Report"
            ))
        );
    }
}
