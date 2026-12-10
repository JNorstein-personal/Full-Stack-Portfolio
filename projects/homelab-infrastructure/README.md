# Self-Hosted Linux Infrastructure, Networking & Homelab Administration

The Loreweaver Homelab is an operational, self-managed Linux infrastructure environment supporting personal computing, remote administration, web applications, storage, identity management, and game-server hosting. It also serves as the initial application and data-services platform for Loreweaver Creations.

This portfolio project focuses on infrastructure engineering and systems administration rather than authorship of the third-party applications it hosts. Its development has included network restructuring, security hardening, storage migration, service deployment, disaster-recovery planning and implementation, and operational troubleshooting.

**Status:** Operational — Infrastructure Readiness Phase −1 complete. The optimized baseline is ready for subsequent application development and deployment under the Loreweaver Homelab Platform Readiness and Optimization Plan (December 8, 2026). Ongoing maintenance and workload-specific release validation remain necessary.

## Physical and Software Architecture

| Component | Configuration |
| --- | --- |
| Server | GMKtec NucBox M6 Ultra |
| Processor | AMD Ryzen 5 7640HS, 6 cores / 12 threads |
| Memory | 32 GB DDR5; 8 GiB conventional swap |
| Graphics | Integrated Radeon graphics; 2 GiB reported VRAM allocation |
| Internal storage | 512 GB NVMe SSD |
| Bulk storage | Samsung T9 2 TB portable SSD, ext4 |
| Operating system | Ubuntu 26.04 LTS |
| Network perimeter | NanoPi R4S running OpenWrt/FriendlyWrt |
| LAN and wireless | TP-Link Ethernet switch, Ubiquiti UniFi U6+ access point |
| Application runtime | Docker and Docker Compose |
| Wireless management runtime | Rootless Podman / UniFi OS Server |

The NanoPi remains the private LAN gateway, routing, DHCP/DNS, firewall and NAT authority. UniFi manages the wireless infrastructure without replacing the router. Wired Ethernet is the primary server connection; household Wi-Fi provides fallback connectivity.

The current hardware is retained as the initial platform host. CPU, memory, storage and network expansion are governed by measured contention, capacity and availability requirements rather than speculative purchasing.

## Network and Security Architecture

The environment separates public access, private administration and protected application/data services.

```text
Internet
  |-- Cloudflare Tunnel --> loopback application origins --> approved web services
  |-- Explicit WAN forwarding --> Palworld gameplay only (UDP 8211)
  `-- Tailscale --> authorized private management paths

OpenWrt-managed LAN
  |-- Ubuntu server / container networks
  |-- UniFi wireless access layer
  `-- Trusted administration workstation

Protected service networks and storage
  `-- Application databases, persistent state, protected APIs and resources
