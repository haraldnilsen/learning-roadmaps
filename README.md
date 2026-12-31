# Software Design Roadmap

[Open the roadmap](https://haraldnilsen.github.io/learning-roadmaps/) · [View the progress SVG](https://haraldnilsen.github.io/learning-roadmaps/software-design.svg) · [Edit the roadmap](roadmaps/software-design.yaml)

Open a topic to find five explanation exercises, search terms, online readings, and a mastery checklist. The roadmap covers all nine stages in Khalil Stemmler's software design and architecture map, starting with Clean Code and ending with Enterprise Patterns. [Read Stemmler's article](https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/) · [See the original map](https://user-images.githubusercontent.com/6892666/65896069-834eb700-e37a-11e9-95be-7ae2300d5d50.png)

The roadmap and SVG show the percentage of stages and subtopics marked `understood`. Your progress increases when you confirm a topic’s mastery status in the roadmap.

## Learning direction and priority

The goal is to understand the problem, make domain and architecture decisions, and build and operate reliable software. The roadmap supports a solo developer working on full-stack TypeScript projects in a monorepo, with AI as a collaborator.

Learn the foundations before working on topics that depend on them. A stage exercise combines its subtopics in one task. Each topic has its own progress.

When designing a new feature, start with user needs and constraints. Then define system responsibilities, request and data flows, and module boundaries before choosing implementation details.

The card's importance rating measures how useful the topic is in a solo full-stack project. It is independent of status, difficulty, and learning order.

| Rating | Meaning                                                                           |
| ------ | --------------------------------------------------------------------------------- |
| 5      | Essential: prioritize early; foundational or necessary for safe, reliable systems |
| 4      | High value: broadly useful in day-to-day development and design                   |
| 3      | Useful when relevant: practice when a project has the corresponding need          |
| 2      | Specialized: learn when a concrete requirement justifies it                       |
| 1      | Optional awareness: recognize the concept; defer deeper study until needed        |

Choose a relevant topic whose prerequisites you can explain or are ready to practice.

Own domain definitions, user experience choices, quality requirements, trade-offs and acceptance criteria. Use AI to propose alternatives, implement agreed details, write tests and challenge decisions. Assess mastery independently.

## Planning your time

The 119 cards contain 595 explanation exercises and add up to about 140 study hours. A card's estimate covers reading, exercises, and a self-check for that topic. The stage dialog also shows the total with its subtopics. Examples use a fictional newsletter service so you can practice with the same domain throughout the roadmap.

## Publishing and local preview

The repository and website are public. Anyone can read the notes and Git history. Use fictional examples when learning from work you cannot share.

When you push to `main`, GitHub Actions builds the website and exports the progress SVG. Check the [publishing workflow](https://github.com/haraldnilsen/learning-roadmaps/actions/workflows/publish.yml) if changes do not appear.

Build the site locally from the repository root with Bun 1.3.1, then serve it on your machine.

```sh
bun test
bun build viewer/index.html --outdir dist
bun scripts/generate-svg.ts
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [Software Design locally](http://127.0.0.1:8000/). Press Ctrl+C in Terminal to stop the server.

See the [backlog](docs/backlog.md) for the plan to restrict access.

## Use a roadmap in a learning session

Codex and Claude Code share the [learning session instructions](AGENTS.md). When you work in another repository, provide the path to the roadmaps. These examples assume a local clone under `~/Documents/dev/personlig/`.

> Read ~/Documents/dev/personlig/learning-roadmaps/AGENTS.md and use the roadmaps there. I am working on duplicate signups. Pick one concept to practice and let me propose a solution first.

If you already know what you want to practice, choose a topic yourself.

> I want to practice Pure Functions. Help me find a case where my solution would give different answers for the same input.

At the end of the session, you can ask the agent to summarize.

> What did I demonstrate? Draft a short note and show me the roadmap changes you propose before saving them.

The agent needs read access to find topics and write access to save changes. On another computer, point it to the clone on that device.

Search for `status: learning` to find topics you are practicing. Use `planned` for topics you want to learn. Set `understood` once you have demonstrated all the criteria, answered the interview question, and confirmed mastery yourself. Each topic has its own status. Commit and push changes to see them on other devices.

## Edit a roadmap

Put `stages` in learning order in [software-design.yaml](roadmaps/software-design.yaml). Use `children` for subtopics.

Add a short English `description` at the top of the roadmap. Set each topic’s `level` to `beginner`, `intermediate` or `advanced`. Enter a positive number of `hours` for the topic alone. The viewer and SVG export sum the hours automatically.

Give each topic a unique, stable `id` and an explicit integer `importance` (1–5) using the scale above. Use `prerequisites` to reference earlier topics. The [schema](schemas/roadmap.schema.json) checks the fields and structure. Check ID uniqueness and references separately.

Add five distinct prompts to `explanationExercises`. Ask the learner to explain a decision or behavior with an example. Add targeted queries to `searchTerms` and give each online resource a title and an HTTPS link. A topic can also include these optional fields.

```yaml
projects: [newsletter]
notes: notes/unique-constraints.md
```

Use project names you can share publicly. Keep internal information, secrets, and personal data out of the roadmaps.

## How do I know I have mastered a topic?

Open a topic and use its mastery checklist to assess your explanation, practice, judgment, and ability to apply the concept in a new situation. Agree on a deadline when you start. You can consult documentation during assessment and complete the task independently. If you want to check what you remember, try a new variant in about 14 days.

Checks are saved in this browser on this device. Clearing site data removes them. Confirm mastery separately to update the topic status. See the [mastery workflow](docs/mestring.md) for what to demonstrate.
