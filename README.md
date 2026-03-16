
# Node.js Kubernetes Production Platform

Production-ready demo architecture:

- Node.js API (Express)
- Docker
- GitHub Actions CI
- Container Registry
- Kubernetes Deployments
- 3 environments (dev / staging / prod)
- ArgoCD GitOps
- Horizontal Pod Autoscaler (HPA)
- Prometheus + Grafana monitoring

## Architecture

Developer → GitHub → GitHub Actions → Docker Registry → ArgoCD → Kubernetes

## Run locally

```bash
cd api
npm install
node src/index.js
```

## Build container

```bash
docker build -t node-api .
```

## Deploy

Apply manifests:

```bash
kubectl apply -k k8s/overlays/dev
```

ArgoCD will manage staging and prod from Git.
