# Learning Roadmaps

[UX Design](https://haraldnilsen.github.io/learning-roadmaps/?map=ux-design) · [Software Design](https://haraldnilsen.github.io/learning-roadmaps/?map=software-design) · [System Architecture](https://haraldnilsen.github.io/learning-roadmaps/?map=system-architecture)

Select a topic to see its learning goal, importance, an exercise, and resources. Switch roadmaps at the top of the page. Each roadmap and SVG shows the percentage of all stages and subtopics marked `understood`. Practicing and local mastery checklist ticks do not count as mastered until you confirm the topic status.

## Learning direction and priority

The goal is to become a hands-on software architect: understand the problem, own domain and architectural decisions, and design, implement and operate reliable systems. The learning maps support a solo developer working on full-stack TypeScript projects in a monorepo, with AI as a collaborator.

**Learning order:** Within each subject, progress from concrete, fundamental building blocks and beginner-friendly concepts toward higher abstractions, integration and experienced judgment. Place prerequisites before dependent topics. Stages combine their subtopics into an end-to-end task; each topic has independent progress. Where an early overview helps orientation, introduce it briefly and revisit it when the relevant foundations are in place.

**Working order:** When designing a new project or feature, work top-down instead: start with user needs, requirements and constraints, then the system context and responsibilities, data and request flows, module boundaries, and finally implementation details. Revisit earlier decisions as evidence changes.

**Importance:** Every stage and subtopic has an integer `importance` from 1 to 5, visible on its card, independent of status, difficulty and learning order:

| Rating | Meaning |
| --- | --- |
| 5 | Essential: prioritize early; foundational or necessary for safe, reliable systems |
| 4 | High value: broadly useful in day-to-day development and design |
| 3 | Useful when relevant: practice when a project has the corresponding need |
| 2 | Specialized: learn when a concrete requirement justifies it |
| 1 | Optional awareness: recognize the concept; defer deeper study until needed |

Choose the highest-value relevant topic whose prerequisites you can explain or are ready to practice. Do not use priority to skip necessary prerequisites or assume mastery. Rate each topic independently; a difficult topic can be low priority and a beginner topic can be essential. Use the same scale for future roadmaps.

Own domain definitions, user experience choices, quality requirements, trade-offs and acceptance criteria. Use AI to propose alternatives, implement agreed details, write tests and challenge decisions. Assess mastery independently.

## Planning your time

Allow about 149 hours for one pass through all three maps. Each estimate covers a short reading, the exercise and a self-check in a familiar TypeScript project. Reuse the same fictional newsletter service. Setup, finding test participants and later repetition take extra time.

| Roadmap | Topics including stages | Hours | Importance counts, 1 to 5 |
| --- | ---: | ---: | --- |
| Software Design | 28 | 48 | 2 / 7 / 10 / 7 / 2 |
| UX Design | 19 | 29.5 | 1 / 5 / 7 / 5 / 1 |
| System Architecture | 30 | 71.5 | 2 / 7 / 12 / 7 / 2 |

The five ratings approximate a bell curve within each map. Frequent tasks and mistakes that can expose data or corrupt records get priority. Save specialized techniques for a project that needs them. For example, practice testing a repeated request before studying queue recovery.

Beginner exercises focus on one change you can inspect directly. Intermediate exercises combine skills or require choosing between alternatives. Advanced exercises involve competing writes, partial failures or trade-offs across system boundaries.

Each card shows its own time. Read the stage goal first and use the stage exercise to check your work after the subtopics. Open the stage to see the combined hours. For example, Clean Code takes 2 hours for its own exercise and 10 hours for its subtopics.

## UX Design

Investigate what readers need, design a newsletter signup flow, and test whether readers understand what they will receive. The six stages adapt the [UX roadmap on roadmap.sh](https://roadmap.sh/ux-design) and draw on guidance from Nielsen Norman Group, GOV.UK, and W3C.

[View UX Design progress](https://haraldnilsen.github.io/learning-roadmaps/ux-design.svg) · [Edit UX Design topics](roadmaps/ux-design.yaml)

## Software Design

Work through four stages adapted from [Khalil Stemmler's guide](https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/) from readable code to architecture. Practice handling duplicate signups and switching email providers while preserving recipient eligibility rules.

[View Software Design progress](https://haraldnilsen.github.io/learning-roadmaps/software-design.svg) · [Edit Software Design topics](roadmaps/software-design.yaml)

## System Architecture

Learn from runtime and web foundations through data integrity, monorepo and application boundaries, integration workflows, security, operation and whole-system architecture judgment. Use the same fictional newsletter service to connect the stages. Software Design covers the underlying code-level principles and patterns; use those as references instead of repeating them.

[View System Architecture progress](https://haraldnilsen.github.io/learning-roadmaps/system-architecture.svg) · [Edit System Architecture topics](roadmaps/system-architecture.yaml)

## Publishing and local preview

The repository and website are public. Anyone can read the notes and Git history. Use fictional examples when learning from work you cannot share.

When you push to `main`, GitHub Actions builds the website and an SVG for each roadmap in the [roadmap index](roadmaps/index.ts). Check the [publishing workflow](https://github.com/haraldnilsen/learning-roadmaps/actions/workflows/publish.yml) if changes do not appear.

Build the site locally from the repository root with Bun 1.3.1, then serve it on your machine.

```sh
bun test
bun build viewer/index.html --outdir dist
bun scripts/generate-svg.ts
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [UX Design locally](http://127.0.0.1:8000/?map=ux-design). Press Ctrl+C in Terminal to stop the server.

See the [backlog](docs/backlog.md) for the plan to restrict access.

## Use a roadmap in a learning session

Codex and Claude Code share the [learning session instructions](AGENTS.md). When you work in another repository, provide the path to the roadmaps. These examples assume a local clone under `~/Documents/dev/personlig/`.

> Read ~/Documents/dev/personlig/learning-roadmaps/AGENTS.md and use the roadmaps there. I am working on duplicate signups. Pick one concept to practice and let me propose a solution first.

If you already know what you want to practice, choose a topic yourself.

> I want to practice Invariants. Help me find a case where my solution would fail.

At the end of the session, you can ask the agent to summarize.

> What did I demonstrate? Draft a short note and show me the roadmap changes you propose before saving them.

The agent needs read access to find topics and write access to save changes. On another computer, point it to the clone on that device.

Search for `status: learning` to find topics you are practicing. Use `planned` for topics you want to learn. Set `understood` once you have demonstrated all the criteria, answered the interview question, and confirmed mastery yourself. Each topic has its own status. Commit and push changes to see them on other devices.

## Edit a roadmap

Each YAML file under `roadmaps/` describes one subject. Register new roadmaps in the [roadmap index](roadmaps/index.ts) and link to them here with `?map=<id>`. Put `stages` in learning order and add subtopics to the relevant topic's `children`. The structure supports additional levels.

Add a short English `description` at the top of the roadmap. Set each topic’s `level` to `beginner`, `intermediate` or `advanced`. Enter a positive number of `hours` for the topic alone. The viewer and SVG export sum the hours automatically.

Give each topic a unique, stable `id` and an explicit integer `importance` (1–5) using the scale above. Use `prerequisites` to reference earlier topics. The [schema](schemas/roadmap.schema.json) checks the fields and structure. Check ID uniqueness and references separately.

Under `resources`, provide a title and an HTTPS link. You can also connect a topic to projects and [your own notes](notes/README.md). A topic can include these optional fields.

```yaml
projects: [newsletter]
notes: notes/unique-constraints.md
```

Use project names you can share publicly. Keep internal information, secrets, and personal data out of the roadmaps.

## How do I know I have mastered a topic?

Open any UX Design or System Architecture topic, or open Clean Code or Invariants in Software Design, to try the mastery checklist. Agree on a deadline when you start. You can consult documentation during assessment and complete the task independently. If you want to check what you remember, try a new variant in about 14 days.

Checks are saved in this browser on this device. Clearing site data removes them. Confirm mastery separately to update the topic status. See the [mastery rollout plan](docs/mestring.md) for the remaining topics.
