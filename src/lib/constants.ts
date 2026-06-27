import { SelectOption } from "@/types/ui";

export const TARGET_ROLES: SelectOption[] = [
  {
    label: "DevOps Engineer",
    value: "devops-engineer",
  },
  {
    label: "Senior DevOps Engineer",
    value: "senior-devops-engineer",
  },
  {
    label: "Platform Engineer",
    value: "platform-engineer",
  },
  {
    label: "Site Reliability Engineer",
    value: "site-reliability-engineer",
  },
  {
    label: "Cloud Engineer",
    value: "cloud-engineer",
  },
  {
    label: "Cloud Architect",
    value: "cloud-architect",
  },
  {
    label: "DevSecOps Engineer",
    value: "devsecops-engineer",
  },
  {
    label: "Kubernetes Administrator",
    value: "kubernetes-administrator",
  },
];

export const CLOUD_OPTIONS: SelectOption[] = [
  {
    label: "AWS",
    value: "aws",
  },
  {
    label: "Azure",
    value: "azure",
  },
  {
    label: "GCP",
    value: "gcp",
  },
  {
    label: "Oracle Cloud",
    value: "oracle-cloud",
  },
  {
    label: "OpenStack",
    value: "openstack",
  },
];

export const CICD_OPTIONS: SelectOption[] = [
  {
    label: "Jenkins",
    value: "jenkins",
  },
  {
    label: "GitHub Actions",
    value: "github-actions",
  },
  {
    label: "GitLab CI",
    value: "gitlab-ci",
  },
  {
    label: "CodePipeline",
    value: "codepipeline",
  },
  {
    label: "Azure DevOps",
    value: "azure-devops",
  },
  {
    label: "ArgoCD",
    value: "argocd",
  },
  {
    label: "Tekton",
    value: "tekton",
  },
];

export const IAC_OPTIONS: SelectOption[] = [
  {
    label: "Terraform",
    value: "terraform",
  },
  {
    label: "Ansible",
    value: "ansible",
  },
  {
    label: "CloudFormation",
    value: "cloudformation",
  },
  {
    label: "Pulumi",
    value: "pulumi",
  },
];

export const CONTAINER_OPTIONS: SelectOption[] = [
  {
    label: "Docker",
    value: "docker",
  },
  {
    label: "Kubernetes",
    value: "kubernetes",
  },
  {
    label: "Helm",
    value: "helm",
  },
  {
    label: "OpenShift",
    value: "openshift",
  },
  {
    label: "Podman",
    value: "podman",
  },
];

export const MONITORING_OPTIONS: SelectOption[] = [
  {
    label: "Prometheus",
    value: "prometheus",
  },
  {
    label: "Grafana",
    value: "grafana",
  },
  {
    label: "Kibana",
    value: "kibana",
  },
  {
    label: "ELK",
    value: "elk",
  },
  {
    label: "CloudWatch",
    value: "cloudwatch",
  },
  {
    label: "Datadog",
    value: "datadog",
  },
  {
    label: "New Relic",
    value: "new-relic",
  },
  {
    label: "Loki",
    value: "loki",
  },
];

export const INTERVIEW_GOALS: SelectOption[] = [
  {
    label: "Get a New Job",
    value: "new-job",
  },
  {
    label: "Prepare for Promotion",
    value: "promotion",
  },
  {
    label: "Switch to Cloud",
    value: "switch-to-cloud",
  },
  {
    label: "Practice Fundamentals",
    value: "practice",
  },
  {
    label: "FAANG Preparation",
    value: "faang",
  },
  {
    label: "Refresh Knowledge",
    value: "refresh",
  },
];

export const INTERVIEW_MODES: SelectOption[] = [
  {
    label: "Technical Screening",
    value: "technical-screening",
  },
  {
    label: "Senior Engineer Round",
    value: "senior-engineer",
  },
  {
    label: "System Design Round",
    value: "system-design",
  },
  {
    label: "Troubleshooting Round",
    value: "troubleshooting",
  },
  {
    label: "Behavioral Round",
    value: "behavioral",
  },
  {
    label: "Managerial / Leadership Round",
    value: "managerial",
  },
  {
    label: "Mixed Interview",
    value: "mixed",
  },
];

export const DIFFICULTY_OPTIONS: SelectOption[] = [
  {
    label: "Beginner",
    value: "beginner",
  },
  {
    label: "Intermediate",
    value: "intermediate",
  },
  {
    label: "Advanced",
    value: "advanced",
  },
  {
    label: "Expert",
    value: "expert",
  },
];

export const DURATION_OPTIONS: SelectOption[] = [
  {
    label: "15 Minutes",
    value: "15",
  },
  {
    label: "30 Minutes",
    value: "30",
  },
  {
    label: "45 Minutes",
    value: "45",
  },
  {
    label: "60 Minutes",
    value: "60",
  },
  {
    label: "90 Minutes",
    value: "90",
  },
];
