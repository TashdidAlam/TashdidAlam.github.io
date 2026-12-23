export const stages = [
  { id: 'plan', name: 'Plan', tools: ['Bicep What-If', 'Terraform plan', 'Azure Policy', 'Checkov', 'Jira'] },
  { id: 'code', name: 'Code', tools: ['Bicep', 'Terraform', 'CloudFormation', 'Ansible', 'Python', 'PowerShell', 'Bash'] },
  { id: 'build', name: 'Build', tools: ['Docker', 'GitHub Actions', 'Jenkins', 'GitLab CI', 'Grype'] },
  { id: 'test', name: 'Test', tools: ['pytest', 'Selenium', 'CodeQL', 'Gitleaks', 'OWASP ZAP'] },
  { id: 'release', name: 'Release', tools: ['Helm', 'Cosign', 'Amazon ECR', 'Argo Rollouts'] },
  { id: 'deploy', name: 'Deploy', tools: ['Azure DevOps', 'Argo CD', 'Kubernetes', 'AKS', 'ECS Fargate'] },
  { id: 'operate', name: 'Operate', tools: ['Data Factory', 'Databricks', 'Linux', 'Nginx', 'AWS Cost Explorer'] },
  { id: 'monitor', name: 'Monitor', tools: ['Prometheus', 'Grafana', 'Datadog', 'ELK Stack', 'Azure Monitor', 'CloudWatch'] },
] as const;

export type Stage = (typeof stages)[number]['id'];
export const stageName = (id: Stage) => stages.find((s) => s.id === id)!.name;
