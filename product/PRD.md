# CloudShield - Product Requirements Document

## 1. Document Information

- Product: CloudShield
- Version: 1.0
- Date: December 4, 2026
- Product stage: Functional proof of concept
- Status: MVP implemented

## 2. Executive Summary

CloudShield is a cloud-native security reporting
proof of concept designed to simplify container
vulnerability analysis and remediation reporting.

It converts raw Trivy JSON reports into an
interactive dashboard that presents security
findings, severity classifications, remediation
results and verified workload information.

## 3. Product Vision

Make container security findings understandable,
actionable and accessible to technical teams
and security stakeholders.

## 4. Problem Statement

Container images may contain vulnerable operating
system packages and software dependencies.

Security scanning tools can produce extensive
technical reports that require manual analysis.

Teams need a simpler way to identify findings,
understand their severity and verify remediation.

## 5. Product Goals

- Simplify vulnerability analysis.
- Improve visibility into security findings.
- Support severity-based prioritisation.
- Demonstrate measurable remediation outcomes.
- Present application validation information.
- Reduce the complexity of interpreting scan reports.

## 6. Target Users

### Security Engineer

Goal:
Identify vulnerabilities and verify remediation.

Pain points:
- Large security reports.
- Manual vulnerability classification.
- Difficulty comparing scan results.

### DevOps Engineer

Goal:
Deploy secure and functional applications.

Pain points:
- Vulnerable container dependencies.
- Potential application failures after remediation.
- Limited visibility into security results.

### Security Manager

Goal:
Understand security posture and remediation progress.

Pain points:
- Complex technical reports.
- Difficulty communicating findings.
- Limited consolidated security visibility.

These personas are hypothetical and require
validation through customer research.

## 7. User Stories

### US-001: Security Overview

As a security engineer, I want to view vulnerability
counts so that I can understand the scan results.

### US-002: Severity Filtering

As a security engineer, I want to filter findings
by severity so that I can prioritise high-risk issues.

### US-003: Vulnerability Search

As a DevOps engineer, I want to search by package
name or CVE so that I can investigate specific findings.

### US-004: Remediation Comparison

As a security manager, I want to compare baseline
and patched scans so that I can assess remediation.

### US-005: Workload Inventory

As a DevOps engineer, I want to view verified
workload information so that I can understand
the deployment status at the time of validation.

### US-006: Security Reports

As a security engineer, I want access to original
scan reports so that I can investigate technical details.

### US-007: Public Accessibility

As a stakeholder, I want to access the demonstration
website without installing additional software.

## 8. Functional Requirements

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-001 | Load baseline JSON report | Must | Implemented |
| FR-002 | Load patched JSON report | Must | Implemented |
| FR-003 | Calculate vulnerability counts | Must | Implemented |
| FR-004 | Display severity distribution | Must | Implemented |
| FR-005 | Compare remediation results | Must | Implemented |
| FR-006 | Search vulnerability findings | Must | Implemented |
| FR-007 | Filter by severity | Must | Implemented |
| FR-008 | Select scan snapshot | Must | Implemented |
| FR-009 | Display workload snapshot | Should | Implemented |
| FR-010 | Provide report access | Should | Implemented |
| FR-011 | Provide public demonstration | Should | Implemented |
| FR-012 | Automated security scanning | Could | Planned |
| FR-013 | Live Kubernetes integration | Could | Planned |
| FR-014 | Authentication and RBAC | Could | Planned |

## 9. Non-Functional Requirements

- Clear and understandable interface.
- Lightweight frontend implementation.
- Responsive layout design.
- Graceful handling of report loading errors.
- Consistent vulnerability data presentation.
- Maintainable source code.
- Clear communication of product limitations.

Production performance, accessibility and
comprehensive security testing remain future work.

## 10. MVP Scope

The MVP includes:

- Security overview dashboard.
- Baseline and patched scan reports.
- Vulnerability severity charts.
- Remediation comparison.
- Search and filtering.
- Verified workload inventory.
- Report access.
- Public demonstration website.

## 11. Out of Scope

The current MVP does not include:

- Continuous vulnerability scanning.
- Runtime threat detection.
- Automated remediation.
- Live Kubernetes monitoring.
- Multi-tenant architecture.
- Authentication or access control.
- Production security policy enforcement.
- Enterprise compliance reporting.

## 12. Acceptance Criteria

- Both JSON reports load successfully.
- Baseline scan displays 33 findings.
- Patched scan displays zero findings.
- Severity counts match the original reports.
- Search returns matching findings.
- Severity filters return correct results.
- Remediation comparison is calculated correctly.
- Workload snapshot is displayed.
- Public website opens without authentication.

The numerical criteria apply to the recorded
December 4, 2026 demonstration dataset.

## 13. MVP Validation Results

| Metric | Result |
|---|---:|
| Baseline findings | 33 |
| Remaining findings | 0 |
| Reduction in detected findings | 100% |
| Operating system packages scanned | 72 |
| Recorded functional tests passed | 32/32 |

These are technical demonstration results,
not validated commercial product metrics.

## 14. Proposed Product Success Metrics

Future product validation should measure:

- Time required to identify priority findings.
- Mean time to remediate vulnerabilities.
- Percentage of findings remediated.
- Scan completion success rate.
- Dashboard adoption and active users.
- User satisfaction.
- Task completion success rate.

Targets require customer research and baseline
measurements before formal commitment.

## 15. Risks and Dependencies

| Risk | Proposed Mitigation |
|---|---|
| Outdated vulnerability database | Regular database updates |
| False positives | Finding review and validation |
| Application regression | Post-remediation testing |
| Outdated scan snapshots | Display scan timestamps |
| Unauthorised report access | Authentication in future versions |
| Misinterpretation of zero findings | Clearly communicate scan scope |

Dependencies:

- Docker
- Kubernetes and Minikube
- Trivy vulnerability database
- GitHub repository
- GitHub Pages

## 16. Product Roadmap

### Phase 1: MVP - Completed

- Static security reporting dashboard.
- Container vulnerability scanning.
- Manual image remediation.
- Kubernetes deployment validation.
- Public demonstration website.

### Phase 2: Automation - Proposed

- Scheduled vulnerability scans.
- CI/CD integration.
- Automated report generation.
- Historical scan comparisons.

### Phase 3: Platform Integration - Proposed

- Backend API.
- Persistent database.
- Live Kubernetes integration.
- Authentication and role-based access.
- Security notifications.

### Phase 4: Enterprise Capabilities - Proposed

- Multi-cluster visibility.
- Security policy integration.
- Compliance reporting.
- Advanced risk prioritisation.
- Remediation workflow management.

Roadmap phases are conceptual and do not
represent committed delivery dates.

## 17. Product Assumptions

- Users benefit from consolidated security reports.
- Severity filtering supports initial prioritisation.
- Before-and-after comparisons help communicate
  remediation outcomes.
- Users require transparent scan timestamps.

These assumptions require customer validation.

## 18. Conclusion

CloudShield demonstrates the feasibility of
simplified container security reporting.

The current MVP establishes a foundation for
future automated security workflows.

CloudShield is an independent educational
portfolio project and is not a production-ready
cybersecurity platform.

