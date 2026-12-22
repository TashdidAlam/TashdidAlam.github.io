export const projects = [
  {
    title: 'AWS DevSecOps pipeline',
    text: 'A web app goes from pull request to production on AWS through automatic security checks. The image is built once, scanned and signed, then staging and production run that same image. GitHub logs in to AWS without stored keys, and Terraform creates and removes the whole environment.',
    note: 'Tested live in AWS with six bad changes. Each one was stopped.',
    tools: ['AWS', 'Terraform', 'GitHub Actions', 'ECS Fargate', 'CodeQL', 'Cosign', 'OWASP ZAP'],
    url: 'https://github.com/TashdidAlam/platform-app',
    diagram: 'devsecops',
  },
  {
    title: 'Azure hub-spoke secure workload',
    text: 'A private Azure platform in modular Bicep. App Service, Azure SQL, Data Factory and Databricks sit behind Private Endpoints, and the hub holds Bastion, Firewall and private DNS. An Azure DevOps pipeline lints the code, previews changes with What-If, and deploys to dev, staging and production.',
    note: 'Tested live in Azure, then torn down to keep the bill happy.',
    tools: ['Bicep', 'Azure DevOps', 'Private Endpoints', 'Azure Policy', 'PowerShell'],
    url: 'https://github.com/TashdidAlam/azure-hub-spoke-bicep/tree/main/azure-secure-workload',
    diagram: 'hub-spoke',
  },
  {
    title: 'SecureFin GitOps',
    text: 'GitOps for a sample fintech app on AKS. One Helm chart serves dev, staging and production, and Argo CD syncs each environment and corrects drift by itself. GitHub Actions checks every pull request.',
    note: 'Tested live in Azure, then torn down.',
    tools: ['Argo CD', 'Helm', 'AKS', 'GitHub Actions'],
    url: 'https://github.com/TashdidAlam/secureFin-gitops',
    diagram: 'gitops',
  },
  {
    title: 'KodeKloud Engineer tasks',
    text: 'Written solutions to 150+ hands-on tasks, including tasks from the 100 Days of DevOps challenge.',
    note: '',
    tools: ['Linux', 'Kubernetes', 'Docker', 'Ansible', 'Jenkins', 'Terraform'],
    url: 'https://github.com/TashdidAlam/kodekloud_engineer_tasks',
    diagram: 'tasks',
  },
];
