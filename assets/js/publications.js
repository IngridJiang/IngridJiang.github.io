/*
 * Publication data. To add a paper, append an object to PUBLICATIONS.
 *   album:   research line (id from ALBUMS)
 *   type:    "journal" | "conference" | "workshop" | "preprint"
 *   links:   any of doi, arxiv, repo (KITopen), pdf, code, artifact, slides
 *   summary: one or two plain sentences on what the paper does and finds
 *   award:   optional, e.g. "Best Paper Award"
 * Order inside a line = order of the list (and of the panes in the window).
 */
window.ALBUMS = [
  {
    id: "agents",
    numeral: "I",
    title: "Coding Agents in Practice",
    short: "Coding agents in practice",
    blurb:
      "How developers work with AI coding agents: requirements that appear after the agent has started coding, changes in open-source contributor communities, and multi-agent systems for requirements engineering.",
  },
  {
    id: "llm-mde",
    numeral: "II",
    title: "Language Models for Modelling",
    short: "Language models",
    blurb:
      "Large language models in model-driven engineering: generating model transformations, adapting grammars, co-evolving textual DSLs and building multi-level models, each evaluated systematically.",
  },
  {
    id: "consistency",
    numeral: "III",
    title: "Consistency Across Models",
    short: "Consistency",
    blurb:
      "Keeping the different models of one system consistent: repairing inconsistencies with automated planning, exploring consistency-preserving paths, and analysing consistency under uncertainty.",
  },
  {
    id: "models-code",
    numeral: "IV",
    title: "Modelling in Practice",
    short: "Modelling in practice",
    blurb:
      "How modelling is used and maintained in real projects: round-trip engineering between domain models and code, domain-driven design in open-source repositories, and the maintenance cost of two-level and multi-level modelling.",
  },
];

