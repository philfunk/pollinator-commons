import './style.css'

const program = {
  "title": "Pollinator Commons",
  "slug": "pollinator-commons",
  "idea": "A community app that combines urban ecology and civic sensing to help residents restore pollinator habitats using low-cost sensors and satellite maps",
  "summary": "Pollinator Commons is a twelve-week research program for residents. It investigates one narrow app interaction before considering scale: participants contribute a small observation and receive one explainable, actionable recommendation.",
  "thesis": "By joining Urban ecology, Civic technology, Data science, Pollinator Commons turns a conventional app into a measurable field instrument. Its central bet is that participants contribute a small observation and receive one explainable, actionable recommendation, tested through field observation and ecological baseline comparison, can produce a measurable improvement over the baseline for one priority task.",
  "novelty": "The novelty is the reciprocal loop between participation and evidence: each app action both helps the participant and improves a shared research model. Unlike a feature-heavy product, the program treats urban ecology and civic technology as one coupled system with explicit uncertainty.",
  "disciplines": [
    "Urban ecology",
    "Civic technology",
    "Data science"
  ],
  "researchQuestions": [
    "How does the proposed interaction change the priority behavior or decision for residents?",
    "What can urban ecology and civic technology reveal together that either discipline misses alone?",
    "Under what conditions does the simplest model outperform participant intuition or a non-digital baseline?",
    "How do accessibility, consent, and data quality shape who benefits from the system?"
  ],
  "workPackages": [
    {
      "name": "Frame & baseline",
      "weeks": "01–02",
      "objective": "Recruit a small first cohort and document the current workflow with field observation and ecological baseline comparison.",
      "output": "A protocol, baseline dataset, consent flow, and one prioritized research question."
    },
    {
      "name": "Co-design & instrument",
      "weeks": "03–05",
      "objective": "Prototype the smallest interaction with residents, using only public datasets and a small consented pilot dataset.",
      "output": "An accessible clickable prototype and a tested data/instrumentation plan."
    },
    {
      "name": "Build & validate",
      "weeks": "06–09",
      "objective": "Implement the core loop and compare it with a simple baseline using participatory design and community-led pilots.",
      "output": "A working web app, reproducible analysis notebook, and interim validation results."
    },
    {
      "name": "Pilot & publish",
      "weeks": "11–12",
      "objective": "Run a bounded field pilot, evaluate whether a measurable improvement over the baseline for one priority task, and document limitations.",
      "output": "A public research report, evaluated prototype, anonymized examples, and next-scale criteria."
    }
  ],
  "roadmap": [
    {
      "name": "Frame & baseline",
      "weeks": "01–02",
      "objective": "Recruit a small first cohort and document the current workflow with field observation and ecological baseline comparison.",
      "output": "A protocol, baseline dataset, consent flow, and one prioritized research question."
    },
    {
      "name": "Co-design & instrument",
      "weeks": "03–05",
      "objective": "Prototype the smallest interaction with residents, using only public datasets and a small consented pilot dataset.",
      "output": "An accessible clickable prototype and a tested data/instrumentation plan."
    },
    {
      "name": "Build & validate",
      "weeks": "06–09",
      "objective": "Implement the core loop and compare it with a simple baseline using participatory design and community-led pilots.",
      "output": "A working web app, reproducible analysis notebook, and interim validation results."
    },
    {
      "name": "Pilot & publish",
      "weeks": "11–12",
      "objective": "Run a bounded field pilot, evaluate whether a measurable improvement over the baseline for one priority task, and document limitations.",
      "output": "A public research report, evaluated prototype, anonymized examples, and next-scale criteria."
    }
  ],
  "evaluation": [
    {
      "metric": "Useful task completion",
      "target": "≥ 80% without facilitator help",
      "method": "Moderated task test with a diverse pilot cohort"
    },
    {
      "metric": "change in species activity or habitat quality at pilot sites",
      "target": "Directional improvement over baseline; report uncertainty",
      "method": "field observation and ecological baseline comparison"
    },
    {
      "metric": "Repeat participation",
      "target": "≥ 50% return for a second session",
      "method": "Privacy-preserving event counts and optional diary study"
    },
    {
      "metric": "Reproducibility",
      "target": "One-command build and documented analysis",
      "method": "Clean-checkout reproduction and automated CI build"
    }
  ],
  "risks": [
    {
      "risk": "The pilot produces sparse, biased, or unusable evidence.",
      "mitigation": "Start with public datasets and a small consented pilot dataset; publish missingness and compare against a simple baseline."
    },
    {
      "risk": "Interdisciplinary scope expands beyond twelve weeks.",
      "mitigation": "Freeze one cohort, one interaction, one primary outcome, and at most two pilot sites."
    },
    {
      "risk": "Participants are excluded, surveilled, or overpromised a benefit.",
      "mitigation": "informed consent, data minimization, accessible interaction, and an opt-out path"
    },
    {
      "risk": "A positive usage result is mistaken for domain impact.",
      "mitigation": "Report usability separately from change in species activity or habitat quality at pilot sites and retain negative results."
    }
  ],
  "safeguards": [
    "informed consent, data minimization, accessible interaction, and an opt-out path",
    "No automated high-stakes decisions; show uncertainty and a human escalation path.",
    "Publish a model/data card with known blind spots and do not infer causal impact from a small pilot."
  ]
} as const
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character] || character)
const list = (items: readonly string[]) => items.map((item) => '<li>' + escapeHtml(item) + '</li>').join('')

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <header class="topbar"><a class="brand" href="#top" aria-label="Back to top">PF / GENERATED PROGRAM</a><a href="PROGRAM.md">Read the full protocol ↗</a></header>
  <main id="top">
    <section class="hero">
      <p class="label">INTERDISCIPLINARY RESEARCH · 12 WEEKS</p>
      <h1>${escapeHtml(program.title)}</h1>
      <p class="lede">${escapeHtml(program.summary)}</p>
      <div class="domain-list">${program.disciplines.map((domain) => '<span>' + escapeHtml(domain) + '</span>').join('')}</div>
    </section>
    <section class="thesis"><p class="label">THE RESEARCH BET</p><h2>${escapeHtml(program.thesis)}</h2></section>
    <section class="section"><div><p class="label">QUESTIONS</p><h2>What the pilot must answer</h2></div><ol>${list(program.researchQuestions)}</ol></section>
    <section class="section"><div><p class="label">ROADMAP</p><h2>Four bounded work packages</h2></div><div class="packages">${program.workPackages.map((item) => '<article><span>WEEKS ' + item.weeks + '</span><h3>' + escapeHtml(item.name) + '</h3><p>' + escapeHtml(item.objective) + '</p><strong>' + escapeHtml(item.output) + '</strong></article>').join('')}</div></section>
    <section class="section"><div><p class="label">EVIDENCE</p><h2>Evaluation before expansion</h2></div><div class="packages">${program.evaluation.map((item) => '<article><h3>' + escapeHtml(item.metric) + '</h3><p>' + escapeHtml(item.target) + '</p><span>' + escapeHtml(item.method) + '</span></article>').join('')}</div></section>
    <section class="section"><div><p class="label">LIMITATIONS</p><h2>Risks remain visible</h2></div><ul>${list(program.risks.map((item) => item.risk + ' ' + item.mitigation))}</ul></section>
  </main>
  <footer>Generated with Program Forge · Research prototype, not clinical or policy advice.</footer>
`
