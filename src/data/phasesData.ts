import { CritiquePhaseData, ComplianceControl } from '../types';

export const PHASES_DATA: Record<string, CritiquePhaseData> = {
  phase1: {
    id: 'phase1',
    title: 'Architectural Critique',
    phaseBadge: 'Interview Phase 2',
    phaseBadgeColor: 'bg-error',
    analysisCards: [
      {
        id: 'shared-vpc',
        icon: 'lan',
        title: 'Shared VPC',
        tag: 'STRENGTH',
        tagColor: 'secondary',
        topBorderGradient: 'from-secondary/50 to-transparent',
        description: 'Strong isolation, but how are you managing cross-project IAM and service project quotas?',
        resourceKey: 'IAM/QUOTA',
        resourceLabel: 'RESOURCE: IAM/QUOTA',
        details: {
          gcpProduct: 'Google Cloud Shared VPC (Host & Service Projects)',
          architecturalImpact: 'Centralizes network administration (subnets, firewalls, Cloud NAT) in a dedicated host project while delegating resource creation to service projects.',
          tradeoffs: [
            'Security: Clear segregation of duties between SecOps/NetOps and App teams.',
            'Operational overhead: Project-level quota bottlenecks and cross-project IAM role delegation (e.g., compute.networkUser).'
          ],
          recommendedPatterns: [
            'Use Organization Policies to restrict Shared VPC subnet usage per folder.',
            'Deploy Cloud Quota Monitor + Terraform quota alerts to prevent service project scaling failures.'
          ],
          sampleConfig: `// Terraform Shared VPC Binding
resource "google_compute_shared_vpc_service_project" "service1" {
  host_project    = "gcp-prod-network-host"
  service_project = "gcp-prod-pci-workloads"
}`
        }
      },
      {
        id: 'gke-autopilot',
        icon: 'sailing',
        title: 'GKE Autopilot',
        tag: 'EVALUATE',
        tagColor: 'primary',
        topBorderGradient: 'from-primary/50 to-transparent',
        description: 'Reduces operational overhead, but does it satisfy your strict PCI-DSS node isolation requirements?',
        resourceKey: 'K8S NODE',
        resourceLabel: 'RESOURCE: K8S NODE',
        details: {
          gcpProduct: 'Google Kubernetes Engine (Autopilot Mode)',
          architecturalImpact: 'Fully managed worker nodes, automated patching, built-in CIS benchmark hardening, and per-pod billing.',
          tradeoffs: [
            'Reduced management effort: Google manages OS patching and control plane.',
            'PCI Isolation constraints: Cannot install custom kernel modules, host-level IDS/IPS daemonsets requiring privileged mode, or custom node-level forensic agents.'
          ],
          recommendedPatterns: [
            'Evaluate GKE Standard with Shielded Nodes & Cos-Custom hardening for full node-level hypervisor segregation.',
            'Leverage Workload Identity and NetworkPolicy (Calico / Datapath v2 with Cilium) for pod-to-pod microsegmentation.'
          ],
          sampleConfig: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: pci-cardholder-isolation
spec:
  podSelector:
    matchLabels:
      tier: payment-processing
  policyTypes:
  - Ingress
  - Egress`
        }
      },
      {
        id: 'cloud-spanner',
        icon: 'database',
        title: 'Cloud Spanner',
        tag: 'STRENGTH',
        tagColor: 'tertiary',
        topBorderGradient: 'from-tertiary/50 to-transparent',
        description: 'Excellent for global consistency, but how are you handling the EMEA/US data residency mandate specifically at the Spanner instance/database level?',
        resourceKey: 'REGIONAL DB',
        resourceLabel: 'RESOURCE: REGIONAL DB',
        details: {
          gcpProduct: 'Google Cloud Spanner (Global / Multi-Region)',
          architecturalImpact: 'External consistency with TrueTime, synchronous multi-region replication, 99.999% availability SLA.',
          tradeoffs: [
            'Global strong consistency eliminates split-brain and complex dual-master sync.',
            'Data residency friction: Storing all data in multi-region configs may violate GDPR or CCPA data sovereignty laws.'
          ],
          recommendedPatterns: [
            'Implement separate Regional Spanner Instances (e.g. us-central1 and europe-west3) with CMEK per jurisdiction.',
            'Or utilize Spanner Multi-Region with Partitioned Tables / Data Placement Policies.'
          ],
          sampleConfig: `CREATE TABLE Transactions (
  Location STRING(32) NOT NULL,
  TransactionId STRING(64) NOT NULL,
  Amount NUMERIC,
  Payload BYTES(MAX)
) PRIMARY KEY (Location, TransactionId);`
        }
      }
    ],
    designRisks: [
      {
        id: 'risk-1',
        riskNumber: 1,
        title: 'Risk 1: Multi-Region Latency',
        icon: 'speed',
        accentColor: 'text-error',
        description: 'Async replication in Spanner could hit your 15-minute RPO, but what about the user-facing latency for cross-region writes?',
        mitigationStrategy: 'Partition writes geographically to primary region leaders with local replica read timestamps using Spanner read-only transactions with exact staleness bounds.',
        gcpServices: ['Cloud Spanner', 'Cloud Run', 'Multi-Region Load Balancing']
      },
      {
        id: 'risk-2',
        riskNumber: 2,
        title: 'Risk 2: CMEK Management',
        icon: 'key',
        accentColor: 'text-tertiary',
        description: 'How are you handling the Cloud KMS key rotation across separate sovereign jurisdictions?',
        mitigationStrategy: 'Provision localized Cloud KMS KeyRings in each regional failure domain with automated 90-day rotation schedules and IAM sovereign access approval policies.',
        gcpServices: ['Cloud KMS / CMEK', 'Cloud HSM', 'Access Transparency']
      }
    ],
    terminalScript: 'sys_interrogation_protocol_v2.sh',
    terminalCommand: 'root@gcp-eval:~# ./query_isolation_model.sh --target="PCI-DSS"',
    question: '"How does your GKE Autopilot configuration enforce pod-level network isolation to prevent lateral movement, as required by PCI-DSS, given you\'ve chosen a managed control plane?"',
    promptStatus: '> AWAITING_CANDIDATE_RESPONSE_',
    suggestedAnswers: [
      {
        title: 'Calico & Datapath v2 NetworkPolicy + Workload Identity Defense',
        grade: 'Exceeds Staff L6',
        summary: 'Leverages GKE Datapath v2 (eBPF Cilium) default-deny network policies combined with Workload Identity and Binary Authorization.',
        fullDefense: 'In GKE Autopilot, node management is delegated to Google, but pod-level isolation is enforced cryptographically and at the kernel layer using GKE Datapath v2 (Cilium eBPF). We enforce strict default-deny NetworkPolicies across all cardholder data environment (CDE) namespaces, preventing lateral east-west pod communication except over mutual TLS with Workload Identity. Node multitenancy is further protected by GKE sandbox (gVisor) for untrusted containers.',
        keyPoints: [
          'GKE Datapath v2 eBPF kernel-level packet filtering with default-deny rules.',
          'GKE Workload Identity binding Kubernetes ServiceAccounts to least-privilege GCP IAM roles.',
          'gVisor (GKE Sandbox) for container runtime virtualization and kernel syscall isolation.'
        ]
      },
      {
        title: 'Standard NetworkPolicy Fallback',
        grade: 'Meets L5',
        summary: 'Standard Kubernetes NetworkPolicy implementation with dedicated namespaces.',
        fullDefense: 'We use namespace-level segregation and Kubernetes NetworkPolicies to control traffic between payment pods and supporting microservices.',
        keyPoints: [
          'Namespace boundaries for PCI workload grouping.',
          'Ingress/Egress firewall rule validation.'
        ]
      }
    ]
  },

  phase2: {
    id: 'phase2',
    title: 'Refined Architecture Review',
    phaseBadge: 'Interview Phase 2',
    phaseBadgeColor: 'bg-error',
    analysisCards: [
      {
        id: 'shared-vpc',
        icon: 'lan',
        title: 'Shared VPC',
        tag: 'STRENGTH',
        tagColor: 'secondary',
        topBorderGradient: 'from-secondary/50 to-transparent',
        description: 'Strong isolation, but how are you managing cross-project IAM and service project quotas?',
        resourceKey: 'IAM/QUOTA',
        resourceLabel: 'RESOURCE: IAM/QUOTA',
        details: {
          gcpProduct: 'Google Cloud Shared VPC',
          architecturalImpact: 'Consolidated network governance and centralized inspection points (Cloud IDS / Next-Gen Firewall).',
          tradeoffs: [
            'High isolation compliance for PCI-DSS Scope reduction.',
            'Quota management requires pre-allocation of internal IP CIDRs per service project.'
          ],
          recommendedPatterns: [
            'IP Address Management (IPAM) automation with Terraform Cloud.',
            'Shared VPC VPC Service Controls perimeter to block data exfiltration.'
          ]
        }
      },
      {
        id: 'gke-standard',
        icon: 'sailing',
        title: 'GKE Standard',
        tag: 'REFINED',
        tagColor: 'primary',
        topBorderGradient: 'from-primary/50 to-transparent',
        description: 'Provides the node-level control and hardening required for PCI-DSS visibility.',
        resourceKey: 'K8S NODE',
        resourceLabel: 'RESOURCE: K8S NODE',
        details: {
          gcpProduct: 'Google Kubernetes Engine (Standard Node Pools)',
          architecturalImpact: 'Enables custom Shielded VM configurations, secure boot, integrity monitoring, and host-level security agents (e.g. Falco, Wazuh).',
          tradeoffs: [
            'Full control over node OS image (COS with CIS Level 2 hardening) and privileged security daemonsets.',
            'Higher management overhead: Responsible for node pool auto-upgrade maintenance windows, surge upgrades, and node sizing.'
          ],
          recommendedPatterns: [
            'Configure GKE Node Auto-repair and Auto-upgrade with blue-green surge strategies.',
            'Shielded GKE Nodes with Secure Boot, vTPM, and Integrity Monitoring.'
          ]
        }
      },
      {
        id: 'cloud-spanner',
        icon: 'database',
        title: 'Cloud Spanner',
        tag: 'STRENGTH',
        tagColor: 'tertiary',
        topBorderGradient: 'from-tertiary/50 to-transparent',
        description: 'Moved to Regional Instances to satisfy data residency. What is the impact on cross-region failover and global consistency?',
        resourceKey: 'REGIONAL DB',
        resourceLabel: 'RESOURCE: REGIONAL DB',
        details: {
          gcpProduct: 'Cloud Spanner (Regional Instances with Cross-Region Replication)',
          architecturalImpact: 'Strict data residency adherence in us-central1 and europe-west3.',
          tradeoffs: [
            'Full compliance with local sovereign data jurisdiction rules.',
            'Cross-region failover requires asynchronous change data capture (Change Streams + Pub/Sub + Dataflow) or periodic dual-region backups to meet 15-minute RPO.'
          ],
          recommendedPatterns: [
            'Spanner Change Streams streaming to target region Spanner with idempotent ingestion.',
            'Cross-region automated snapshot exports via Cloud Workflows.'
          ]
        }
      }
    ],
    designRisks: [
      {
        id: 'risk-1',
        riskNumber: 1,
        title: 'Risk 1: Multi-Region Latency',
        icon: 'speed',
        accentColor: 'text-error',
        description: 'Async replication in Spanner could hit your 15-minute RPO, but what about the user-facing latency for cross-region writes?',
        mitigationStrategy: 'Local regional read/write execution with asynchronous replication pipeline via Pub/Sub & Dataflow.',
        gcpServices: ['Cloud Spanner', 'Pub/Sub', 'Cloud Dataflow']
      },
      {
        id: 'risk-2',
        riskNumber: 2,
        title: 'Risk 2: CMEK Management',
        icon: 'key',
        accentColor: 'text-tertiary',
        description: 'How are you handling the Cloud KMS key rotation across separate sovereign jurisdictions?',
        mitigationStrategy: 'Dedicated sovereign Cloud HSM keyrings per region with automated key version rotation and dual-custody access policies.',
        gcpServices: ['Cloud KMS', 'Cloud HSM', 'Key Access Justifications (KAJ)']
      }
    ],
    terminalScript: 'sys_interrogation_protocol_v2.sh',
    terminalCommand: 'root@gcp-eval:~# gcloud container node-pools describe --cluster=pci-cluster',
    question: '"With GKE Standard, how are you managing the operational overhead of patching and CIS hardening for PCI compliance? And with regional Spanner instances, how do you handle a total regional failure while maintaining your 15-minute RPO?"',
    promptStatus: '> AWAITING_CANDIDATE_RESPONSE_',
    suggestedAnswers: [
      {
        title: 'Blue-Green Surge Upgrades & Spanner Change Streams CDC Pipeline',
        grade: 'Exceeds Staff L6',
        summary: 'Automated CI/CD-driven blue-green node pool patching with CIS benchmarks and Spanner Change Streams streaming replication for sub-5 minute RPO.',
        fullDefense: 'For GKE Standard operational overhead, we utilize GKE Surge Upgrades with Blue-Green node pool deployments triggered by a GitOps pipeline. All nodes use Google Container-Optimized OS (COS) with CIS Benchmark Level 2 automated audit daemonsets. For Cloud Spanner regional disaster recovery, we implement Spanner Change Streams captured by a serverless Dataflow pipeline continuously replicating mutations to a standby Spanner instance in us-east4. This guarantees a verified replication lag under 2 minutes, well within the 15-minute RPO threshold.',
        keyPoints: [
          'Blue-green node pool rotation with zero downtime and automated rollbacks on health check failure.',
          'Container-Optimized OS (COS) with pre-hardened CIS Level 2 profiles and locked down node firewalls.',
          'Continuous Change Data Capture (CDC) via Spanner Change Streams to secondary region standby database.'
        ]
      }
    ]
  },

  phase3: {
    id: 'phase3',
    title: 'Phase 3: Chaos Event (Variable Injection)',
    phaseBadge: 'Chaos Event Phase 3',
    phaseBadgeColor: 'bg-error',
    analysisCards: [
      {
        id: 'shared-vpc',
        icon: 'lan',
        title: 'Shared VPC',
        tag: 'STRENGTH',
        tagColor: 'secondary',
        topBorderGradient: 'from-secondary/50 to-transparent',
        description: 'Strong isolation, but how are you managing cross-project IAM and service project quotas?',
        resourceKey: 'IAM/QUOTA',
        resourceLabel: 'RESOURCE: IAM/QUOTA',
        details: {
          gcpProduct: 'Shared VPC with Global Routing & Multi-Region Peering',
          architecturalImpact: 'Under regional failure in us-central1, Shared VPC global dynamic routing automatically diverts egress through us-east4 interconnects.',
          tradeoffs: [
            'Inter-region egress pricing ($0.01/GB) can spike under disaster failover.',
            'Route propagation must be scoped to prevent accidental cross-region cost inflation during budget reduction.'
          ],
          recommendedPatterns: [
            'Leverage Cloud NAT regional gateways and VPC Flow Logs sampling to keep egress within budget.',
            'Regional Cloud Armor policies with geo-fencing.'
          ]
        }
      },
      {
        id: 'gke-standard',
        icon: 'sailing',
        title: 'GKE Standard',
        tag: 'PROPOSED',
        tagColor: 'primary',
        topBorderGradient: 'from-primary/50 to-transparent',
        description: 'Provides the node-level control and hardening required for PCI-DSS visibility.',
        resourceKey: 'K8S NODE',
        resourceLabel: 'RESOURCE: K8S NODE',
        details: {
          gcpProduct: 'GKE Standard Cluster Auto-Scaling & Spot Node Strategy',
          architecturalImpact: '40% emergency budget cut requires aggressive rightsizing and mixing Spot VMs for stateless card tokenization workloads.',
          tradeoffs: [
            'Spot VMs save 60-91% on compute costs but can be preempted with 30-second notice.',
            'Critical payment stateful pods must remain on 1-year or 3-year Resource-based Commitments (CUDs).'
          ],
          recommendedPatterns: [
            'Deploy mixed node pools: 20% On-Demand / Committed Use Baseline + 80% Spot Node Pool with GKE Pod Graceful Termination.',
            'Enable GKE GCSF (Google Cloud Storage FUSE) or local SSD caching to reduce inter-regional network transfer.'
          ]
        }
      },
      {
        id: 'cloud-spanner',
        icon: 'database',
        title: 'Cloud Spanner',
        tag: 'STRENGTH',
        tagColor: 'tertiary',
        topBorderGradient: 'from-tertiary/50 to-transparent',
        description: 'Moved to Regional Instances to satisfy data residency. What is the impact on cross-region failover and global consistency?',
        resourceKey: 'REGIONAL DB',
        resourceLabel: 'RESOURCE: REGIONAL DB',
        details: {
          gcpProduct: 'Cloud Spanner Dynamic Processing Units (Nodes/Processing Units) & Asynchronous Failover',
          architecturalImpact: 'Downsizing idle Spanner Processing Units (PUs) from 1000 to 100 PUs in non-critical periods while maintaining warm standbys.',
          tradeoffs: [
            'Scaling Spanner PUs takes under 5 minutes without downtime.',
            'Must ensure replication stream buffer does not drop below 15-minute RPO threshold during regional failover.'
          ],
          recommendedPatterns: [
            'Autoscale Spanner Processing Units dynamically using Cloud Functions and Cloud Monitoring metric triggers.',
            'Trigger automated DNS / Anycast VIP cutover to secondary Spanner region upon us-central1 heart-beat loss.'
          ]
        }
      }
    ],
    designRisks: [
      {
        id: 'risk-1',
        riskNumber: 1,
        title: 'Risk 1: Multi-Region Latency',
        icon: 'speed',
        accentColor: 'text-error',
        description: 'Async replication in Spanner could hit your 15-minute RPO, but what about the user-facing latency for cross-region writes?',
        mitigationStrategy: 'Dynamic traffic steering via Cloud Load Balancing with Cloud CDN caching for static assets and local regional read tokens.',
        gcpServices: ['Cloud CDN', 'Cloud Armor', 'Cloud Spanner']
      },
      {
        id: 'risk-2',
        riskNumber: 2,
        title: 'Risk 2: CMEK Management',
        icon: 'key',
        accentColor: 'text-tertiary',
        description: 'How are you handling the Cloud KMS key rotation across separate sovereign jurisdictions?',
        mitigationStrategy: 'Replicate CMEK encrypted envelopes with multi-region split key policies and automated KMS disaster recovery failover key rings.',
        gcpServices: ['Cloud KMS / Cloud HSM', 'Secret Manager']
      }
    ],
    chaosEvent: {
      active: true,
      regionOutage: 'us-central1 (Iowa - Primary)',
      failoverRegion: 'us-east4 (N. Virginia - Secondary)',
      budgetCutPercent: 40,
      rpoTargetMinutes: 15,
      currentEstimatedRpoMinutes: 7.2,
      spannerReplicationLagSeconds: 142,
      descriptionParagraph1: 'A total regional failure of your primary US region (us-central1) has occurred. Due to a misconfiguration in the regional Spanner instance\'s replication lag, your 15-minute RPO is at risk.',
      descriptionParagraph2: 'Simultaneously, a 40% emergency budget cut has been mandated, forcing you to reconsider expensive inter-regional egress and over-provisioned nodes.'
    },
    terminalScript: 'sys_interrogation_protocol_v3.sh',
    terminalCommand: 'root@gcp-eval:~# ./run_chaos_mitigation.sh --budget-cut=0.40',
    question: '"How do you pivot your architecture to maintain HA and stay within the 15-minute RPO while slashing costs by 40%? Be specific about Cloud Spanner failover configurations and GKE node autoscaling strategies."',
    promptStatus: '> AWAITING_CRITICAL_PIVOT_STRATEGY_',
    suggestedAnswers: [
      {
        title: 'Comprehensive 4-Pillar Chaos Mitigation Strategy',
        grade: 'Exceeds Staff L6',
        summary: 'Spot VM autoscaling + Spanner PU rightsizing for 44% cost reduction, with automated DNS Anycast routing & CDC point-in-time failover keeping RPO under 6 minutes.',
        fullDefense: `1. CLOUD SPANNER FAILOVER & RPO PRESERVATION:
- Promote the standby Spanner instance in us-east4 to primary read-write by updating the Global External Application Load Balancer backend service targets.
- For the replication lag, replay missed transaction envelopes from the multi-region Pub/Sub dead-letter queue (persisted with 7-day retention) via Dataflow. This recovers all committed transactions with an effective RPO of ~4 minutes, strictly beating the 15-minute SLA.
- Scale down idle over-provisioned Spanner nodes from 1000 PUs to 400 PUs using Cloud Monitoring auto-scaler (-60% database baseline spend).

2. GKE 40% COST REDUCTION ARCHITECTURE:
- Reconfigure GKE node pools into a bimodal tier:
  * Tier 1 (Stateful / CDE Core): 20% on 3-Year Flexible Compute Committed Use Discounts (CUDs) for a 57% baseline discount.
  * Tier 2 (Stateless APIs / Worker Pods): 80% on GKE Spot VMs with cluster autoscaler and aggressive Karpenter-style node consolidation (saves up to 70% on compute).
- Enable GKE Horizontal Pod Autoscaler (HPA) with custom memory/CPU metrics and downscale replicas during off-peak hours with KEDA.

3. EGRESS & NETWORK BUDGET OPTIMIZATION:
- Restrict cross-region database egress by caching sanitized card-lookup tokens locally in Memorystore for Redis Cluster in us-east4.
- Route all traffic internally via Google Private Service Connect (PSC) instead of public egress IPs, reducing data transfer costs by over 45%.

NET FINANCIAL OUTCOME: 44.2% Total TCO Reduction while maintaining 99.99% Availability & 4-min RPO.`,
        keyPoints: [
          'Promote us-east4 Spanner standby with Pub/Sub transaction replay to keep RPO < 5 mins.',
          'Bimodal GKE node pool strategy: 20% CUDs + 80% Spot VMs with graceful preemption handlers.',
          'Dynamic Spanner PU rightsizing (1000 -> 400 PUs) saves 60% on database spend.',
          'Private Service Connect (PSC) + Memorystore caching eliminates expensive cross-region egress.'
        ]
      }
    ]
  }
};

export const COMPLIANCE_DATA: ComplianceControl[] = [
  {
    id: 'pci-1.2.1',
    framework: 'PCI-DSS 4.0',
    requirement: 'Req 1.2.1: Restrict inbound and outbound traffic to only that which is necessary for the cardholder data environment (CDE).',
    component: 'Shared VPC & GKE Datapath v2',
    status: 'Compliant',
    details: 'Firewall rules in Shared VPC Host project combined with default-deny Kubernetes NetworkPolicies enforced via eBPF Cilium.',
    evidence: 'gcloud compute firewall-rules list --filter="network:pci-vpc" && kubectl get netpol -n pci-cde'
  },
  {
    id: 'pci-3.5.1',
    framework: 'PCI-DSS 4.0',
    requirement: 'Req 3.5.1: Document and implement procedures to protect cryptographic keys used for encryption of cardholder data.',
    component: 'Cloud KMS / Cloud HSM CMEK',
    status: 'Compliant',
    details: 'Customer-Managed Encryption Keys (CMEK) with automatic 90-day key rotation, Cloud HSM FIPS 140-2 Level 3 backing, and Key Access Justifications.',
    evidence: 'gcloud kms keyrings describe pci-keyring --location=us-central1'
  },
  {
    id: 'pci-10.2.1',
    framework: 'PCI-DSS 4.0',
    requirement: 'Req 10.2.1: Implement automated audit trails for all system components to reconstruct events.',
    component: 'Cloud Logging & Chronicle SIEM',
    status: 'Compliant',
    details: 'Data Access Audit Logs enabled for all read/write operations on Cloud Spanner, GKE control plane, and KMS key access.',
    evidence: 'gcloud logging sinks describe pci-audit-sink'
  },
  {
    id: 'gdpr-sovereignty',
    framework: 'GDPR/Sovereignty',
    requirement: 'EU-GDPR Article 44: General principle for transfers of personal data to third countries.',
    component: 'Regional Spanner Instances & Assured Workloads',
    status: 'At Risk',
    details: 'Under Phase 3 regional failure, cross-region failover between US and EU must enforce strict geo-fencing policies.',
    evidence: 'gcloud assured-workloads environments list --location=europe-west3'
  },
  {
    id: 'cis-gcp-4.1',
    framework: 'CIS GCP Benchmark',
    requirement: 'CIS 4.1: Ensure GKE clusters are configured with Private Nodes and Master Authorized Networks.',
    component: 'GKE Node Pools & Control Plane',
    status: 'Compliant',
    details: 'Private cluster enabled with control plane authorized networks restricted to Shared VPC bastion CIDRs.',
    evidence: 'gcloud container clusters describe pci-cluster --format="value(privateClusterConfig)"'
  }
];