window.PUBLICATIONS = [
  /* ── I · Coding Agents in Practice ───────────────────────────────── */
  {
    album: "agents",
    title: "Requirements After the First Edit: Mining Late Requirement Emergence and Rework in Real-World Coding-Agent Sessions",
    authors: ["Bowen Jiang", "Haowei Cheng", "Yuhong Fu", "Anne Koziolek", "Jialong Li", "Weixing Zhang"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["Coding agents", "AI4SE", "Requirements engineering", "Empirical study"],
    summary:
      "Mines 3,553 real coding-agent sessions and finds that requirements arriving after the agent has started coding lead to about twice as much rework.",
    links: { arxiv: "https://arxiv.org/abs/2609.03028" },
  },
  {
    album: "agents",
    title: "Augmentation with Dilution? A Large-Scale Empirical Study of Human Contributor Ecosystems After AI Coding Agent Adoption",
    authors: ["Weixing Zhang", "Bowen Jiang", "Tianhai Liu", "Jialong Li", "Anne Koziolek"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["Coding agents", "AI4SE", "Open source", "Empirical study"],
    summary:
      "Studies open-source projects that adopted AI coding agents: afterwards, each pull request involves 4 to 10% fewer distinct human contributors.",
    links: { arxiv: "https://arxiv.org/abs/2606.26289" },
  },
  {
    album: "agents",
    title: "Does Agent Configuration Matter? An Empirical Study of Process-Level Quality Adaptation in Multi-Agent Requirements Engineering",
    authors: ["Haowei Cheng", "Milhan Kim", "Bowen Jiang", "Weixing Zhang", "Yuhong Fu", "Truong Vinh Truong Duy", "Phan Thi Huyen Thanh", "Foutse Khomh", "Nobukazu Yoshioka", "Naoyasu Ubayashi", "Hironori Washizaki"],
    venue: "International Conference on Product-Focused Software Process Improvement, Research Papers Track",
    venueShort: "PROFES 2026",
    year: 2026,
    type: "conference",
    tags: ["SE4AI", "Requirements engineering", "Empirical study"],
    summary:
      "Studies whether the configuration of a multi-agent requirements engineering system changes the quality of the process it runs.",
    links: { doi: "https://doi.org/10.1007/978-3-032-45954-1_24" },
  },
  {
    album: "agents",
    title: "OpenRE-Bench: A Benchmark Harness for Multi-Agent Requirements Engineering with Mined GitHub Issues",
    authors: ["Haowei Cheng", "Milhan Kim", "Bowen Jiang", "Weixing Zhang", "Yuhong Fu", "Zhixu Liu", "Naoyasu Ubayashi", "Hironori Washizaki"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["SE4AI", "Requirements engineering", "Benchmark"],
    summary:
      "An open harness that compares multi-agent requirements engineering frameworks under one protocol, on cases mined from real GitHub feature requests.",
    links: { arxiv: "https://arxiv.org/abs/2611.13925" },
  },

  /* ── II · Language Models for Modelling ──────────────────────── */
  {
    album: "llm-mde",
    title: "LLM4MTLs: Automated Generation and Empirical Evaluation of Model Transformation Languages",
    authors: ["Bowen Jiang", "Nathan Hagel", "Haowei Cheng", "Benedikt Jutz", "Arne Lange", "Weixing Zhang", "Rahul Sharma", "Ralf Reussner", "Anne Koziolek"],
    venue: "European Conference on Modelling Foundations and Applications",
    venueShort: "ECMFA 2026",
    note: "Published in the Journal of Object Technology 25(3)",
    award: "Best Paper Award",
    year: 2026,
    type: "conference",
    tags: ["AI4SE", "Model-driven engineering", "Empirical study"],
    summary:
      "Generates model transformation code in four languages with three LLMs and compares prompting strategies. Few-shot examples consistently improve syntactic correctness; semantic correctness depends on the language.",
    links: { doi: "https://doi.org/10.5381/jot.2026.25.3.a22", arxiv: "https://arxiv.org/abs/2606.25193", repo: "https://doi.org/10.5445/IR/1000194182" },
  },
  {
    album: "llm-mde",
    title: "Large Language Models in Model-Driven Engineering: A Systematic Mapping Study",
    authors: ["Weixing Zhang", "Bowen Jiang", "Yuhong Fu", "Haowei Cheng", "Maximilian Hummel", "Vincenzo Scotti", "Nathan Hagel", "Jialong Li", "Georg Grossmann", "Markus Stumptner", "Regina Hebig", "Daniel Strüber", "Anne Koziolek"],
    venue: "Empirical Software Engineering 32(1)",
    venueShort: "EMSE",
    year: 2027,
    type: "journal",
    tags: ["AI4SE", "Model-driven engineering", "Literature study"],
    summary:
      "Maps 86 studies of LLMs in model-driven engineering: most use prompted, API-based LLMs to generate models, and few address migration, DSL engineering or metamodelling.",
    links: { doi: "https://doi.org/10.1007/s10664-026-10921-4" },
  },
  {
    album: "llm-mde",
    title: "Leveraging LLMs to Support Co-Evolution between Definitions and Instances of Textual DSLs: A Systematic Evaluation",
    authors: ["Weixing Zhang", "Bowen Jiang", "Yuhong Fu", "Anne Koziolek", "Regina Hebig", "Daniel Strüber"],
    venue: "Software and Systems Modeling",
    venueShort: "SoSyM",
    year: 2026,
    type: "journal",
    tags: ["AI4SE", "Model-driven engineering"],
    summary:
      "Evaluates how well LLMs update the instances of a textual DSL when its language definition evolves.",
    links: { doi: "https://doi.org/10.1007/s10270-026-01402-9" },
  },
  {
    album: "llm-mde",
    title: "Leveraging LLMs for Grammar Adaptation: A Study on Metamodel-Grammar Co-Evolution",
    authors: ["Weixing Zhang", "Bowen Jiang", "Rahul Sharma", "Regina Hebig", "Daniel Strüber"],
    venue: "European Conference on Modelling Foundations and Applications",
    venueShort: "ECMFA 2026",
    note: "Published in the Journal of Object Technology 25(3)",
    year: 2026,
    type: "conference",
    tags: ["AI4SE", "Model-driven engineering"],
    summary:
      "Uses LLMs to adapt Xtext grammars after the metamodel changes, learning from how earlier grammar versions were adapted, and outperforms a rule-based baseline on the evaluated languages.",
    links: { doi: "https://doi.org/10.5381/jot.2026.25.3.a13", arxiv: "https://arxiv.org/abs/2605.21465" },
  },
  {
    album: "llm-mde",
    title: "Can LLMs Learn and Apply Multi-Level Modelling Semantics? A First Empirical Study",
    authors: ["Yuhong Fu", "Weixing Zhang", "Bowen Jiang", "Haowei Cheng", "Karamjit Kaur", "Markus Stumptner"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["AI4SE", "Model-driven engineering"],
    summary:
      "Tests whether LLMs can build multi-level models. The generated models are mostly syntactically correct, with 52 to 79% semantic correctness; structure that the task only implies is often missing.",
    links: { arxiv: "https://arxiv.org/abs/2607.13257" },
  },

  /* ── III · Consistency Across Models ─────────────────────────── */
  {
    album: "consistency",
    title: "NiCoRec: Numeric Inter-Model Consistency Recovery via Semantics-Preserving Planning",
    authors: ["Bowen Jiang", "Weixing Zhang", "Jialong Li", "Anne Koziolek"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["Multi-model consistency", "Model-driven engineering"],
    summary:
      "Formulates numeric consistency repair across models as a planning problem, so a standard planner can find valid, low-cost repairs when consistency rules change values.",
    links: { arxiv: "https://arxiv.org/abs/2612.16696" },
  },
  {
    album: "consistency",
    title: "CoCoPath: Concolic Exploration of Consistency-Preserving Paths",
    authors: ["Bowen Jiang", "Miriam Boss", "Thomas Weber", "Weixing Zhang", "Mattias Ulbrich", "Anne Koziolek"],
    venue: "European Conference on Modelling Foundations and Applications",
    venueShort: "ECMFA 2026",
    note: "Published in the Journal of Object Technology 25(3)",
    year: 2026,
    type: "conference",
    tags: ["Multi-model consistency", "Software testing", "Model-driven engineering"],
    summary:
      "Uses concolic execution to explore the paths that consistency-preserving rules can take after a model changes.",
    links: { doi: "https://doi.org/10.5381/jot.2026.25.3.a9", repo: "https://doi.org/10.5445/IR/1000194184" },
  },
  {
    album: "consistency",
    title: "UncertainTree: Analyzing Multi-Model Consistency under Uncertainty",
    authors: ["Nathan Hagel", "Johannes Mäkelburg", "Martin Armbruster", "Bowen Jiang", "Benedikt Jutz", "Lars König", "Arne Lange", "Robin Maisch", "Fabian Reinbold", "Thomas Weber", "Maribel Acosta", "Anne Koziolek"],
    venue: "ACM/IEEE 29th International Conference on Model Driven Engineering Languages and Systems, New Ideas and Emerging Results (NIER) Track",
    venueShort: "MODELS 2026",
    year: 2026,
    type: "conference",
    tags: ["Multi-model consistency", "Model-driven engineering"],
    summary:
      "Analyses whether interdependent models stay consistent while parts of them are still uncertain.",
    links: { doi: "https://doi.org/10.1145/3822455.3838782" },
  },
  {
    album: "consistency",
    title: "Continuous Management of (In-)Consistency in Multi-Model Development: A Conceptual Response to the ICMM 2026 Challenge",
    authors: ["Razieh Dehghani", "F. Eger", "Martin Armbruster", "Muhammad Asim Minhas", "Bowen Jiang", "Benedikt Jutz"],
    etAl: true,
    venue: "ICMM 2026, Challenge Track",
    venueShort: "ICMM 2026",
    year: 2026,
    type: "workshop",
    tags: ["Multi-model consistency", "Model-driven engineering"],
    summary:
      "A conceptual response to the ICMM 2026 challenge on continuously managing consistency and inconsistency across many models.",
    links: {},
  },
  {
    album: "consistency",
    title: "Modeling the MoM 2025 Satellite Configuration Challenge with Vitruvius",
    authors: ["Benedikt Jutz", "Thomas Weber", "Arne Lange", "Razieh Dehghani", "Bowen Jiang", "Martin Armbruster", "Kevin Feichtinger", "Nathan Hagel", "Minakshi Kaushik", "Lars König", "Manar Mazkatli", "Muhammad Asim Minhas", "Dirk Neumann", "Erik Burger", "Anne Koziolek", "Ralf Reussner"],
    venue: "MODELS Companion 2025, MoM Challenge",
    venueShort: "MODELS-C 2025",
    year: 2025,
    type: "workshop",
    tags: ["Multi-model consistency", "Model-driven engineering"],
    summary:
      "Solves the MoM 2025 satellite configuration challenge with Vitruvius, a framework that keeps the views of a system consistent.",
    links: { doi: "https://doi.org/10.1109/MODELS-C68889.2025.00115" },
  },

  /* ── IV · Modelling in Practice ────────────────────────────────────── */
  {
    album: "models-code",
    title: "Round-trip Engineering for Tactical DDD: A Constraint-Based Vision for the Masses",
    authors: ["Weixing Zhang", "Mario Herb", "Martin Armbruster", "Bowen Jiang", "Marcel Vielsack", "Anne Koziolek"],
    venue: "34th ACM International Conference on the Foundations of Software Engineering, Ideas, Visions and Reflections Track",
    venueShort: "ESEC/FSE 2026",
    year: 2026,
    type: "conference",
    tags: ["Model-driven engineering", "Domain-driven design"],
    summary:
      "A vision for constraint-based round-trip engineering that keeps tactical domain-driven design models and code consistent, aimed at everyday developers.",
    links: { doi: "https://doi.org/10.1145/3803437.3805566" },
  },
  {
    album: "models-code",
    title: "Keeping Models and Code in Sync: Roundtrip Engineering for Tactical Domain-Driven Design",
    authors: ["Weixing Zhang", "Mario Herb", "Wai Chung Dorothy Cheng", "Michael Wagner", "Bowen Jiang", "Tianhai Liu", "Anne Koziolek"],
    venue: "arXiv preprint",
    venueShort: "arXiv",
    year: 2026,
    type: "preprint",
    tags: ["Model-driven engineering", "Domain-driven design"],
    summary:
      "Presents JDomInO, a tool that synchronises Java code and its domain model in both directions. The domain model can also give AI code assistants design context.",
    links: { arxiv: "https://arxiv.org/abs/2608.05612" },
  },
  {
    album: "models-code",
    title: "Domain-Driven Design in Practice: A Mining Study of Maintenance and Evolution in Open-Source Repositories",
    authors: ["Weixing Zhang", "Bowen Jiang", "Yuhong Fu", "Haowei Cheng", "Mario Herb", "Anne Koziolek"],
    venue: "IEEE International Conference on Software Maintenance and Evolution, Registered Reports Track",
    venueShort: "ICSME 2026 RR",
    note: "Registered report, Stage 1 accepted and presented at ICSME 2026 in Benevento; the full study goes to Empirical Software Engineering",
    year: 2026,
    type: "conference",
    tags: ["Domain-driven design", "Open source", "Empirical study"],
    summary:
      "A registered-report mining study of how domain-driven design building blocks are used and evolve in open-source projects, and how often bounded-context boundaries are violated.",
    links: { arxiv: "https://arxiv.org/abs/2606.23984" },
  },
  {
    album: "models-code",
    title: "Two-Level vs. Multi-Level Modelling: An Empirical Study of Cascading Maintenance Burden",
    authors: ["Yuhong Fu", "Weixing Zhang", "Bowen Jiang", "Haowei Cheng", "Georg Grossmann", "Karamjit Kaur", "Matt Selway", "Markus Stumptner"],
    venue: "IEEE International Conference on Software Maintenance and Evolution, Registered Reports Track",
    venueShort: "ICSME 2026 RR",
    note: "Registered report, Stage 1 accepted and presented at ICSME 2026 in Benevento; the full study goes to Empirical Software Engineering",
    year: 2026,
    type: "conference",
    tags: ["Model-driven engineering", "Empirical study"],
    summary:
      "A registered-report experiment measuring how far a single change spreads in two-level compared with multi-level modelling.",
    links: { arxiv: "https://arxiv.org/abs/2606.24721" },
  },
];

/* News: newest first. Dates are month and year. */
window.NEWS = [
  { date: "Dec 2026", html: "NiCoRec, on repairing numeric consistency between models with a planner, is <a href=\"https://arxiv.org/abs/2612.16696\">on arXiv</a>." },
  { date: "Nov 2026", html: "Our PROFES 2026 paper on agent configuration in multi-agent requirements engineering is <a href=\"https://doi.org/10.1007/978-3-032-45954-1_24\">published</a>." },
  { date: "Oct 2026", html: "UncertainTree, on multi-model consistency under uncertainty, appears at <a href=\"https://doi.org/10.1145/3822455.3838782\">MODELS 2026</a>." },
  { date: "Sep 2026", html: "Requirements After the First Edit, a study of late requirements in coding-agent sessions, is <a href=\"https://arxiv.org/abs/2609.03028\">on arXiv</a>." },
  { date: "Jul 2026", html: "LLM4MTLs receives the <strong>Best Paper Award</strong> at ECMFA 2026 in Rennes." },
  { date: "Jul 2026", html: "Journal papers in <a href=\"https://doi.org/10.1007/s10664-026-10921-4\">Empirical Software Engineering</a> and <a href=\"https://doi.org/10.1007/s10270-026-01402-9\">Software and Systems Modeling</a>, and a vision paper at <a href=\"https://doi.org/10.1145/3803437.3805566\">ESEC/FSE 2026</a>." },
  { date: "Jun 2026", html: "Two registered reports accepted at ICSME 2026: <a href=\"https://arxiv.org/abs/2606.23984\">domain-driven design in open-source practice</a> and <a href=\"https://arxiv.org/abs/2606.24721\">two-level versus multi-level modelling</a>." },
];
