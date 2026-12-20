# Loreweaver Homelab Infrastructure

This folder documents the Loreweaver homelab: an Ubuntu server administered from a Windows workstation. The active work is the Homelab Platform Readiness and Optimization Plan (Phase −1).

## This repository is public

- Never commit IP addresses, hostnames, usernames, account names, key paths, passwords, tokens, or any server or workstation details.
- Private material belongs only in `Planning/`, which git ignores.
- Before any commit, check that no private detail has leaked into a tracked file.

## Current plan and state

@Planning/project-plan.md

Read `Planning/project-plan.md` at the start of every session. It holds the current status, the decisions made so far, and the next actions. The source documents it names are also in `Planning/`.

## Working rules

- Do not run commands against the server or change system configuration yourself. Give the user one command, or one small read-only batch, at a time. Wait for the pasted output and evaluate it before giving the next one.
- Label any command that changes something before the user runs it. Do read-only checks first.
- Follow the change-control workflow: inspect → capture rollback → document → minimum change → validate → confirm rollback → record the final state.
- After each work session, update `Planning/project-plan.md` with what changed, what was verified, and the next action.
- `README.md` in this folder is out of date on purpose. Do not edit it until the project is complete.
