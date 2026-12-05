/** Content for Personal > Self intro, taken from the resume (Umamakesh.pdf). */

export interface Stat {
  value: string;
  label: string;
}
export interface Pillar {
  icon: string;
  title: string;
  text: string;
}
export interface Job {
  title: string;
  company: string;
  dates: string;
  highlights: string[];
}
export interface SkillGroup {
  group: string;
  items: string[];
}
export interface Credential {
  title: string;
  issuer: string;
  when: string;
}

export const PROFILE = {
  name: 'Umamakeshwaran R',
  role: 'Senior Application Specialist (SRE & DevOps Lead)',

  intro: [
    "I'm a DevOps Technology Lead with 17+ years of experience in DevOps, Site Reliability Engineering (SRE) and cloud architecture. I lead teams that design and run scalable, resilient Azure platforms for mission-critical financial and enterprise systems.",
    'My work centres on multi-zone Azure Kubernetes Service (AKS) clusters, CI/CD and DevSecOps frameworks, and the observability that keeps them honest: Azure Monitor, Application Insights, Log Analytics (KQL), Prometheus and Grafana.',
  ],

  quickFacts: [
    '17+ years in IT',
    'Azure Solutions Architect Expert',
    'Azure AI Solution certified',
    'Currently at EY',
    'India',
  ],

  stats: [
    { value: '99.9%', label: 'Platform uptime' },
    { value: '50%', label: 'Faster deployment cycles' },
    { value: '40%', label: 'Lower MTTR' },
    { value: '30-35%', label: 'Cloud cost savings' },
  ] as Stat[],

  pillars: [
    {
      icon: 'activity',
      title: 'Reliability engineering',
      text: 'SLA/SLO management, incident response, RCA and post-mortems. MTTR down 40% and production incidents down 60%, with DR drills meeting RTO under 30 minutes and RPO under 15 minutes.',
    },
    {
      icon: 'layers',
      title: 'Platform and delivery',
      text: 'Highly available AKS and EKS platforms across availability zones serving 50+ microservices at 99.9% SLA, with CI/CD on Azure DevOps and GitHub Actions and infrastructure as code in Terraform and Bicep.',
    },
    {
      icon: 'shield-check',
      title: 'Security and cost',
      text: 'DevSecOps gates with Checkmarx, Mend and Aqua Security cut critical vulnerabilities by 70% before release. FinOps budgets, alerts and rightsizing reduced monthly cloud spend by 30-35%.',
    },
  ] as Pillar[],

  experience: [
    {
      title: 'Senior Application Specialist (SRE & DevOps Lead)',
      company: 'EY',
      dates: 'Jun 2022 - Present',
      highlights: [
        'Lead DevOps and SRE initiatives in Agile and mentor cross-functional DevOps teams for enterprise cloud platforms, maintaining 99.9% uptime.',
        'Architect and operate multi-zone AKS and EKS platforms with auto-scaling for 50+ microservices.',
        'Cut deployment cycle time by 50% and improved release reliability by 45% with enterprise-grade CI/CD pipelines.',
        'Designed disaster recovery with automated failover testing, and drove FinOps for a 30-35% cut in monthly cloud spend.',
      ],
    },
    {
      title: 'Technical Lead (DevOps & Cloud Engineering)',
      company: 'Innova Solutions',
      dates: 'Sep 2019 - Jun 2022',
      highlights: [
        'Led the DevOps transformation for cloud-native healthcare platforms.',
        'Standardized CI/CD pipelines for automated testing, security scanning and deployment orchestration.',
        'Architected hybrid cloud solutions linking legacy on-premises systems with Azure, and moved monoliths to microservices with Docker, Kubernetes and OpenShift.',
      ],
    },
    {
      title: 'Senior Application Developer (Cloud & DevOps)',
      company: 'IBM India Pvt Ltd',
      dates: 'Nov 2016 - Sep 2019',
      highlights: [
        'Designed scalable cloud architectures for complex logistics and supply chain systems.',
        'Led cloud migrations from on-premises datacenters to Azure with zero-downtime transitions.',
        'Built CI/CD automation that raised deployment frequency and reduced manual errors.',
      ],
    },
  ] as Job[],

  skills: [
    {
      group: 'Cloud and containers',
      items: ['Microsoft Azure (primary)', 'AKS', 'Kubernetes', 'Docker', 'Hybrid and multi-cloud', 'AWS (working knowledge)'],
    },
    {
      group: 'CI/CD and IaC',
      items: ['Azure DevOps Pipelines', 'GitHub Actions', 'GitLab CI', 'Bitbucket Pipelines', 'Terraform', 'Bicep', 'Ansible', 'PowerShell DSC', 'AWS CloudFormation (working knowledge)'],
    },
    {
      group: 'Observability',
      items: ['Azure Monitor', 'Application Insights', 'Log Analytics', 'KQL', 'Prometheus', 'Grafana', 'Alerting strategy'],
    },
    {
      group: 'Security',
      items: ['Checkmarx', 'Mend', 'Aqua Security', 'Microsoft Entra ID', 'Key Vault', 'RBAC', 'Azure Policy', 'Zero Trust'],
    },
    {
      group: 'Scripting',
      items: ['PowerShell', 'Bash', 'Python', 'YAML'],
    },
    {
      group: 'Leadership and practices',
      items: ['DevOps and SRE team leadership', 'Technical mentoring', 'Incident management', 'SLA/SLO management', 'On-call', 'RCA and postmortems', 'Disaster recovery', 'FinOps', 'Release orchestration'],
    },
  ] as SkillGroup[],

  certifications: [
    {
      title: 'Microsoft Certified: Azure Solutions Architect Expert (AZ-305)',
      issuer: 'Microsoft',
      when: '',
    },
    {
      title: 'Microsoft Certified: Designing and Implementing a Microsoft Azure AI Solution',
      issuer: 'Microsoft',
      when: 'Jan 2025',
    },
  ] as Credential[],

  education: [
    { title: 'Master of Computer Applications', issuer: 'Anna University', when: 'Started Jan 2009' },
    { title: 'Bachelor of Computer Applications', issuer: 'Thiruvalluvar University', when: 'Started Jan 2006' },
  ] as Credential[],
};
