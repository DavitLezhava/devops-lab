# DevOps Lab — Docker & Kubernetes Intensive

A hands-on, 7-day production-style DevOps project built to revise and master **Docker**, **Docker Compose**, **CI/CD security scanning**, **Kubernetes**, and **Helm** using a multi-service JavaScript stack.

## Architecture

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | Next.js | Dashboard & UI |
| **Backend API** | Node.js + Express | REST API & `/healthz` probes |
| **Background Worker** | Node.js | Processes jobs from Redis |
| **Database** | PostgreSQL | Persistent data storage |
| **Cache / Queue** | Redis | Job queue & caching |
| **Containerization** | Docker & Compose | Multi-stage builds, non-root, hardening |
| **Orchestration** | Kubernetes & Helm | StatefulSets, Ingress, NetworkPolicies, HPA |

## Repository Structure

```text
devops-lab/
├── services/
│   ├── api/                 # Express API (Dockerfile + .dockerignore)
│   ├── worker/              # Node.js Redis worker
│   └── web/                 # Next.js frontend
├── docker/
│   ├── compose.dev.yml      # Local development stack
│   └── compose.prod.yml     # Hardened production stack
├── k8s/
│   ├── base/                # Deployments, Services, ConfigMaps, Secrets
│   ├── storage/             # StatefulSet & PVC for PostgreSQL
│   ├── ingress/             # Ingress rules & NetworkPolicies
│   └── helm/                # Packaged Helm chart
├── .github/workflows/       # CI: Build, Trivy scan, 
├── README.md
└── .gitignore
