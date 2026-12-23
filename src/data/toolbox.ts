import type { Stage } from './stages';

export const toolbox: { group: string; stage: Stage; tools: string[] }[] = [
  { group: 'Cloud', stage: 'operate', tools: ['Microsoft Azure', 'AWS', 'Google Cloud'] },
  { group: 'Infrastructure as code', stage: 'code', tools: ['Bicep', 'Terraform', 'ARM templates', 'CloudFormation', 'Ansible'] },
  { group: 'CI/CD and GitOps', stage: 'deploy', tools: ['Azure DevOps', 'GitHub Actions', 'Jenkins', 'GitLab CI', 'Argo CD'] },
  { group: 'Containers', stage: 'build', tools: ['Docker', 'Kubernetes', 'AKS', 'Helm'] },
  { group: 'Monitoring', stage: 'monitor', tools: ['Prometheus', 'Grafana', 'Datadog', 'ELK Stack', 'Azure Monitor', 'CloudWatch'] },
  { group: 'Data', stage: 'operate', tools: ['Data Factory', 'Databricks', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { group: 'Scripting and systems', stage: 'code', tools: ['Python', 'Bash', 'PowerShell', 'Linux', 'Nginx'] },
];
