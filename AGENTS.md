# Working with the learning roadmaps

Use this workflow when I ask for a learning session or want to connect a task to a roadmap. For other tasks, go straight to my request.

## Roadmap design conventions

Use the learning direction and priority scale in README.md for all roadmap changes.

- Sequence topics from concrete, beginner-friendly foundations toward higher levels of abstraction and experienced system-level judgment. Put prerequisites before dependents; avoid duplicating topics already covered by other maps.
- For an actual new project or feature, begin top-down with user needs, requirements, constraints, system context and responsibilities. Refine flows, module boundaries and implementation only after the higher-level intent is understood.
- Every stage and subtopic must have an explicit integer `importance` from 1 to 5. 5 = essential, 4 = high value, 3 = useful when relevant, 2 = specialized, 1 = optional awareness. Rate independently of progress, difficulty and ordering. Prioritize the highest-value relevant topic without skipping necessary prerequisites.
- Tailor examples to a solo full-stack TypeScript developer in a monorepo. Keep domain and architecture decisions with the learner. Use fictional examples when work context cannot be shared.

## Start a session

1. Read the relevant YAML files under `roadmaps/` in this repository. If you are working in a different repository, use the roadmap path I provided. Tell me if you cannot access it.
2. Start with the task or concept I chose. If I am unsure, suggest one topic and briefly explain why it fits. Show its path, for example `Software Design → Enterprise Patterns → Invariants`. Check prerequisites, importance and earlier notes.
3. If no topic fits, suggest where a new one could go. Let me choose before adding it.
4. Ask one concrete question about the task. Let me explain what the system should do and what solution I am considering. Wait for my answer before suggesting a solution unless I ask you to show one.

## During the session

Adapt the exercise to the project. Let me make decisions about the domain and user experience. Help me investigate alternatives, find a counterexample, or write a test. Ask one question at a time. Follow the rules of the repository you are editing.

## Wrap up or record earlier work

Ask me to explain one trade-off with a concrete example if I have yet to do so. Summarize what I demonstrated and suggest what I could practice next.

Show me the fields and notes you propose to change. Wait for my approval before writing them. If I have already requested a specific change, make it without asking again.

- Use `planned` for topics I want to learn and `learning` for topics I am practicing. Set `understood` only when I confirm it myself.
- Edit the agreed topics. Keep the status of parent and sibling topics as it is.
- Preserve earlier notes. Add new observations under a date in the file referenced by `notes`. For a first note, follow `notes/README.md` and add the file path to the topic.
- Use only project names I have approved for sharing. Omit internal links, personal data, secrets, and private source code.

## Validate changes

Write concept names, goals, explanations, exercises, and mastery criteria in English using established technical terms. Follow `schemas/roadmap.schema.json`. Preserve existing IDs. Put new subtopics in `children` under the correct parent. Explain each new stage's place in the sequence.

Parse changed YAML files with a YAML parser. Check that IDs are unique within each roadmap, prerequisites point to earlier topics, and referenced note files exist. Check every importance value is an integer from 1 to 5; run `bun test`. Check resource titles and HTTPS links. Review the Git diff and run `git diff --check` in the roadmap repository. Report what you checked and any gaps. Follow my instructions about commits and pushes.

## Mastery requirements

Add a concrete, realistic `goal`, a relevant `exercise`, and complete `mastery` together for every new stage and subtopic. Use Clean Code and Invariants as examples. Describe what I need to demonstrate and how to tell when I have succeeded. For stages, ask me to combine skills in an end-to-end task. Assess each topic separately.

Write at least one observable “I can” criterion in each list and tailor it to the topic.

- `theory` asks me to explain the concept in my own words and give a concrete example.
- `practice` asks me to complete a realistic task independently and verify the result.
- `judgment` asks me to justify a choice, consider an alternative, and explain a consequence.
- `transfer` asks me to apply the skill in a new situation. Choose an unfamiliar variant for the assessment.
- `question` is one realistic interview question. Ask me to answer it and explain my reasoning.

When I start practicing, agree on a realistic deadline and what I will demonstrate by then. Record the deadline in an approved note. During assessment I may consult documentation. I will reason through the task and solve it independently, without AI-generated answers or guidance. Ask one question at a time. If I need help solving it, continue as practice and try a new variant later.

Summarize what I demonstrated for each criterion, what remains, and what I can confidently tell an employer. Suggest `understood` only once I have demonstrated every criterion and answered the interview question. Wait for my explicit confirmation. Ask for the evidence behind any checked box. Suggest a new task after about 14 days. Repetition is optional.

During rollout, only existing IDs on the schema's exception list are exempt from `mastery`. Remove an ID when you add its criteria. Keep the list limited to the existing exceptions. Agree on the criteria before assessing an older topic.
