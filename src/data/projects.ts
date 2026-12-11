export type ProjectStatus = 'released' | 'development' | 'private';

export type ProjectIcon =
  | 'policy'
  | 'evidence'
  | 'key'
  | 'flask'
  | 'rules'
  | 'agent'
  | 'chart'
  | 'model'
  | 'flag';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  icon: ProjectIcon;
  highlights: string[];
  stack: string[];
  /** First link is the main action. Leave empty for private projects without public pages. */
  links: ProjectLink[];
}

const GH = 'https://github.com/lucashgrifoni/';

export const statusLabels: Record<ProjectStatus, string> = {
  released: 'Released',
  development: 'In development',
  private: 'Private',
};

// Descriptions come from each repository README. Keep claims inside what the README states.
export const projects: Project[] = [
  {
    id: 'oss-security-policy-as-code-starter-kit',
    name: 'OSS Security Policy as Code Starter Kit',
    tagline:
      'Policy-as-code starter kit for OSS repository governance and CI/CD hygiene across GitHub, GitLab, Azure DevOps, and AWS.',
    status: 'released',
    icon: 'policy',
    highlights: [
      'Reusable, versioned policies for workflow hardening, branch protection, and release safety',
      'Secret prevention and dependency governance expressed as enforceable checks',
      'Security expectations turned into controls that can be tested and reviewed',
    ],
    stack: ['Policy as Code', 'OPA', 'Rego', 'GitHub Actions', 'GitLab CI', 'Azure DevOps'],
    links: [
      { label: 'Repository', url: `${GH}OSS-Security-Policy-as-Code-Starter-Kit` },
      { label: 'Docs', url: 'https://lucashgrifoni.github.io/OSS-Security-Policy-as-Code-Starter-Kit/' },
    ],
  },
  {
    id: 'secure-sdlc-evidence-collector',
    name: 'Secure SDLC Evidence Collector',
    tagline:
      'CLI that answers one question: which evidence proves this release followed a minimum Secure SDLC process?',
    status: 'released',
    icon: 'evidence',
    highlights: [
      'Collects SAST, SCA, secrets, SBOM, tests, reviews, and approvals into one auditable bundle per release',
      'Maps evidence to 13 controls aligned with NIST SSDF and OWASP SAMM',
      'Emits a deterministic readiness verdict and a release-gate exit code for pipelines',
    ],
    stack: ['Python', 'CLI', 'SARIF', 'SBOM', 'NIST SSDF'],
    links: [
      { label: 'Repository', url: `${GH}Secure-SDLC-Evidence-Collector` },
      { label: 'PyPI', url: 'https://pypi.org/project/secure-sdlc-evidence-collector/' },
    ],
  },
  {
    id: 'secrets-hygiene-kit',
    name: 'Secrets Hygiene Kit',
    tagline: 'Turns secret-scanner reports into consistent CI decisions and response guidance.',
    status: 'released',
    icon: 'key',
    highlights: [
      'Normalizes Gitleaks, Betterleaks, TruffleHog, and detect-secrets findings',
      'Enforces expiring exceptions, and an expired waiver blocks the build',
      'Exports JSON, SARIF 2.1.0, Markdown, and a pull request comment draft',
    ],
    stack: ['Python', 'secguard CLI', 'SARIF', 'Gitleaks', 'TruffleHog'],
    links: [
      { label: 'Repository', url: `${GH}Secrets-Hygiene-Kit` },
      { label: 'Docs', url: 'https://lucashgrifoni.github.io/Secrets-Hygiene-Kit/' },
    ],
  },
  {
    id: 'appsec-rules-pack',
    name: 'AppSec Rules Pack',
    tagline: 'A versioned AppSec rules pack and the validator that keeps it honest.',
    status: 'development',
    icon: 'rules',
    highlights: [
      'Baseline of 29 review rules, each with a compliant and a violating example',
      'Mappings to OWASP ASVS 5.0, API Security Top 10, OWASP Top 10:2025, CWE, and NIST SSDF',
      'CLI validates packs and review records against a JSON Schema contract for CI gates',
    ],
    stack: ['Python', 'JSON Schema', 'CLI', 'OWASP ASVS'],
    links: [
      { label: 'Repository', url: `${GH}AppSec-Rules-Pack` },
      { label: 'Docs', url: 'https://lucashgrifoni.github.io/AppSec-Rules-Pack/' },
    ],
  },
  {
    id: 'github-org-security-dashboard',
    name: 'GitHub Org Security Dashboard',
    tagline: 'CLI that consolidates security controls per GitHub repository into a posture report.',
    status: 'development',
    icon: 'chart',
    highlights: [
      'Offline by default; opt-in live collection reads only repositories visible to the token',
      'Per-control coverage and a deterministic risk rating for each repository',
      'Markdown or JSON output, plus a comparison between two snapshots',
    ],
    stack: ['Python', 'Typer', 'GitHub API'],
    links: [
      { label: 'Repository', url: `${GH}GitHub-Org-Security-Dashboard` },
      { label: 'Releases', url: `${GH}GitHub-Org-Security-Dashboard/releases` },
    ],
  },
  {
    id: 'app-suite-modeling',
    name: 'App Suite Modeling',
    tagline: 'Threat modeling as code with one versioned model behind a CLI, a REST API, and a web UI.',
    status: 'released',
    icon: 'model',
    highlights: [
      'One canonical .otm.yaml model powers every interface',
      'Multi-methodology analysis, including STRIDE, LINDDUN, PASTA, and PLOT4ai',
      'Threat models versioned and reviewed like code',
    ],
    stack: ['Python', 'FastAPI', 'CLI', 'STRIDE', 'LINDDUN'],
    links: [
      { label: 'Repository', url: `${GH}App-Suite-Modeling` },
      { label: 'Docs', url: 'https://lucashgrifoni.github.io/App-Suite-Modeling/' },
    ],
  },
  {
    id: 'ctf-platform',
    name: 'AppSec & DevSecOps CTF Platform',
    tagline: 'Defensive, local-first CTF with a CLI and a localhost UI. Lab-only, never aimed at real systems.',
    status: 'released',
    icon: 'flag',
    highlights: [
      '139 playable challenge packages: 138 missions across 10 domains plus one Expert operation',
      'Each mission ships vulnerable code or configuration with lab tests; the fix has to make them pass',
      'Local scoring, leaderboard, and dashboard',
    ],
    stack: ['TypeScript', 'Node.js', 'CLI', 'Lab-only'],
    links: [
      { label: 'Repository', url: `${GH}CTF-Platform-AppSec-DevSecOps` },
      { label: 'Releases', url: `${GH}CTF-Platform-AppSec-DevSecOps/releases` },
    ],
  },
];
