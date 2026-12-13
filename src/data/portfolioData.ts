export interface StudentProfile {
  name: string;
  role: string;
  university: string;
  location: string;
  availability: string;
  headline: string;
  bio: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  cvPdfUrl: string;
  heroImage: string;
}

export type ProjectCategory =
  | 'Identity & Systems'
  | 'Networking & Cisco'
  | 'Cloud & Automation';

export interface SecurityProject {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  scope: string;
  methodology: string[];
  findings: string[];
  tools: string[];
  codeSnippet: {
    label: string;
    content: string;
  };
  repoUrl: string;
  image?: string;
  featured?: boolean;
  diagramType?: 'topology' | 'pipeline';
}

export type StudyTopic = 'Networking' | 'Identity & AD' | 'Linux & Cloud';

export interface StudyStep {
  phase: string;
  summary: string;
  command: string;
}

export interface StudyNote {
  id: string;
  title: string;
  platform: StudyTopic;
  category: string;
  difficulty: 'Foundations' | 'Intermediate';
  date: string;
  readTime: string;
  os: string;
  objective: string;
  steps: StudyStep[];
  remediation: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  status: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface CapabilityGroup {
  id: string;
  area: string;
  description: string;
  items: string[];
}

export const DEFAULT_PROFILE: StudentProfile = {
  name: 'Gerardo Ceron',
  role: 'IT Support Specialist · Cloud & Infrastructure · Help Desk L1/L2',
  university: 'Remote IT Technician at ezCater · Cisco CCNA Track',
  location: 'Sonsonate, El Salvador',
  availability: 'Bilingual (Spanish Native / English C1) · Remote IT & Security',
  headline:
    'Remote IT support, cloud infrastructure foundations, and defensive security.',
  bio: 'IT Support Specialist currently working as a remote IT technician at ezCater, focused on incident management and cloud infrastructure support. Hands-on experience resolving tickets across Windows, Active Directory, Microsoft 365, Linux, and networking, backed by 14 certifications (9 Google Cloud, 3 Cisco, 2 Platzi) and 2+ years in high-pressure customer-facing environments.',
  email: 'gerardoceron0206@gmail.com',
  phone: '+503 7784-4470',
  githubUrl: 'https://github.com/DvKami',
  linkedinUrl: 'https://linkedin.com/',
  portfolioUrl: 'https://gerardo-ceron-it-portfolio-iq26.vercel.app/',
  cvPdfUrl: '/assets/Gerardo_Ceron_IT_Support_CV.pdf',
  heroImage: '/src/assets/images/hero_security_lab_1797073038597.jpg',
};

export const HERO_METRICS = [
  {
    value: '14',
    label: 'Credentials earned in 2026',
    detail: '9 Google Cloud · 3 Cisco · 2 Platzi',
  },
  {
    value: '05',
    label: 'Practical lab environments',
    detail: 'AD, Cisco, Linux, Cloud & CLI',
  },
  {
    value: '94%',
    label: 'First-contact resolution',
    detail: '60–80 contacts/day at Google Fiber',
  },
  {
    value: 'C1',
    label: 'Bilingual English level',
    detail: 'US remote IT & fraud operations',
  },
];

export const PROJECTS: SecurityProject[] = [
  {
    id: 'ad-entra-identity-lab',
    title: 'Active Directory Domain, Group Policy, Entra ID & Ticketing Lab',
    category: 'Identity & Systems',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_siem_monitoring_1797073038749.jpg',
    summary:
      'Hands-on identity, endpoint, and ticketing lab combining an on-premises Windows Server Active Directory domain with Microsoft 365, Entra ID, Intune, BitLocker, and 20–30 documented practice tickets in ServiceNow and Jira Service Management.',
    scope:
      'Virtual domain lab built with Windows Server, Windows 11 client workstations, Microsoft 365 admin center, Intune device policies, ServiceNow, and Jira Service Management.',
    methodology: [
      'Built an Active Directory domain with Windows Server and a Windows 11 client; configured users, groups, password policy, and Group Policy Objects (GPO).',
      'Managed Microsoft 365 and Entra ID users and licenses, supported Outlook and Teams, and enforced device management with Intune and BitLocker.',
      'Logged, prioritized, resolved, and documented 20 to 30 practice tickets in ServiceNow and Jira Service Management: reproduced faults, recorded tested evidence, and closed with root cause.',
    ],
    findings: [
      'Standardized role-based group memberships and repeatable onboarding procedures reducing manual configuration errors.',
      'Verified BitLocker recovery key escrow, GPO application, and SLA-aligned L2 escalation notes.',
    ],
    tools: ['Active Directory', 'Group Policy', 'Entra ID & Intune', 'BitLocker', 'ServiceNow', 'Jira Service Management'],
    codeSnippet: {
      label: 'PowerShell · Audit locked accounts & enforce GPO refresh',
      content: `# Check locked-out domain accounts and inspect recent password changes
Search-ADAccount -LockedOut | Select-Object Name, SamAccountName, LastLogonDate
Get-ADUser -Filter * -Properties PasswordLastSet, Enabled |
  Where-Object { $_.Enabled -eq $true } |
  Sort-Object PasswordLastSet`,
    },
    repoUrl: 'https://github.com/DvKami?tab=repositories',
  },
  {
    id: 'cisco-networking-config',
    title: 'Cisco Networking Devices, Initial Configuration & Fault Isolation',
    category: 'Networking & Cisco',
    year: '2026',
    image: '/src/assets/images/project_network_scanner_1797073038945.jpg',
    summary:
      'Practical configuration of Cisco network devices paired with structured TCP/IP, DNS, DHCP, and gateway fault diagnosis using command-line diagnostics.',
    scope:
      'Lab topologies built during Cisco Networking Basics (Oct 2026) and Networking Devices & Initial Configuration (Nov 2026), progressing along the CCNA track.',
    methodology: [
      'Executed initial switch and router setup including hostnames, encrypted management passwords, SVI/interface addressing, and SSH access.',
      'Diagnosed simulated DNS resolution failures, DHCP scope exhaustion, and default gateway misconfigurations.',
      'Validated end-to-end connectivity across subnetworks using ipconfig, ping, tracert, and nslookup.',
    ],
    findings: [
      'Built a repeatable Layer 1-to-Layer 4 troubleshooting checklist to isolate client vs. network-path faults.',
      'Hardened virtual terminal (VTY) lines by enforcing SSH over cleartext Telnet.',
    ],
    tools: ['Cisco IOS', 'TCP/IP', 'DNS / DHCP / VPN', 'ipconfig / ping / tracert / nslookup'],
    codeSnippet: {
      label: 'Cisco IOS · Initial management hardening & SSH baseline',
      content: `Switch(config)# hostname SW-LAB-01
Switch(config)# ip domain-name lab.local
Switch(config)# crypto key generate rsa modulus 2048
Switch(config)# service password-encryption
Switch(config)# line vty 0 4
Switch(config-line)# transport input ssh
Switch(config-line)# login local`,
    },
    repoUrl: 'https://github.com/DvKami?tab=repositories',
  },
  {
    id: 'linux-sysadmin-logs',
    title: 'Linux Administration, Permissions & Systemd Log Inspection',
    category: 'Identity & Systems',
    year: '2026',
    image: '/src/assets/images/project_hardware_audit_1797073040067.jpg',
    summary:
      'Command-line administration lab focused on Linux user management, least-privilege file permissions, systemd service monitoring, scheduled cron jobs, and log analysis.',
    scope:
      'Linux server environment used to simulate routine sysadmin tasks, service recovery, and authentication log review.',
    methodology: [
      'Managed local users, groups, sudo privileges, and strict octal file permissions (chmod/chown).',
      'Monitored, restarted, and debugged background services using systemctl and journalctl.',
      'Automated recurring maintenance tasks via cron jobs and inspected system/auth logs for failed access attempts.',
    ],
    findings: [
      'Improved speed of diagnosing failed daemon startups and permission-denied errors.',
      'Established clean log-filtering patterns to surface authentication anomalies quickly.',
    ],
    tools: ['Linux CLI', 'systemctl', 'journalctl', 'cron', 'Bash'],
    codeSnippet: {
      label: 'Linux CLI · Service status, permissions & recent auth logs',
      content: `# Verify service health and inspect last 25 SSH authentication entries
sudo systemctl status ssh --no-pager
sudo journalctl -u ssh -n 25 --no-pager
crontab -l`,
    },
    repoUrl: 'https://github.com/DvKami?tab=repositories',
  },
  {
    id: 'gcp-security-logging',
    title: 'Google Cloud VM Deployment, Firewall Rules & Cloud Logging',
    category: 'Cloud & Automation',
    year: '2026',
    diagramType: 'pipeline',
    summary:
      'Cloud operations and security lab deploying Compute Engine VMs, scoping VPC firewall ingress/egress rules, and reviewing security telemetry in Google Cloud Logging.',
    scope:
      'Hands-on Google Cloud Skills Boost labs (May 2026) covering Network Security, Hybrid/Multicloud Networking, and Trust & Security.',
    methodology: [
      'Provisioned Linux and Windows virtual machines with scoped service accounts and minimal exposed ports.',
      'Configured VPC firewall rules restricting administrative access by source IP range and protocol.',
      'Queried Cloud Logging entries to trace firewall hits, VM startup events, and access activity.',
    ],
    findings: [
      'Applied least-privilege network ingress rules instead of broad 0.0.0.0/0 administrative access.',
      'Connected cloud firewall behavior directly to on-premises TCP/IP and ACL concepts.',
    ],
    tools: ['Google Cloud', 'VPC Firewall Rules', 'Cloud Logging', 'Compute Engine'],
    codeSnippet: {
      label: 'Cloud Networking · Scoped SSH ingress rule principle',
      content: `Target tags:      lab-bastion
Source filter:    <admin-public-ip>/32
Allowed protocol: tcp:22
Priority:         1000
Logging:          Enabled (Firewall Rules Logging)`,
    },
    repoUrl: 'https://github.com/DvKami?tab=repositories',
  },
  {
    id: 'powershell-bash-automation',
    title: 'PowerShell & Bash Scripting for Bulk Onboarding & Health Checks',
    category: 'Cloud & Automation',
    year: '2026',
    diagramType: 'topology',
    summary:
      'Automation scripts developed to eliminate repetitive IT help desk tasks—performing bulk user creation from CSV templates and collecting system health diagnostics.',
    scope:
      'Cross-platform scripting practice running in local Windows/Active Directory and Linux lab environments.',
    methodology: [
      'Created PowerShell scripts to parse structured user lists and provision accounts consistently.',
      'Built Bash health-check scripts reporting disk usage, memory pressure, uptime, and critical service states.',
      'Added clean console output and log timestamps for auditability in support tickets.',
    ],
    findings: [
      'Eliminated manual typos during simulated multi-user provisioning batches.',
      'Reduced routine endpoint diagnostic collection into a single repeatable command.',
    ],
    tools: ['PowerShell', 'Bash', 'CSV Automation', 'System Diagnostics'],
    codeSnippet: {
      label: 'Bash · Compact system health & network check snippet',
      content: `#!/usr/bin/env bash
echo "=== System Health Check: $(hostname) ($(date -Iseconds)) ==="
df -h / | awk 'NR==2 {print "Disk Root Used:", $5}'
free -h | awk '/Mem:/ {print "Memory Used:", $3 "/" $2}'
ip -brief addr show`,
    },
    repoUrl: 'https://github.com/DvKami?tab=repositories',
  },
];

export const STUDY_NOTES: StudyNote[] = [
  {
    id: 'note-net-triage',
    title: 'Systematic Network Troubleshooting: DNS, DHCP, IP & Gateway Isolation',
    platform: 'Networking',
    category: 'TCP/IP Diagnostics',
    difficulty: 'Foundations',
    date: 'Nov 2026',
    readTime: '5 min',
    os: 'Windows / Linux',
    objective:
      'Pinpoint whether an endpoint connectivity ticket is caused by missing IP/DHCP lease, unreachable default gateway, or DNS resolution failure.',
    steps: [
      {
        phase: '01. Inspect IP configuration, subnet mask, and default gateway',
        summary:
          'Verify the host received a valid DHCP lease (not an APIPA 169.254.x.x address) and has the expected DNS servers.',
        command: 'ipconfig /all',
      },
      {
        phase: '02. Test Layer 3 reachability to gateway and external IP',
        summary:
          'Ping the default gateway first, then an external IP (bypassing DNS) to separate routing issues from name resolution.',
        command: 'ping 192.168.1.1 && ping 8.8.8.8 && tracert 8.8.8.8',
      },
      {
        phase: '03. Verify DNS resolution explicitly',
        summary:
          'Query the configured DNS resolver directly to confirm domain-to-IP translation is working.',
        command: 'nslookup example.com',
      },
    ],
    remediation:
      'Document exact command outputs inside the ServiceNow/Jira Service Management ticket before escalating to L2 Network Operations so engineers never repeat basic checks.',
  },
  {
    id: 'note-cisco-initial-sec',
    title: 'Cisco IOS Initial Device Configuration & Cleartext Protocol Removal',
    platform: 'Networking',
    category: 'Cisco Networking',
    difficulty: 'Foundations',
    date: 'Nov 2026',
    readTime: '5 min',
    os: 'Cisco IOS',
    objective:
      'Configure a fresh Cisco switch or router securely by setting encrypted privileged passwords, configuring SSHv2, and disabling unencrypted Telnet.',
    steps: [
      {
        phase: '01. Configure hostname, domain, and privileged secret',
        summary:
          'Use enable secret (hashed) rather than enable password and define a domain name for RSA key generation.',
        command: 'hostname CORE-SW1 && enable secret <strong-pass> && ip domain-name corp.local',
      },
      {
        phase: '02. Generate 2048-bit RSA keys and enforce SSH on VTY lines',
        summary:
          'Ensure remote management sessions are encrypted end-to-end and require local username authentication.',
        command: 'crypto key generate rsa modulus 2048 && line vty 0 4 && transport input ssh',
      },
    ],
    remediation:
      'Always save changes with copy running-config startup-config and restrict VTY access using an explicit management ACL.',
  },
  {
    id: 'note-ad-gpo-triage',
    title: 'Active Directory Account Lockout & Group Policy Verification',
    platform: 'Identity & AD',
    category: 'Identity & Microsoft',
    difficulty: 'Intermediate',
    date: 'Oct 2026',
    readTime: '6 min',
    os: 'Windows Server / Win 11',
    objective:
      'Diagnose repeated user account lockouts, unlock accounts safely after identity verification, and confirm Group Policy settings applied on the endpoint.',
    steps: [
      {
        phase: '01. Identify locked-out accounts from Domain Controller',
        summary:
          'Check lockout status and bad password count before resetting credentials or unlocking the account.',
        command: 'Search-ADAccount -LockedOut | Format-Table Name, SamAccountName, LockedOut',
      },
      {
        phase: '02. Force Group Policy refresh and inspect resultant set of policy',
        summary:
          'Verify whether computer and user GPOs (such as BitLocker or password policies) are applying cleanly on the Windows 11 client.',
        command: 'gpupdate /force && gpresult /r',
      },
    ],
    remediation:
      'Follow strict identity verification protocols before every password reset or account unlock, and check cached credentials on mobile/Outlook clients causing recurring lockouts.',
  },
  {
    id: 'note-linux-systemd-audit',
    title: 'Linux File Permissions, Cron Jobs & Service Health Checklist',
    platform: 'Linux & Cloud',
    category: 'Linux Administration',
    difficulty: 'Foundations',
    date: 'Oct 2026',
    readTime: '5 min',
    os: 'Linux (Debian / Ubuntu)',
    objective:
      'Audit ownership, permissions, scheduled tasks, and running systemd units when troubleshooting an unfamiliar Linux host.',
    steps: [
      {
        phase: '01. Inspect running/failed systemd services',
        summary:
          'List failed units immediately to spot broken daemons without hunting manually.',
        command: 'systemctl --failed && systemctl list-units --type=service --state=running',
      },
      {
        phase: '02. Check file permissions and scheduled cron jobs',
        summary:
          'Verify sensitive files are not world-writable and review scheduled automation scripts.',
        command: 'ls -la /etc/cron.d/ && cat /etc/crontab',
      },
    ],
    remediation:
      'Apply least privilege on scripts executed by cron or systemd so unprivileged users cannot modify automated root tasks.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'cisco-3',
    title: 'Networking Devices and Initial Configuration',
    issuer: 'Cisco Networking Academy',
    period: 'Nov 2026',
    status: 'Completed',
    detail:
      'Initial Cisco IOS switch and router configuration, IP addressing, interface setup, and foundational security settings.',
  },
  {
    id: 'cisco-2',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    period: 'Oct 2026',
    status: 'Completed',
    detail:
      'Core TCP/IP protocols, Ethernet, IPv4/IPv6 addressing, DNS, DHCP, and packet flow across networks.',
  },
  {
    id: 'cisco-1',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    period: 'Oct 2026',
    status: 'Completed',
    detail:
      'Threat landscape, malware types, defense-in-depth principles, data confidentiality/integrity, and security career tracks.',
  },
  {
    id: 'gcp-security',
    title: 'Google Cloud Skills Boost — 9 Cloud & Security Credentials',
    issuer: 'Google Cloud (May 2026)',
    period: 'May 2026',
    status: '9 Badges Earned',
    detail:
      'Scaling with Google Cloud Operations · Trust and Security with Google Cloud · Network Security · Hybrid & Multicloud Networking · Cloud Computing Foundations · Digital & Data Transformation · Infrastructure Modernization & AI.',
  },
  {
    id: 'platzi-ccna',
    title: 'Platzi Networking & Cloud (2 Credentials) + Active CCNA Track',
    issuer: 'Platzi & Cisco',
    period: '2026 — Ongoing',
    status: '2 Completed · CCNA In Progress',
    detail:
      'Completed Computer Networking Fundamentals and Google Cloud Platform Training; currently advancing step-by-step toward full Cisco CCNA mastery.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'ezcater',
    role: 'IT Technician',
    organization: 'ezCater (Direct Contract)',
    location: 'Remote',
    period: '06/2026 — Present',
    highlights: [
      'Provide remote technical support for restaurant POS terminals, printers, and kitchen display screens, diagnosing and resolving hardware, configuration, and connectivity issues.',
      'Remotely restart restaurant servers to restore service, and reset VPN passwords for customer service agents (access and account support).',
    ],
  },
  {
    id: 'google-fiber',
    role: 'Customer Support Agent (Technical Support) — Google Fiber',
    organization: 'Telus International',
    location: 'San Salvador, El Salvador',
    period: '01/2026 — 03/2026',
    highlights: [
      'Troubleshot connectivity and service incidents for US customers by phone and chat (modem/router, Wi-Fi, DNS, and IP issues), handling 60 to 80 contacts per day with a 94% first-contact resolution rate.',
      'Logged and prioritized every case with accurate notes, escalated unresolved incidents per procedure, and shared recurring fixes under standard BPO KPIs (QA, CSAT, AHT).',
    ],
  },
  {
    id: 'greenbrier',
    role: 'Sous Chef',
    organization: 'The Greenbrier Hotel',
    location: 'West Virginia, USA',
    period: '06/2024 — 01/2026',
    highlights: [
      'Led a team of about 10 at peak service in a high-end hotel kitchen for VIP banquets (executives arriving by helicopter with private security), professional sports teams including the Houston Texans, and state government officials.',
      'Supported hospitality for the LIV Golf tournament and high-profile events under strict quality and safety protocols; trained and supervised 30 to 40 junior staff in an English-speaking environment.',
    ],
  },
  {
    id: 'chime-bank',
    role: 'Customer Service Representative (Fraud Dept.) — Chime Bank',
    organization: 'Teleperformance',
    location: 'San Salvador, El Salvador',
    period: '01/2024 — 06/2024',
    highlights: [
      'Worked in the fraud department for a US financial services client: reviewed identity documents, investigated and resolved identity-theft cases, and handled blocked-profile reviews using security verification questions.',
      'Managed and documented cases in Zendesk, recording each decision accurately while following strict security protocols in a metrics-driven environment.',
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'identity-ms',
    area: 'Identity, Endpoints & OS',
    description:
      'Windows 10/11 troubleshooting, remote support, Linux CLI, and Microsoft enterprise identity tools.',
    items: ['Active Directory & GPO', 'Microsoft 365 & Entra ID', 'Intune & BitLocker', 'TeamViewer / AnyDesk', 'Linux CLI & systemctl'],
  },
  {
    id: 'networking-sec',
    area: 'Networking & Security Foundations',
    description:
      'Structured fault isolation, protocol analysis, and initial Cisco device configuration.',
    items: ['TCP/IP, DNS, DHCP & VPN', 'Cisco IOS Initial Config', 'ipconfig / ping / tracert', 'nslookup Diagnostics', 'VPC Firewall Rules'],
  },
  {
    id: 'ticketing-ops',
    area: 'Incident & Ticket Management',
    description:
      'Disciplined triage, SLA tracking, root-cause documentation, and L2 escalation.',
    items: ['ServiceNow', 'Jira Service Management', 'Zendesk', 'Triage & SLA Tracking', 'Knowledge Base Articles'],
  },
  {
    id: 'cloud-auto',
    area: 'Cloud, Automation & Languages',
    description:
      'Scripting repetitive tasks, inspecting cloud logs, and operating fluently in English and Spanish.',
    items: ['PowerShell Scripting', 'Bash Scripting', 'Google Cloud Operations', 'Cloud Logging', 'Spanish (Native) · English (C1)'],
  },
];
