# HRMS Architecture

## Recommended Style

Use a modular monolith first:

- one Spring Boot backend
- one React frontend
- one PostgreSQL database

This keeps delivery fast for the large number of modules and reduces integration overhead early on.

## Backend Domain Packages

- `mastersetup`
- `personalrecord`
- `transfer`
- `promotion`
- `attendance`
- `leave`
- `appraisal`
- `suspension`
- `increment`
- `reports`
- `shared`

Each domain should eventually contain:

- `controller`
- `service`
- `repository`
- `entity`
- `dto`
- `mapper`

## Frontend Feature Areas

- `dashboard`
- `master-setup`
- `personal-record`
- `transfer`
- `promotion`
- `attendance`
- `leave`
- `appraisal`
- `suspension`
- `increment`
- `reports`

## Suggested Delivery Sequence

1. Authentication and role management
2. Organogram and employee registration
3. Personal record workflows
4. Leave and attendance
5. Transfer and promotion
6. Suspension and increment
7. Reports and exports
