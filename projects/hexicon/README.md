# H/exicon — Asynchronous Multiplayer Word Strategy Game

H/exicon is a turn-based, multidirectional word-building strategy game for 2–12 players on an expanding hexagonal board. Players construct words, exploit bonus spaces, unlock new territory and use Build Tiles to alter existing letter stacks while competing for the highest score.

The project adapts the game into a cross-platform software system with authoritative asynchronous online multiplayer and local play using the same game rules. Its engineering objective is to implement a reusable, deterministic C# rules system independent of the graphical engine, with Godot providing the interactive client.

**Status:** Canonical rules, technical requirements and development/deployment planning established; clean implementation pending. The current specifications supersede the legacy implementation, and do not establish completion of the new repository bootstrap, domain engine, clients or multiplayer service.

## Gameplay Design

The canonical Formal Rules Specification defines the game and controls rule evaluation across all implementations.

- A complete 5,941-hex board is generated logically at match initialization using axial coordinates. Six Board Tiers have radii 14, 20, 26, 32, 38 and 44; only Tier 1 is initially playable. Fog of War hides inactive territory, and expansion changes accessibility rather than board geometry.
- The approved irregular bonus-coordinate dataset is preserved as canonical data; the layout must not be artificially symmetrized.
- Base Tiles construct words; Build Tiles replace active letters through stacking and can alter existing intersections. Blank Tiles are zero-value flexible letters and may represent different valid letters in crossing words.
- Word evaluation includes multidirectional placement, primary and secondary words, bonus scoring, and Walls that can arise at invalid secondary intersections and later be nullified through legal Build placement.
- Configurable match settings, tile inventories and Chest progression, Play/Draw actions, voting, Supplemental Dictionary behavior, Final Round, endgame and tiebreaker resolution are governed by the canonical rules.

The player-facing Gameplay Rules explain the game; the Formal Rules Specification prevails where presentation or interpretation differs. This README is an overview rather than a complete rulebook.

## Target Platforms and Technology

| Area | Planned baseline |
| --- | --- |
| Graphical client | Godot 4.7.2 .NET |
| Language and runtime | C#, .NET 10 LTS |
| Authoritative service | ASP.NET Core |
| Persistence | PostgreSQL 16; isolated persistence adapter (EF Core or equivalent) |
| Tests | xUnit or equivalent, automated .NET tests |
| Network protocol | Versioned HTTPS client/server contracts |
| Deployment | Ubuntu Linux, Docker / Docker Compose |
| Source control | Git / GitHub |
| Client targets | Windows, Linux and Android, including mixed-platform matches |

These are the specified implementation targets, not a claim of a completed build or verified cross-platform export. Godot and .NET versions are to be pinned and upgrades tested deliberately.

## Engine-Independent Architecture

The project is designed as a C# software system that uses Godot for presentation rather than a Godot project with gameplay authority embedded in Nodes or scenes.

```text
Godot client (Windows / Linux / Android)
                    |
              IGameAuthority
             /              \
 LocalGameAuthority     RemoteGameAuthority
       |                       |
       |                  HTTPS contracts
       |                       |
       |                 ASP.NET Core server
       |                       |
       +-------> Application <+
                    |
                  Domain
                    ^
           Infrastructure adapters
          (persistence, dictionary,
           clock, randomization, etc.)
```

Planned solution responsibilities:

| Project | Responsibility |
| --- | --- |
| `Hexicon.Domain` | Canonical game rules, coordinates, tiles, Match State, deterministic state transitions and scoring |
| `Hexicon.Application` | Use cases, commands and dependency interfaces |
| `Hexicon.Contracts` | Versioned command/response DTOs, public/private state projections and protocol contracts |
| `Hexicon.Client.Core` | Local and remote authority adapters behind a common interface |
| `Hexicon.Infrastructure` | Persistence, transactions, dictionaries, event history, randomization and operational adapters |
| `Hexicon.Server` | Authoritative ASP.NET Core service, session identity, authorization, concurrency and health |
| `Hexicon.Godot` | Rendering, board/camera interaction, input, menus, audio, animation and accessible presentation |

Domain and Application logic must remain independent of Godot. Local authority invokes the same rules in-process; remote authority submits intents to the server. Clients never determine final scores, legal-move outcomes, tile draws, votes, tier unlocks or match winners.

## Asynchronous Multiplayer and Persistence

