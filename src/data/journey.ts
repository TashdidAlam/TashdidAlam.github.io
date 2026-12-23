import type { Stage } from './stages';

export const journey: { role: string; company: string; period: string; stage: Stage; text: string; awards?: string[] }[] = [
  {
    role: 'Azure Automation Engineer',
    company: 'BRAC IT',
    period: 'May 2026 - Present',
    stage: 'code',
    text: 'Automating Azure with Bicep, Python and Azure DevOps pipelines, and supporting Data Factory, Databricks and Data Lake environments. Cut client cloud costs by 10-15%.',
  },
  {
    role: 'Senior DevOps & Cloud Engineer',
    company: 'BJIT Ltd',
    period: 'Aug 2023 - Apr 2026',
    stage: 'deploy',
    text: 'Led a team of infrastructure engineers, built CI/CD pipelines and infrastructure as code on AWS and Azure, and cut client cloud costs by 20-30%.',
    awards: [
      'Best Performer of the Year, 2024-2025',
      'Service Delivery Excellence Award, Q1 2024-2025',
      'Best Performer Award, Q4 2023-2024',
    ],
  },
  {
    role: 'Trainee DevOps & Cloud Engineer',
    company: 'BJIT Academy',
    period: 'Apr 2023 - Jul 2023',
    stage: 'build',
    text: 'Managed AWS environments, built Jenkins pipelines, and set up monitoring with Prometheus and Grafana.',
  },
  {
    role: 'SQA Intern',
    company: 'a1qa',
    period: 'Jan 2023 - Mar 2023',
    stage: 'test',
    text: 'Tested web and mobile apps by hand and with Selenium, and tracked bugs in Jira.',
  },
  {
    role: 'Network Engineering Intern',
    company: 'BRACNet',
    period: 'Sep 2022 - Dec 2022',
    stage: 'monitor',
    text: 'Helped senior engineers monitor and troubleshoot the network.',
  },
  {
    role: 'B.Sc. in Electronics & Communication Engineering',
    company: 'Hajee Mohammad Danesh Science & Technology University',
    period: '2022',
    stage: 'plan',
    text: '',
  },
];
