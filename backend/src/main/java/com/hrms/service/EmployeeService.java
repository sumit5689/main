package com.hrms.service;

import com.hrms.model.Employee;
import com.hrms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Optional<Employee> getEmployeeById(Long id) {
        return employeeRepository.findById(id);
    }
    
    public Optional<Employee> getEmployeeByCode(String code) {
        return employeeRepository.findByEmployeeCode(code);
    }

    public Employee createEmployee(Employee employee) {
        // Here we could add logic to auto-generate employeeCode
        employee.setEmploymentStatus("ACTIVE");
        return employeeRepository.save(employee);
    }

    public Employee updateEmployee(Long id, Employee employeeDetails) {
        return employeeRepository.findById(id).map(emp -> {
            emp.setFirstName(employeeDetails.getFirstName());
            emp.setLastName(employeeDetails.getLastName());
            emp.setEmail(employeeDetails.getEmail());
            emp.setPhoneNumber(employeeDetails.getPhoneNumber());
            emp.setDepartment(employeeDetails.getDepartment());
            emp.setRole(employeeDetails.getRole());
            emp.setEmploymentStatus(employeeDetails.getEmploymentStatus());
            return employeeRepository.save(emp);
        }).orElseThrow(() -> new RuntimeException("Employee not found"));
    }
}
