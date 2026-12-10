# Loreweaver Creations — Public Web Platform

Loreweaver Creations is a planned public-facing web and information platform supporting the company's interconnected creative, critical, technological and publishing activities. The website is intended to become the public interface to a wider ecosystem rather than a collection of unrelated pages or services.

The platform is being designed to connect creative works, reviews, curated wiki material, recommendations, podcasts, articles, the Loreweaver Method and approved public project information through consistent entity identities, reusable interfaces and controlled data access.

**Status:** Shared architecture and pre-implementation planning (Phase 0 preparation). The existing website is a starting point, not evidence that the expanded public platform has been implemented. The governing master plan establishes the implementation sequence; the current documentation does not establish completion of the new platform's architecture or production-release gates.

## Platform Objectives

The wider Loreweaver ecosystem encompasses four connected functions:

- **Creator:** presentation of Loreweaver-owned creative projects and published works.
- **Critic and Curator:** reviews, narrative-media information, wiki content, recommendations and contextual relationships.
- **Technology Platform:** shared information architecture, application services and eventual integration of Lor-E.
- **Publisher and Collaborator:** the Loreweaver Method, publishing operations and future appropriately scoped author/collaborator interfaces.

The website should make the relationships among these activities intelligible to its audience, while protecting information that does not belong in a public application. Publishing-contract, rights, financial and operational decisions remain subject to the business roadmap and applicable research rather than being prematurely fixed in software.

## Shared Information Architecture

A central engineering principle is **one canonical identity, many representations**. A work discussed in a review, podcast episode, wiki article or recommendation should retain the same canonical identity rather than becoming several unrelated records.

The proposed information model includes works, creators, contributors, series/franchises, media, genres, themes, reviews, sources, recommendations, podcast episodes, articles and Loreweaver projects. The actual schema, taxonomy and identifiers will be formalized before production implementation.

```text
Canonical identities and relationships
                 |
     Shared platform services and policy
                 |
   +-------------+--------------+
   |                            |
Public web platform       Authorized internal /
   |                      collaborator services
   |                            |
Public canonical data     Protected repositories
   |
Future Public Lor-E integration
```

Canonical identity is not equivalent to permission. Public content, internal operations, unpublished creative material, source code, contractual/personnel information and conversation memory belong to different trust zones. The website accesses only approved public records through authorized application services.

Source provenance, content approval and knowledge-state distinctions are shared with Lor-E. Inferred or generated content must not silently enter the public canonical corpus.

## Planned Public Capabilities

The master plan identifies these initial content families as planning categories, not finalized navigation or route names:

| Area | Intended function |
| --- | --- |
| Home and About | Public identity, organization and guiding principles |
| Works | Catalog and presentation of Loreweaver projects and creative works |
| Reviews | Structured, attributable critical assessments |
| Wiki | Curated narrative-media information and related entities |
| Podcast | Episodes, contributors and links to relevant works and articles |
| Loreweaver Method | Articles and documentation of the cooperative publishing approach |
| Support and Contact | Appropriate audience and organization contact pathways |
| Lor-E | Reserved future integration for source-aware public assistance and discovery |

Recommendation relationships, curated corpus growth, source display and cross-content discovery are intended to make these areas reinforce one another. The scope of public accounts, community functionality, commerce, creator profiles and specialized application integration remains subject to design and stage-gate decisions.

## Design and Accessibility

Historical Loreweaver Publications materials provide design inheritance, not authoritative technical implementation. The historical sitemap informs information architecture, wireframes inform layout and interaction, and the later Figma-derived design informs visual character. Legacy code is not automatically reused.

The shared design-system work will establish navigation, responsive behavior, typography, color tokens, reusable component patterns, accessible interaction, motion rules and specialized-application integration. Accessibility and usability are engineering requirements throughout development, not post-launch cosmetic additions.

The Lor-E avatar's separate animation/state specification governs its eventual visual integration. The public website must remain usable and coherent when Lor-E is absent or unavailable.

## Technology Direction

The existing website project uses React/Vite and JavaScript-oriented web development. For the expanded platform, the master plan establishes preferred technology candidates that remain subject to validation:

| Layer | Proposed baseline |
| --- | --- |
| Frontend | React, TypeScript; Vite as existing frontend tooling |
| Application services | Node.js, TypeScript |
| Relational persistence | PostgreSQL |
| Vector retrieval, where required | pgvector |
| Deployment | Ubuntu, Docker / Docker Compose |
| Infrastructure integration | Cloudflare Tunnel, controlled application origins, private service networks and appropriate authentication |

The public platform should use modular application services, versioned data/identity contracts, reusable interface components and separate staging and production state. Its database identity and access scope must be explicit; unrelated applications do not share unrestricted database access merely because they share the Homelab.

## Relationship to Lor-E

The public platform and Lor-E share canonical identities, repository boundaries, permission rules, provenance, service contracts and design language. They do not have to reach production simultaneously.

The optimized Loreweaver Homelab is intended to host the website and conventional platform services. Substantial Lor-E inference is deferred until dedicated compute is justified and acquired. The website can therefore proceed on the shared foundation without waiting for Internal Lor-E Production Alpha or Public Lor-E Beta.

The initial public release may omit the assistant, reserve its integration point, or describe the project without exposing unfinished AI functionality. A mock or incomplete assistant must not be presented as a production service.

## Development Roadmap

The final Immediate Execution Sequence in the master plan governs practical development order.

1. Consolidate governance and define the Loreweaver Standard, review principles and AI policy.
2. Specify shared canonical information architecture, repository classification, identity/permission policy and technology choices.
3. Establish application infrastructure and the inherited/shared design system.
4. Implement and verify the core platform vertical slice and evidence/provenance engine without mandatory model inference.
5. Build the public platform minimum viable architecture, seed the curated corpus and develop recommendation relationships.
6. Integrate podcast and related public content, then launch the first public ecosystem once its security, accessibility, data and operational gates are met.
7. Support Loreweaver-owned publishing proof of concept, refine the Loreweaver Method and later establish legal/contractor/rights infrastructure and the closed external-author pilot before wider press operations.

The current documentation establishes this roadmap, not completion of the listed implementation phases. Website-specific staging, deployment, testing and restoration remain required even after Homelab readiness is established.

## Portfolio Focus

The project combines full-stack web engineering, information architecture, relational data modeling, API/service integration, responsive and accessible UI/UX, component design, security boundaries, source provenance, self-hosted deployment and long-term maintainability. The objective is a durable public platform whose shared architecture can support future Loreweaver applications without repeated structural rewrites.

## Governing Documentation

- Loreweaver Creations Platform and Lor-E Comprehensive Development & Deployment Master Plan — governing technical architecture and sequencing.
- Loreweaver Homelab Platform Readiness and Optimization Plan — governing infrastructure baseline.
- Loreweaver Creations business roadmap and Loreweaver Method — company objectives and publishing principles, as incorporated by the master plan.
- Historical Loreweaver design materials — design inheritance, not governing implementation.
- Lor-E Avatar Animation and State Language Specification — future mascot integration.

## Development Note

Developed by Joshua Norstein. AI-assisted tools may support planning, research, debugging, documentation and code review. Architectural decisions, implementation, testing, deployment and maintenance remain the responsibility of the project author.
