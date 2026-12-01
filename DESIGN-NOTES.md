# Design notes

## Direction

Three compositions were considered for Oribi. A research-paper cover would give the analytical problem room to unfold, but readers would have to scroll to see the package at work. A notebook would keep the Python visible, but an execution-first layout would give equal weight to setup and findings. An annotated field guide allows the reader to see an input, an interpretation and the evidence supporting it together. That third composition informed the site direction.

Use the official mark and its green palette. Give technical terms descriptive labels, make numerical comparisons easy to scan, and reserve monospace for code, field names and serialized data. Treat the documentation as a reading surface with predictable navigation and a comfortable measure. Let the examples carry the visual identity through real column names, repeated identifiers and visible evidence.

## Project websites

The following observations come from the live pages rendered in Chromium at 1280 × 820 on 1 December 2026 and a review of their navigation and content. They describe what was visible at review time.

| Project | Observation | Application to Oribi |
| --- | --- | --- |
| [NumPy](https://numpy.org/) | A release announcement sits between the project identity and its capabilities. | Give releases a findable destination and link to the authoritative history. |
| [pandas](https://pandas.pydata.org/) | Installation is prominent. Compact link groups distinguish the user guide, API, contribution guide and release notes. | Make installation immediately accessible and give API lookup its own route. |
| [Polars](https://pola.rs/) | The navigation puts the guide, getting started material and language-specific APIs under documentation. The first screen concentrates attention on one task. | Keep primary actions few and use task-oriented documentation labels. |
| [DuckDB](https://duckdb.org/) | Getting the software and reading the docs are adjacent choices. Capability descriptions name concrete environments and formats. | Pair setup with an example of the actual Python interface. |
| [Apache Arrow](https://arrow.apache.org/) | The opening wordmark leads to distinct explanations of the format, libraries and ecosystem. | Explain the difference between the inspection call, its context object and the exported text. |
| [scikit-learn](https://scikit-learn.org/stable/) | Each analytical task has an application, a real plot and a route into examples. | Title examples around analytical questions and show the corresponding input and output. |
| [Jupyter](https://jupyter.org/) | Try, Install, Community and Documentation appear as direct destinations. The central graphic explains the language ecosystem. | Use direct navigation and make the main illustration explain the data workflow. |
| [Pydantic](https://docs.pydantic.dev/) | Search is visible in the header and compact code samples help distinguish packages. | Locate search where readers enter the docs and keep code examples specific. |
| [Astro](https://astro.build/) | A copyable command sits directly beneath Get Started. | Keep the install command beside the first-run path. |
| [Ruff](https://docs.astral.sh/ruff/) | A persistent topic list and narrow top bar leave most of the page to technical content. | Keep documentation navigation stable and give the article the widest column. |

## Guidance consulted

- Give the opening example a recognizable relationship to its subject. Establish a type scale and review the rendered result at its intended size. [Anthropic frontend design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Distinguish the needs of someone learning a concept from someone operating a control. Audit keyboard navigation, text measure, small screens and contrast. [Impeccable](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/SKILL.md), [typesetting](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/typeset.md), [audit](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/audit.md)
- Prefer native elements, expose focus, label icon controls and announce copy feedback. The skills directory led to the publisher-maintained guidance. [Skills directory](https://skills.sh/), [Vercel agent skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md)
- Keep the distinction between a heading, an instruction and an action clear as available space changes. Set body size, line length and leading together. [Material Design](https://m3.material.io/), [Practical Typography](https://practicaltypography.com/typography-in-ten-minutes.html)
- WCAG 2.2 AA supplies the accessibility target. Automated testing, keyboard checks and rendered review each cover different aspects of that target. [WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/)
