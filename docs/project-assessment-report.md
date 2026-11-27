# ShopSphere
## Project 10 - Designing a Cloud Platform for Flash-Sale Traffic

Date: 27 November 2026

---

## 1. Project Overview

ShopSphere is a synthetic e-commerce demonstration project
designed to explore how a cloud-oriented application can
handle flash-sale traffic, API requests, order processing,
security, monitoring and recovery exercises.

The project demonstrates containerization, a Cloud Run
emulator deployment, simulated traffic testing, API
security, request logging and file-based recovery.

All test data is synthetic.

## 2. Problem Statement

E-commerce platforms may experience sudden increases in
traffic during flash sales. Such traffic can challenge
application availability, performance, order processing,
security and operational monitoring.

This project demonstrates a small e-commerce application
and a series of controlled exercises covering these
cloud-platform concerns.

## 3. Architecture

The project follows the documented layered architecture:

- Customer Layer: Synthetic customer interaction with
  the e-commerce interface.
- Application Access: HTTP access to the application
  and API endpoints.
- Traffic Management: Cloud Run emulator deployment
  used to demonstrate a cloud deployment workflow.
- Application Layer: Node.js and Express backend
  handling products, orders and API validation.
- Data Layer: In-memory product, inventory and order
  data in the application.
- Security: API-key-based protection for order endpoints.
- Monitoring: Request logging with timestamps,
  endpoints, HTTP status codes and durations.
- Backup and Recovery: File-based synthetic backup
  and restore verification.

The architecture is documented separately in
docs/architecture.md.

## 4. Implementation

### Application

- Node.js backend using Express.
- Synthetic product catalog.
- Order creation and retrieval APIs.
- Order total calculation.
- Inventory reduction following order creation.
- Validation and error handling.
- Health endpoint.

### Containerization

- Docker image built for the application.
- Containerized application tested locally.
- Docker port mapping used during local testing.

### Cloud Deployment Demonstration

- Floci GCP emulator used for the Cloud Run exercise.
- Cloud Run mock service named shopsphere.
- Revision shopsphere-00002 verified as ready.
- 100% traffic assigned to the demonstrated revision.

This is an emulator deployment, not a production
Google Cloud deployment.

## 5. Traffic and Performance Testing

Synthetic request exercises were conducted against
the emulator environment.

Evidence includes:

- cloudrun-load-test-summary.txt
- cloudrun-load-test-500.txt
- cloudrun-load-test-1000.txt
- cloudrun-response-times.txt
- cloudrun-response-time-summary.txt

The response-time exercise recorded measurements
for 100 requests using 10 workers.

Recorded measurements:

- Average: 37.23 ms
- Minimum: 17.03 ms
- Maximum: 74.61 ms
- Median: 33.08 ms
- P95: 72.22 ms

These measurements are specific to the test environment
and are not production performance guarantees.

## 6. Security and Access Control

The order API uses an API-key authentication mechanism.

The security exercise verified:

- An order API request without a key was rejected.
- An authenticated request was accepted.
- Authenticated synthetic order creation succeeded.

Evidence:
evidence/security-access-test.txt

This is a demonstration of application-level access
control and is not a complete production security model.

## 7. Monitoring and Logging

Request logs record:

- Timestamp
- HTTP method
- Endpoint
- HTTP status code
- Request duration

Docker logs were inspected to verify that requests
and responses were recorded.

Evidence:
evidence/monitoring-logs.txt

The demonstration uses local Docker logging and does
not represent Google Cloud Monitoring integration.

## 8. Backup and Recovery

A synthetic order was exported from the secured
order API to a backup file.

A temporary working copy was deleted to simulate
controlled file loss.

The working copy was restored from the preserved
backup and compared using the cmp command.

The comparison confirmed that the restored file
was byte-for-byte identical to the backup.

Evidence:
evidence/backup-recovery-test.txt

This exercise demonstrates file-level recovery,
not persistent database recovery.

## 9. Test Summary

The consolidated test matrix documents the following
test categories:

1. Service availability and readiness.
2. API and product catalog functionality.
3. Customer order journey and order API.
4. Flash-sale traffic simulation.
5. Performance and response-time test.
6. Access control and security.
7. Monitoring and logging.
8. Backup and recovery.

Evidence:
evidence/test-matrix.txt

## 10. Limitations

- The application uses in-memory orders and inventory.
- Data is not persisted through a production database.
- Cloud Run was demonstrated through a local emulator.
- No verified production Google Cloud deployment exists.
- Traffic results are limited to the test environment.
- Logging is local Docker logging.
- Recovery was demonstrated through a file-based exercise.
- API-key authentication is a demonstration mechanism
  and is not intended as a production identity system.

## 11. Conclusion

ShopSphere demonstrates a containerized synthetic
e-commerce application and controlled exercises covering
availability, API functionality, flash-sale traffic,
performance measurement, access control, monitoring,
logging and backup/recovery.

The exercises provide evidence of the implementation
and testing activities completed within the local
Docker and Floci Cloud Run emulator environments.

The project is a learning and demonstration platform.
It does not claim production cloud deployment or
production-grade scalability and reliability.
