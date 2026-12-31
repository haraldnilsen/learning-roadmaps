# Rebuild the Software Design roadmap

## Original request

> Utenom clean code-delen, så ønsker jeg nye kilder til alle emnene som ligger under software design-roadmappen. Og jeg ønsker at roadmappen inneholder alle punktene fra:
>
> - [https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/](https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/)
> - [https://user-images.githubusercontent.com/6892666/65896069-834eb700-e37a-11e9-95be-7ae2300d5d50.png](https://user-images.githubusercontent.com/6892666/65896069-834eb700-e37a-11e9-95be-7ae2300d5d50.png)
>
> Jeg vil at kildene til hvert punkt skal være populære blogginnlegg eller nettsider, som er anerkjent eller omtalt mye.
>
> Jeg vil også at du legger ved søkeord for hvert punkt, slik at jeg kan finne mine egne kilder.
>
> Men viktigst er at de for hvert emne er at det er 5 oppgaver som jeg kan gjennomføre. Disse oppgavene går ut på å forklare noe. Oppgavene kan være noe som "Forklar ... Vis med eksempler."
>
> Jeg ønsker og at software design roadmappen er den eneste roadmappen som er igjen. Slett de to andre.
>
> learning-roadmaps

The user then asked to delete all roadmaps and rebuild Software Design from scratch. Asked whether to carry forward the old Clean Code sources. The user approved the first step and requested thorough web articles, preferably several per topic, with no books. The rebuilt topics all start as planned. Keep all nine stages and account for the article and image together. Use one topic for overlapping concepts where practical.

## Steps

- [x] Implement the new Clean Code stage and keep Software Design as the single roadmap.
- [x] User approved proceeding from Clean Code to the next two stages.
- [x] Add Programming Paradigms and Object-Oriented Programming.
- [x] User approved Programming Paradigms and Object-Oriented Programming.
- [x] Add Design Principles and Design Patterns.
- [x] Restore horizontal branches on desktop. The user approved the layout change and chose local tests instead of a browser preview.
- [x] User approved proceeding from the design topics and revised layout.
- [x] Add Architectural Principles and Architectural Styles.
- [x] User approved proceeding from Architectural Principles and Architectural Styles.
- [x] Add Architectural Patterns and Enterprise Patterns.
- [x] Compare all nine stages against the article and image.
- [x] Rate all 119 cards for a full-stack TypeScript developer with one year of experience. Mark the roadmap work complete at the user’s request.

## Final implementation

The [roadmap](../../../roadmaps/software-design.yaml) has 119 cards across all nine stages, with 595 explanation exercises and about 140 estimated study hours. Every card has three search queries and two or three online readings, plus a practical exercise and mastery criteria. All topics start as planned.

The check against both sources covered the article's introductory first-principles section, the nine stages, and the diagram's topic boxes. Clean Code groups closely related items, such as code consistency and formatting, on one card. OOP introduces layered domain models, while Architectural Styles covers system layering and physical tiers. The Enterprise Patterns stage covers the article's additional points on validation, invariants, domain events, use cases, complex queries, and business logic. The class invariants card covers one object, and the enterprise invariants card covers rules across records.

## Verification

- Bun 1.3.1 parsed the YAML and passed the repository tests. Ajv validated the schema and rejected a topic with four exercises. A local check matched the stage and topic IDs against the inventory from both sources.
- The site and progress SVG built in a clean temporary directory. The SVG passed XML parsing. Prettier, ESLint checks on the viewer, JavaScript syntax validation, and `git diff --check` passed.
- A simulated DOM check exercised the viewer at 1200 and 390 pixels and after resizing. It verified that all 119 cards fit, none overlap, nested connections lead to their parents, and the Abstract Factory dialog shows five questions, three search terms, and two links. The user chose local tests without a browser preview.

The changes are local. The clone was one commit behind its cached `origin/main` at the start. Integrate the upstream mastery progress change before publishing. The local Arbeidsoversikt service was unavailable when checked. This work has no linked GitHub issue.
