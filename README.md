# Learning Roadmaps

[UX Design](https://haraldnilsen.github.io/learning-roadmaps/?map=ux-design) · [Software Design](https://haraldnilsen.github.io/learning-roadmaps/?map=software-design)

Select a topic to see its learning goal, an exercise, and resources. Switch roadmaps at the top of the page.

## UX Design

Investigate what readers need, design a newsletter signup flow, and test whether readers understand what they will receive. The eight stages simplify the [UX roadmap on roadmap.sh](https://roadmap.sh/ux-design) and draw on guidance from Nielsen Norman Group, GOV.UK, and W3C.

[View UX Design progress](https://haraldnilsen.github.io/learning-roadmaps/ux-design.svg) · [Edit UX Design topics](roadmaps/ux-design.yaml)

## Software Design

Follow [Khalil Stemmler's nine stages](https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/) from readable code to architecture. Practice handling duplicate signups and switching email providers while preserving recipient eligibility rules.

[View Software Design progress](https://haraldnilsen.github.io/learning-roadmaps/software-design.svg) · [Edit Software Design topics](roadmaps/software-design.yaml)

## Publishing and local preview

The repository and website are public. Anyone can read the notes and Git history. Use fictional examples when learning from work you cannot share.

When you push to `main`, GitHub Actions builds the website and an SVG for each roadmap in the [roadmap index](roadmaps/index.ts). Check the [publishing workflow](https://github.com/haraldnilsen/learning-roadmaps/actions/workflows/publish.yml) if changes do not appear.

Build the site locally from the repository root with Bun 1.3.1, then serve it on your machine.

```sh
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

Give each topic a unique, stable `id`. Use `prerequisites` to reference earlier topics. The [schema](schemas/roadmap.schema.json) checks the fields and structure. Check ID uniqueness and references separately.

Under `resources`, provide a title and an HTTPS link. You can also connect a topic to projects and [your own notes](notes/README.md). A topic can include these optional fields.

```yaml
projects: [newsletter]
notes: notes/unique-constraints.md
```

Use project names you can share publicly. Keep internal information, secrets, and personal data out of the roadmaps.

## How do I know I have mastered a topic?

Open any UX Design topic, or open Clean Code or Invariants in Software Design, to try the mastery checklist. Agree on a deadline when you start. You can consult documentation during assessment and complete the task independently. If you want to check what you remember, try a new variant in about 14 days.

Checks are saved in this browser on this device. Clearing site data removes them. Confirm mastery separately to update the topic status. See the [mastery rollout plan](docs/mestring.md) for the remaining topics.
