# HRMS Platform

Starter project for an HRMS application using Spring Boot, React, and PostgreSQL.

## Structure

- `backend` - Spring Boot API for masters, HR workflows, and reports
- `frontend` - React app with module navigation and starter pages
- `docs` - domain map, implementation roadmap, and setup notes

## Proposed Domains

- Master/Setup
- Personal Record
- Transfer
- Promotion
- Attendance
- Leave
- Performance Appraisal
- Suspension
- Increment
- Reports

## Local Run Plan

### Backend

1. Install Java 17 and Maven, or add Maven Wrapper.
2. Create PostgreSQL database `hrms_platform`.
3. Update datasource settings in `backend/src/main/resources/application.yml`.
4. Start the API with `mvn spring-boot:run`.

### Frontend

1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Notes

- This starter keeps the codebase modular without prematurely splitting into many microservices.
- A modular monolith is the fastest path for the module set you shared, and it can still be broken into services later if scale requires it.
