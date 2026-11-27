# ShopSphere — Project 10: Designing a Cloud Platform for Flash-Sale Traffic

## 1. Project Overview

ShopSphere is a synthetic e-commerce application developed to demonstrate cloud platform concepts for handling flash-sale traffic.

The project focuses on application deployment, traffic simulation, availability, scalability concepts, API security, monitoring, logging, and backup/recovery testing.

This project uses synthetic products and order data.

## 2. Architecture

The project includes the following components:

- Customer Layer: Web-based storefront.
- Application Access: HTTP-based application access.
- Traffic Management: Cloud Run emulator deployment and traffic testing.
- Application Layer: Node.js and Express backend.
- Data Layer: In-memory product inventory and order data.
- Security: API-key-based access control for order endpoints.
- Monitoring: HTTP request logging and response-time recording.
- Backup and Recovery: File-based backup and restoration demonstration.

See `docs/architecture.md` for the architecture documentation.

## 3. Technology Stack

- Node.js
- Express.js
- Docker
- Floci GCP emulator
- Cloud Run emulator
- Google Cloud SDK
- HTML
- CSS
- JavaScript

## 4. Application Features

- Synthetic product catalog.
- Product API endpoints.
- Order creation and retrieval APIs.
- Inventory reduction during order creation.
- Order endpoint API-key protection.
- HTTP request logging.
- Docker container deployment.
- Cloud Run emulator deployment.
- Synthetic traffic testing.
- Response-time measurement.
- Backup and recovery exercise.

## 5. API Endpoints

### Health

`GET /healthz`

Checks application availability.

### Application information

`GET /api`

### Products

`GET /api/products`

`GET /api/products/:id`

### Orders

`GET /api/orders`

`GET /api/orders/:id`

`POST /api/orders`

Order endpoints require the `x-api-key` HTTP header.

## 6. Security

Order-related endpoints are protected using an API key configured through the `SHOPSPHERE_API_KEY` environment variable.

Requests without a valid API key are rejected.

Security testing demonstrated:

- Unauthorized access rejection.
- Authorized order retrieval.
- Authorized order creation.

See `evidence/security-access-test.txt`.

This is a demonstration-level security implementation and is not a production authentication system.

## 7. Container Deployment

The backend is containerized using Docker.

The Docker image used for the security testing exercise is:

`shopsphere:secure`

The container was tested locally on port 8083.

## 8. Cloud Deployment Demonstration

The application was deployed and tested using the Floci Google Cloud emulator environment.

Cloud Run emulator service:

`shopsphere`

Revision:

`shopsphere-00002`

The deployment exercise verified service readiness, application endpoints, and synthetic order operations.

This is an emulator deployment, not a production Google Cloud deployment.

See:

- `evidence/cloudrun-deployment-test.txt`
- `evidence/cloudrun-order-test.txt`

## 9. Traffic and Performance Testing

Synthetic requests were tested against the application.

Load testing exercises included:

- 100 requests
- 500 requests
- 1,000 requests

The combined test summary records 1,600 synthetic requests with zero failures reported during the exercises.

Response-time testing recorded the following results for 100 requests using 10 workers:

- Average: 37.23 ms
- Minimum: 17.03 ms
- Maximum: 74.61 ms
- Median: 33.08 ms
- 95th percentile: 72.22 ms

These measurements are from the local emulator environment and are not production performance benchmarks.

See the traffic and response-time evidence files in `evidence/`.

## 10. Monitoring and Logging

The backend records HTTP request information including:

- Timestamp
- HTTP method
- Request path
- HTTP response status
- Request processing time

The logging functionality was verified through Docker container logs.

See `evidence/monitoring-logs.txt`.

This is local application logging, not Google Cloud Monitoring.

## 11. Backup and Recovery

A synthetic order-data backup was created and verified.

The recovery exercise included:

1. Creating synthetic order data.
2. Creating a backup file.
3. Creating a working copy.
4. Simulating loss of the working copy.
5. Restoring the working copy from the backup.
6. Verifying file integrity using `cmp`.

The recovery test passed.

See `evidence/backup-recovery-test.txt`.

## 12. Testing

The project includes evidence for:

- Service availability and readiness.
- Product API testing.
- Order API testing.
- Docker deployment.
- Cloud Run emulator deployment.
- Synthetic traffic testing.
- Response-time testing.
- Security and access-control testing.
- Monitoring and logging.
- Backup and recovery.

See `evidence/test-matrix.txt` for the consolidated test matrix.

## 13. Project Limitations

- Application orders and inventory are stored in memory.
- The Cloud Run deployment is performed using a local emulator.
- No actual production Google Cloud deployment was performed.
- The load tests are synthetic.
- Security is implemented using a demonstration API-key mechanism.
- Logging is local application logging.
- Backup and recovery are demonstrated through local file operations.
- No persistent production database or automated cloud backup is implemented.

## 14. Project Documentation and Evidence

- `docs/architecture.md` — Architecture documentation.
- `docs/project-assessment-report.md` — Project assessment report.
- `evidence/` — Testing and verification evidence.
- `backups/` — Synthetic backup data.
- `tests/` — API testing scripts.
- `src/` — Application source code.

## 15. Conclusion

ShopSphere demonstrates a containerized synthetic e-commerce application, Cloud Run emulator deployment, traffic testing, API security, monitoring and logging, and backup/recovery validation.

The project provides a documented practical demonstration of cloud platform concepts relevant to flash-sale traffic scenarios.
