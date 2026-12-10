# Lor-E — Permission-Aware Knowledge and AI Orchestration System

Lor-E is a planned self-hosted, retrieval-augmented knowledge and AI orchestration system within the Loreweaver Creations platform. It is designed to support project-aware assistance, research, document retrieval, knowledge curation and discovery while respecting the information and capabilities available to each authenticated user.

Rather than building a foundation model or another unrestricted chatbot, Lor-E integrates structured information, deterministic application logic, retrieval, appropriately scaled language models and approved external resources through a policy-controlled orchestration layer.

Lor-E is not an acronym. The name derives from Loreweaver, with an additional E establishing its character identity.

**Status:** Architecture and pre-implementation planning. The comprehensive development and deployment master plan supersedes the original single-user academic design where its scope conflicts with the expanded platform requirements. Production inference, the Internal Lor-E Production Alpha, and public/collaborator releases have not been established by the current documentation.

## Product Scope

One shared Lor-E core is intended to serve three distinct authorization surfaces rather than three independently developed assistants.

| Surface | Intended role | Access boundary |
| --- | --- | --- |
| Internal Lor-E | Project assistance, coding, document retrieval, research, project history, archive/wiki curation and knowledge proposals | Authorized internal repositories and capabilities; human approval by default for generated knowledge promotion |
| Public Lor-E | Public website navigation, media recommendations, reviews, wiki questions, articles, podcast and related-work discovery | Approved public corpus; bounded external context when warranted by policy |
| Collaborator Lor-E | Project-specific assistance for authorized authors and other collaborators | Explicit project scope, approved workflow information and limited capabilities; requirements derived from the closed external-author pilot |

Internal Lor-E remains the first production assistant target. Public Lor-E depends on the curated public platform and successful internal evaluation; Collaborator Lor-E additionally depends on real publishing-pilot requirements. Shared software does not imply shared information access or promotion authority.

## Architecture

```text
Internal / Public / Collaborator interfaces
                    |
        Authentication and policy context
                    |
       Application-owned orchestration layer
        |           |             |
   Structured    Permission-    Evidence and
   queries /     aware search   provenance
   cache         and retrieval  processing
        |           |             |
        +-----------+-------------+
                    |
         Replaceable processing boundary
        |           |             |
 Deterministic   Future local   Approved external
 logic / mocks   model runtime  APIs / AI services
                    |
      Source-visible response or knowledge proposal
```

The application owns authorization, resource selection and evidence rules rather than delegating unrestricted control to a probabilistic language model. The model-runtime boundary permits deterministic substitutes during development and later integration with a dedicated compute node or an approved external provider.

Lor-E shares the platform's canonical entity identifiers, repository classifications, identity model, service contracts and provenance infrastructure. Shared canonical identity does not imply that all related records are visible to every user.

## Retrieval-Augmented Generation and Persistent Context

The retrieval architecture is intended to support structured database queries, full-text search, vector/semantic search, hybrid retrieval, source-code search, document search and approved external research. Retrieval must enforce authorization before information reaches the model; filtering a response after unauthorized information has already been retrieved is not an acceptable access-control mechanism.

A representative document pipeline extracts content and metadata, divides approved resources into retrievable passages, records source identity and provenance, and generates embeddings where appropriate. Queries select eligible resources and retrieval methods before passing relevant material through the processing boundary.

Persistent information is deliberately separated:

- Canonical project and public knowledge, with immutable identifiers where appropriate.
- Protected creative, operational, technical, contractual and personnel records within distinct trust zones.
- Structured user/project memory and conversation history with scope, retention and promotion status.
- Cached and derived information with appropriate freshness and invalidation rules.

Source-code repositories remain under their development-system boundaries. Approved documents may be indexed without making Lor-E the owner of those source repositories. Historical archives are not indiscriminately ingested or promoted into active knowledge.

## Knowledge Governance, Evidence and Provenance

Retrievable information is not automatically authoritative. The proposed governance lifecycle distinguishes observed/retrieved, proposed/inferred, validated, approved canonical and superseded/retired information.

Generated classifications, relationships, summaries and decisions remain proposals by default. Internal and collaborator workflows require human approval for canonical promotion unless an authorized policy explicitly permits automatic promotion for a particular operation or field.

The evidence subsystem replaces an inflexible fixed-source-count rule with claim-specific requirements. Source authority, independence, directness, recency, corroboration, contradictions and scope can be retained as structured evidence metadata. Application logic evaluates whether the relevant policy has been satisfied; language models may help identify claims, summarize evidence and explain disagreement.

External research is policy-controlled, source-visible and non-canonical by default. For example, Public Lor-E may consult external context to interpret a reader's interests when some titles are absent from the Loreweaver corpus, without automatically treating those sources as approved Loreweaver content. Subjective editorial judgments remain attributable rather than being represented as objectively verified facts.

## Computational Proportionality

A task should use no more computational capability than reasonably necessary to complete it satisfactorily. The orchestrator chooses among direct structured retrieval, valid cached data, deterministic logic, semantic retrieval, model inference and authorized external resources according to request needs and policy.