```

- OpenWrt WAN/NAT/firewall policy, IPv6 exposure, and direct Internet forwarding are audited and documented.
- Tailscale authorization distinguishes infrastructure administrators, internal users, collaborator devices and service identities; ordinary application access does not confer administrative access.
- Host firewall rules complement tailnet and router policy. Docker port publication and IPv4/IPv6 exposure are considered explicitly.
- Conventional OpenSSH uses dedicated public-key authentication over trusted LAN and Tailscale paths.
- Cloudflare Tunnel provides controlled HTTPS ingress to approved origins, with Cloudflare Access and application authentication where appropriate. Hostname/path mappings, audiences and access requirements are documented.
- Application backends use localhost-only or isolated origins where appropriate. PostgreSQL containers are not directly published on the host network.
- Obsolete standalone WireGuard infrastructure and redundant firewall/forwarding rules were retired after replacement paths were validated.

Public web access does not require membership in the administrative tailnet. Any exception to the controlled web-ingress pattern requires a documented operational need and narrowly scoped exposure.

## Hosted and Managed Services

| Area | Services |
| --- | --- |
| Storage and collaboration | Nextcloud |
| Persistence and identity | PostgreSQL, Keycloak |
| Web hosting | Loreweaver Creations website and Norstein-Dashiell wedding application; Cloudflare Tunnel |
| Administration | OpenSSH, Cockpit, Portainer, GNOME Remote Desktop / Remote Login |
| Network management | Tailscale, OpenWrt/FriendlyWrt, UniFi Network |
| Observability | Uptime Kuma, Cockpit/PCP, systemd/journald, SMART, container health checks |
| Other services | CUPS, Palworld dedicated server |

The platform is prepared for additional conventional applications, including the planned Loreweaver Creations platform and H/exicon authoritative multiplayer service. Their application-specific implementation and production certification are separate projects.

## Remote Administration and Identity

The trusted Windows workstation is the primary remote-administration client. SSH, Cockpit and Portainer remain private, with LAN SSH available as a recovery path. GNOME Desktop Sharing provides access to the actual server desktop session; GNOME Remote Login is retained as a fallback rather than substituting an unrelated remote session for the same-console workflow.

The completed readiness baseline includes review of autologin, locking, suspend, keyring and physical-security implications, together with reboot validation and documented recovery access. RDP listeners are restricted to authorized private paths, not published to the Internet.

Keycloak provides centralized human-facing identity and OIDC integration where appropriate. Application authentication, role/group mappings, Nextcloud authentication behavior and recovery accounts are documented and validated. Application identities are separated from infrastructure administrative authority, and administrative applications are not forced into centralized authentication merely for architectural uniformity.

## Storage Architecture

The storage design separates latency-sensitive state from bulk resources.

- **Internal NVMe:** operating system, container runtime, deployment code, application databases, frequently accessed service state and indexes.
- **Samsung T9 SSD:** Nextcloud user data, large documents, project assets, protected source corpora, media, archives and backup staging. The SSD uses an ext4 filesystem, persistent UUID-based mounting and service-specific permissions.

The T9 replaces the previous external data disk and is primary storage, not an independent disaster-recovery destination. The historical storage migration and recovery work included staging, integrity checks, coordinated application/database recovery points and rollback preservation.

New service layouts follow these conventions where appropriate; existing services are moved only for an operational benefit.

| Directory | Purpose |
| --- | --- |
| `/etc/loreweaver/` | Protected configuration and secret references |
| `/opt/loreweaver/` | Application/deployment code, Compose definitions and scripts |
| `/var/lib/loreweaver/` | Latency-sensitive persistent application state |
| `/srv/loreweaver/` | Bulk persistent data, project resources, archives and backup staging |

The legacy archive is classified as historical, non-active and non-authoritative. Its protection is defined independently of future curation; it is not automatically promoted into an active project or AI retrieval corpus.

## Workstation Synchronization

Selected Windows working folders synchronize bidirectionally through the official Nextcloud Desktop client, retaining ordinary locally accessible files while allowing approved edits from other devices to synchronize back to the workstation.

The validated synchronization design covers folder selection, bidirectional editing, conflict handling, deletion and version recovery. Frequently used documents are kept locally available; large or infrequently used collections may use selective virtual-file handling where appropriate. Active code repositories remain under Git-based version control; generated dependency and build directories are excluded from routine document synchronization.

Synchronization is not backup: deletions or corruption can propagate across devices. Nextcloud's trash and version history complement, but do not replace, independent recovery copies. Other applications must access Nextcloud resources through approved interfaces rather than directly modifying its internal data directory.

## Backup and Disaster Recovery

The readiness program establishes automated, encrypted, versioned independent backup and recovery for protected data, with retention, integrity checks, failure logging and visible alerts. The backup architecture distinguishes the following protection classes:

| Tier | Data classification | Protection policy |
| --- | --- | --- |
| A | Critical business, authentication, application and recovery state | Automated, encrypted, versioned, independent and restore-tested |
| B | Active user and project data, including documents and manuscripts | Regular versioned independent protection |
| C | Historical and dormant archives | Independent protection with suitable long-term retention |
| D | Reproducible images, dependencies, caches and regenerable artifacts | Generally rebuilt rather than backed up |

The restic-based backup approach separates independent recovery copies from same-host staging. Nextcloud recovery encompasses its database, configuration, user data and necessary custom applications across both server drives. Application-specific procedures, including Palworld saves and Keycloak recovery state, supplement the broader protection model.

The completed infrastructure gate includes removal of obsolete backup automation, validation of independent recovery coverage, backup monitoring and successful isolated restoration testing. Recovery is treated as an ongoing operational responsibility, including recurring restore tests and review of destination capacity and retention. A second disk attached to the same server is not treated as disaster recovery; geographically independent protection is a distinct objective from local device independence.

## Palworld Dedicated Server

The Palworld workload was rebuilt and production-certified in November 2026. The deployment uses Docker, persistent world/server configuration, dynamic DNS, automated save backups and a restart policy of `unless-stopped`.

- UDP 8211 is the deliberate public gameplay exception, validated externally through the router and host firewall.
- The REST management and health interface (TCP 8212) remains bound to localhost; RCON is disabled.
- Public DNS, external connectivity, health responses, configuration, backup scheduling and firewall behavior were validated during production certification.

This workload illustrates the distinction between real-time game traffic and ordinary HTTP application ingress. Future game services do not automatically inherit the Palworld port-forwarding model.

## Monitoring, Maintenance and Resource Governance

Existing observability tools monitor service health, storage health and temperature, free capacity, backup outcomes, container behavior, connectivity and host resource pressure. The platform prioritizes identified monitoring needs over introducing unnecessary observability infrastructure.

Workloads are classified by operational priority:

1. **Infrastructure critical:** identity, critical databases, connectivity and monitoring.
2. **Interactive production:** web applications, Nextcloud and other active application services.
3. **Batch/deferrable:** backups, maintenance, ingestion, indexing and large imports.
4. **Interruptible:** optional workloads such as Palworld.

Scheduling and operational priorities precede arbitrary hard resource caps. New workload limits and hardware upgrades are justified through measurement. LAN negotiation has been investigated and documented; network upgrades depend on demonstrated throughput constraints.

Ubuntu patching and controlled reboot validation are part of the standard maintenance process. Validation covers mounts, container runtimes, private/public connectivity, authentication, existing web applications, storage services, game services and remote administration.

## Platform Readiness and Future Compute

The completed Phase −1 baseline includes PostgreSQL/pgvector compatibility validation, candidate local-model benchmarking, and assessment of headroom for existing services. These are infrastructure feasibility checks, not deployment of a production Lor-E assistant or commitment to a particular model.

The Homelab is the intended initial host for conventional Loreweaver services, shared platform data, authentication, the public website and H/exicon. Substantial Lor-E inference is reserved for a future dedicated compute environment once model requirements, performance and economics justify it. A possible general-purpose RAM expansion is independent of that procurement decision.

The infrastructure readiness plan governs the environment; each application retains its own architecture, access contracts, database identities, staging, recovery and release gates. No application inherits unrestricted access simply because it shares a physical host.

## Operational Method

Consequential infrastructure changes follow an inspection-first workflow:

1. Inspect current state and dependencies.
2. Capture rollback state and document the intended change.
3. Make the minimum necessary modification.
4. Validate locally and from the intended remote client.
5. Reboot-test where relevant and verify recovery access.
6. Confirm rollback remains possible and document the authoritative final state.

Public services are tested from a genuinely external network when applicable. The live-system audit remains authoritative for actual configuration; the readiness plan governs the intended operating baseline.

## Portfolio Focus

This project demonstrates Linux administration; Ethernet/Wi-Fi networking; routing, NAT, DNS and firewall policy; containerization; private overlay networking; secure public ingress; OIDC and application identity; storage and filesystem administration; independent backup and restoration; operational monitoring; service deployment; troubleshooting; and disciplined technical change management.

## Repository Scope and Secret Handling

The repository contains documentation and may contain sanitized representative configuration. It excludes credentials, private keys, authentication tokens, tunnel secrets, live environment files, private user data, databases, backup archives and sensitive live trust-policy values. The repository is not a substitute for protected operational records or recovery storage.

## Development and Third-Party Software

Developed and maintained by Joshua Norstein. AI-assisted tools may support research, planning, documentation, configuration review and troubleshooting. Infrastructure decisions, execution, testing, validation and maintenance remain the project author's responsibility.

Third-party software is operated and integrated under its applicable licenses. The project does not claim authorship of Ubuntu, OpenWrt, Docker, Podman, Nextcloud, PostgreSQL, Keycloak, restic, UniFi, Tailscale, Cloudflare services, Palworld or other hosted dependencies.
