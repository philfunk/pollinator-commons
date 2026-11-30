# Pollinator Commons

> Pollinator Commons is a twelve-week research program for residents. It investigates one narrow app interaction before considering scale: participants contribute a small observation and receive one explainable, actionable recommendation.

## Original idea

A community app that combines urban ecology and civic sensing to help residents restore pollinator habitats using low-cost sensors and satellite maps

## Research thesis

By joining Urban ecology, Civic technology, Data science, Pollinator Commons turns a conventional app into a measurable field instrument. Its central bet is that participants contribute a small observation and receive one explainable, actionable recommendation, tested through field observation and ecological baseline comparison, can produce a measurable improvement over the baseline for one priority task.

## What is novel

The novelty is the reciprocal loop between participation and evidence: each app action both helps the participant and improves a shared research model. Unlike a feature-heavy product, the program treats urban ecology and civic technology as one coupled system with explicit uncertainty.

## Disciplines

- Urban ecology
- Civic technology
- Data science

## Research questions

- How does the proposed interaction change the priority behavior or decision for residents?
- What can urban ecology and civic technology reveal together that either discipline misses alone?
- Under what conditions does the simplest model outperform participant intuition or a non-digital baseline?
- How do accessibility, consent, and data quality shape who benefits from the system?

## Work packages

### Frame & baseline · Weeks 01–02

Recruit a small first cohort and document the current workflow with field observation and ecological baseline comparison.

**Output:** A protocol, baseline dataset, consent flow, and one prioritized research question.

### Co-design & instrument · Weeks 03–05

Prototype the smallest interaction with residents, using only public datasets and a small consented pilot dataset.

**Output:** An accessible clickable prototype and a tested data/instrumentation plan.

### Build & validate · Weeks 06–09

Implement the core loop and compare it with a simple baseline using participatory design and community-led pilots.

**Output:** A working web app, reproducible analysis notebook, and interim validation results.

### Pilot & publish · Weeks 11–12

Run a bounded field pilot, evaluate whether a measurable improvement over the baseline for one priority task, and document limitations.

**Output:** A public research report, evaluated prototype, anonymized examples, and next-scale criteria.

## Evaluation

| Metric | Target | Method |
| --- | --- | --- |
| Useful task completion | ≥ 80% without facilitator help | Moderated task test with a diverse pilot cohort |
| change in species activity or habitat quality at pilot sites | Directional improvement over baseline; report uncertainty | field observation and ecological baseline comparison |
| Repeat participation | ≥ 50% return for a second session | Privacy-preserving event counts and optional diary study |
| Reproducibility | One-command build and documented analysis | Clean-checkout reproduction and automated CI build |

## Risks and mitigations

- **The pilot produces sparse, biased, or unusable evidence.** Start with public datasets and a small consented pilot dataset; publish missingness and compare against a simple baseline.
- **Interdisciplinary scope expands beyond twelve weeks.** Freeze one cohort, one interaction, one primary outcome, and at most two pilot sites.
- **Participants are excluded, surveilled, or overpromised a benefit.** informed consent, data minimization, accessible interaction, and an opt-out path
- **A positive usage result is mistaken for domain impact.** Report usability separately from change in species activity or habitat quality at pilot sites and retain negative results.

## Research safeguards

- informed consent, data minimization, accessible interaction, and an opt-out path
- No automated high-stakes decisions; show uncertainty and a human escalation path.
- Publish a model/data card with known blind spots and do not infer causal impact from a small pilot.
