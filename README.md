# CloudShield

### Cloud-Native Security Dashboard

CloudShield is a cloud-native security proof of concept
that demonstrates container vulnerability detection,
security remediation, Kubernetes deployment, application
validation and interactive security reporting.

## Live Demo

https://adityaraghava25.github.io/cloudshield/

## Project Objective

The objective of CloudShield is to demonstrate how
container security findings can be identified, analysed,
remediated and presented through a user-friendly
security dashboard.

## Problem Statement

Containerised applications may contain vulnerable
operating system packages and software dependencies.

Raw security scan reports can be difficult to interpret
for users without specialised cybersecurity knowledge.

CloudShield simplifies this process by presenting
security findings, severity classifications, remediation
results and workload information in a single dashboard.

## Key Features

- Container vulnerability assessment using Trivy
- Severity-based vulnerability classification
- Docker image remediation
- Kubernetes workload deployment
- Before-and-after security comparison
- Interactive vulnerability search
- Severity-based filtering
- Scan snapshot selection
- Workload inventory
- JSON security report access
- Responsive dashboard design
- Public website hosting

## Security Assessment Results

| Metric | Before | After |
|---|---:|---:|
| Critical findings | 0 | 0 |
| High findings | 13 | 0 |
| Medium findings | 11 | 0 |
| Low findings | 9 | 0 |
| Total findings | 33 | 0 |

Operating system packages scanned: 72

Reduction in detected findings: 100%

Assessment date: December 4, 2026

These results represent the scope of the recorded
Trivy vulnerability scans. Zero detected findings
does not guarantee complete application security.

## Technology Stack

| Technology | Purpose |
|---|---|
| Docker | Container image management |
| Kubernetes | Container orchestration |
| Minikube | Kubernetes test environment |
| Trivy | Vulnerability scanning |
| NGINX | Sample containerised application |
| HTML | Dashboard structure |
| CSS | Dashboard styling |
| JavaScript | Data processing and interactivity |
| JSON | Security report format |
| Python | Development HTTP server |
| Git | Version control |
| GitHub | Source code management |
| GitHub Codespaces | Cloud development environment |
| GitHub Actions | Website deployment workflow |
| GitHub Pages | Static website hosting |

## System Architecture

Docker Image
    |
    v
Trivy Vulnerability Scan
    |
    v
Baseline JSON Report
    |
    v
Docker Image Remediation
    |
    v
Patched Image and Rescan
    |
    +----> Kubernetes Deployment
    |
    +----> Patched JSON Report
                |
                v
        CloudShield Dashboard
                |
                v
           GitHub Pages

## Security Remediation Workflow

1. Deploy the original NGINX Alpine container.
2. Scan the original container image using Trivy.
3. Identify vulnerable packages and fixed versions.
4. Save the baseline vulnerability report.
5. Build a patched image using a Dockerfile.
6. Upgrade operating system packages.
7. Rescan the patched image.
8. Save the remediation scan report.
9. Load the patched image into Minikube.
10. Update the Kubernetes deployment.
11. Validate application availability.
12. Visualise the results through CloudShield.

## Kubernetes Workload

- Deployment: cloudshield-test
- Service: cloudshield-test
- Patched image: cloudshield-nginx:patched
- Service type: ClusterIP
- Application port: 80
- Verified workload status: 1/1 Ready
- Verified HTTP response: 200 OK

Workload information represents a verified deployment
snapshot, not a live Kubernetes connection.

## Testing Results

| Testing Category | Passed | Total |
|---|---:|---:|
| Container and Kubernetes validation | 10 | 10 |
| Vulnerability inventory testing | 8 | 8 |
| Dashboard functional testing | 7 | 7 |
| Public deployment testing | 7 | 7 |
| Total | 32 | 32 |

All recorded test cases passed during project validation.

These tests do not represent comprehensive security,
performance or production-readiness testing.

## Repository Structure

    cloudshield/
    |
    |-- dashboard/
    |   |-- index.html
    |   |-- style.css
    |   |-- script.js
    |
    |-- kubernetes/
    |   |-- deployment.yaml
    |   |-- service.yaml
    |
    |-- reports/
    |   |-- nginx-before.json
    |   |-- nginx-after.json
    |
    |-- security/
    |   |-- Dockerfile
    |
    |-- index.html
    |-- .nojekyll
    |-- README.md

## Run the Dashboard

Clone the repository:

    git clone https://github.com/AdityaRaghava25/cloudshield.git

Navigate to the project:

    cd cloudshield

Start the development web server:

    python3 -m http.server 8000

Open:

    http://localhost:8000/dashboard/

In GitHub Codespaces, use the forwarded port URL.

The dashboard does not require Docker or Kubernetes
to be running because it processes saved JSON reports.

## Project Scope and Limitations

CloudShield is an educational security proof of concept.

The current version:

- Visualises previously generated security scan reports.
- Displays verified workload snapshots.
- Does not perform continuous vulnerability scanning.
- Does not provide runtime threat detection.
- Does not enforce Kubernetes security policies.
- Does not include authentication or role-based access.
- Is not intended for production security operations.

## Future Roadmap

- Automated vulnerability scanning
- CI/CD security integration
- Live Kubernetes API integration
- Backend API development
- Persistent security findings database
- Role-based access control
- Security notifications
- Vulnerability prioritisation
- Kubernetes security policy integration
- Multi-cluster workload visibility

## Learning Outcomes

This project provided practical exposure to:

- Cloud-native application architecture
- Container security
- Vulnerability management
- Kubernetes fundamentals
- Security remediation
- Functional and regression testing
- Frontend development
- Security data visualisation
- Git-based development workflows
- Static website deployment

## Project Type

Independent learning and portfolio project.

CloudShield is not affiliated with any commercial
cybersecurity platform.