Resource awareness is an engineering and sustainability objective, not a claim that self-hosted AI is inherently environmentally neutral. The project seeks to avoid unnecessary inference, repeated processing of large corpora and unjustified model escalation. Evaluation should consider latency, resource consumption, retrieval accuracy, source quality, and the impact of inference on other services.

## State-Driven Conversational Interface

Lor-E's planned interface uses an animated mascot as functional feedback, not merely decoration. The Avatar Animation and State Language Specification defines a miniature physical stage consisting of a stylized web, an open hardcover book and a friendly cartoon spider loosely inspired by a regal jumping spider.

The opening sequence establishes the web and book before Lor-E enters. Subsequent animation uses page turning, movement, silk and physical interactions to communicate operational and conversational states, including:

- idle, wake/reopen, acknowledgement, cached lookup, retrieval and processing;
- external research, waiting, external-resource failure and local fallback;
- evidence evaluation, knowledge proposals and canonical approval;
- clarification, response readiness and presentation;
- recoverable errors, permission boundaries, ingestion, curation, recommendations and navigation.

The dormant/collapse sequence closes the book around Lor-E; reopening returns her to the working environment. Full session closure is a separate state. The web and spider maintain fixed relative scale, while the book may vary slightly for expressive physical movement.

Animations must be driven by meaningful application states, support reduced-motion and accessible non-animation feedback, and avoid suggesting that an operation has succeeded or is occurring when it has not. The specification establishes intended behavior; completed animation assets or runtime integration are not claimed.

## Technology Direction

The following are preferred candidates to validate, not a finalized or already deployed Lor-E stack.

| Layer | Proposed baseline |
| --- | --- |
| Web interface | React, TypeScript |
| Application services | Node.js, TypeScript |
| Relational persistence | PostgreSQL |
| Vector retrieval | pgvector where appropriate |
| Future local inference | llama.cpp and measured candidate models |
| Deployment | Ubuntu, Docker / Docker Compose; authenticated compute-service integration |

The optimized Loreweaver Homelab is intended for conventional platform services and development foundations. It is not the required long-term host for substantial model inference. Candidate-runtime benchmarking establishes feasibility, not production capability.

Dedicated inference hardware and storage remain later procurement decisions based on model requirements, memory, bandwidth, latency, concurrency, isolation, power, recovery and cost. A general-purpose Homelab RAM upgrade does not satisfy that compute gate by itself.

## Development Roadmap and Current Phase

The governing master plan establishes a shared foundation before branching into the public platform and Lor-E workstreams. The present project is at the governance/architecture transition (Phase 0 preparation), with no documented completion of the subsequent implementation gates.

1. Establish governance, canonical information architecture, repository classifications, identity/capability policy and validated technology choices.
2. Establish shared infrastructure and design inheritance, then build an authenticated core vertical slice with protected ingestion, retrieval, provenance, persistence and a replaceable processing interface.
3. Implement the evidence and provenance engine and validate Lor-E-specific foundations: runtime abstraction, conversation/proposal schemas, interface shell, animation/state integration, authorized service contracts and deterministic test pathways.
4. Defer substantial production inference until the dedicated-compute readiness gate is satisfied. Non-inference platform work may proceed without waiting for that hardware.
5. Build and evaluate Internal Lor-E Production Alpha, followed by Public Lor-E Beta when the curated public corpus and security boundaries are ready.
6. Develop Collaborator Lor-E when the shared core is mature and the external-author pilot establishes actual collaborator requirements.

Phase numbers in the master plan identify bodies of work; its final Immediate Execution Sequence governs practical chronology. Architectural readiness, mocks and preliminary inference experiments must not be described as production-alpha completion.

## Verification and Portfolio Focus

Planned evaluation covers authorization and negative access tests, retrieval relevance, provenance visibility, knowledge promotion, cache freshness, model/runtime substitution, routing correctness, resource measurements, accessible state feedback, service isolation, failure handling, persistence, restoration and operational impact on other workloads.

The project demonstrates requirements engineering, modular full-stack design, information architecture, retrieval-augmented generation, semantic search, AI governance, resource-aware orchestration, privacy-conscious design, human-computer interaction and deployment planning. Its technical contribution is the original integration architecture rather than authorship of the underlying foundation models.

## Governing Documentation

- Loreweaver Creations Platform and Lor-E Comprehensive Development & Deployment Master Plan — production scope, shared architecture and implementation sequence.
- Lor-E Avatar Animation and State Language Specification — visual state language and interface behavior.
- Loreweaver Homelab Platform Readiness and Optimization Plan — infrastructure and operational baseline.
- Original CSCI 4005 project materials — historical requirements and design inheritance where consistent with the master plan.

## Development and AI Assistance

Developed by Joshua Norstein. AI-assisted tools may support planning, research, architecture exploration, debugging, documentation and code review. Architecture, implementation, evaluation, integration and release decisions remain the responsibility of the project author. Third-party models, libraries and services are subject to their applicable licenses and policies.