The authoritative service is designed for persistent matches that can continue across client disconnects, server restarts and different supported platforms. It owns validation and state transitions; clients consume authorized projections rather than unrestricted Match State.

The design includes transactional persistence, versioned rulesets and database migrations, command idempotency, stale-state handling, deterministic randomization records, reconnect/resume behavior, vote processing and private player-state protection. Notifications may supplement HTTPS refresh, but the game does not require continuous peer-to-peer or real-time state synchronization.

Player/session identity is separated from gameplay logic. The final production identity provider remains a design decision; public players must not need infrastructure administrative privileges or Tailscale membership.

## Homelab Deployment

The Loreweaver Homelab Platform Readiness and Optimization Plan governs infrastructure requirements. H/exicon is intended to run as an isolated conventional workload on that host, alongside other applications, without depending on dedicated Lor-E inference hardware.

The production design calls for:

- an isolated ASP.NET Core API and PostgreSQL application database, with separate credentials and private database networking;
- localhost-bound API origin and an approved Cloudflare Tunnel HTTPS route, without an additional OpenWrt WAN port forward;
- distinct private staging and production services, credentials and persistent state;
- versioned container deployments, transactional migrations, health monitoring and controlled rollback;
- independent backup of authoritative game/account/configuration state, tested restoration, reboot validation and monitoring of workload impact on the shared host.

The current plan establishes intended architecture; it does not certify a running H/exicon production service. Actual deployment remains dependent on both infrastructure baseline verification and the game's own release gates.

## Development Roadmap

The Development and Deployment Plan (December 8, 2026) defines the clean implementation path from an empty repository. Legacy game code is non-authoritative except for explicitly retained canonical datasets, such as approved bonus coordinates. Historical code may inform intent but is not a foundation for the new architecture.

The immediate next step is to record the Homelab readiness baseline (Phase −1), then undertake Phase 0: repository and toolchain bootstrap. Establish the solution, minimal engine-independent board/coordinate primitives and automated tests; prove the same shared C# assembly works in Godot exports on Windows, Linux and a physical Android device, including an HTTPS request to a trivial development endpoint. This early cross-platform proof precedes substantive gameplay work.

| Milestone | Planned result |
| --- | --- |
| A — Phases 0–6 | Engine-independent, tested rules kernel |
| B — Phases 7–9 | Application command layer, local authority and authoritative server |
| C — Phases 10–15 | Playable Godot local-match vertical slice |
| D — Phases 16–18 | Online asynchronous crossplay alpha |
| E — Phases 19–22 | Rules-complete crossplay beta with responsive UX and export/test matrix |
| F — Phases 23–24 | Homelab production release candidate, operational and recovery validation |

No milestone is represented as completed merely because the associated requirements and plans have been written.

## Verification and Release Criteria

Testing is intended to cover canonical data, coordinate geometry, tile economy, legal/illegal placements, Blank and Wall behavior, Build and scoring rules, votes, turn/round progression, endgame/tiebreakers, deterministic replay, authorization, stale/duplicate commands, database transactions and recovery.

A production release requires complete match testing across Windows, Linux and Android, including mixed-platform matches; private-state isolation; persistent reconnect and restart recovery; versioned contracts and migrations; controlled deployment; restore testing; and operational monitoring. Rendering a playable board alone is not sufficient to demonstrate rules conformance or multiplayer readiness.

## Governing Documentation

| Document | Authority |
| --- | --- |
| H/exicon Comprehensive Formal Rules Specification | Canonical gameplay rules and invariants |
| H/exicon Conforming Technical Requirements Specification | Required functional, architectural and quality behavior |
| H/exicon Gameplay Rules for Players | Player-facing explanation of the canonical rules |
| H/exicon Development and Deployment Plan | Implementation sequence, software architecture, testing and production operations |
| Loreweaver Homelab Platform Readiness and Optimization Plan | Governing infrastructure, security and recovery baseline |

## Portfolio Focus and Development Note

H/exicon demonstrates software-engineering design for interactive systems: C# domain modeling, deterministic state machines, hexagonal geometry, rule validation, reusable presentation boundaries, API design, transactional persistence, cross-platform testing and self-hosted deployment planning.

Developed by Joshua Norstein. AI-assisted tools may support planning, debugging, documentation and code review. Game rules, architecture, implementation, testing and final design decisions remain under the project author's control.
