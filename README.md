# Learning roadmaps

[Åpne det interaktive kartet for System Design](https://haraldnilsen.github.io/learning-roadmaps/). Du skal tegne en nyhetsbrevtjeneste og følge en påmelding fra første klikk til e-posten er sendt.

| Steg                 | Spørsmål du skal kunne svare på                 |
| -------------------- | ----------------------------------------------- |
| 1. System Context    | Hvem bruker tjenesten?                          |
| 2. Module Boundaries | Hvem avgjør om en leser skal få brevet?         |
| 3. Data Modeling     | Hva hindrer doble abonnementer?                 |
| 4. Request Flow      | Hva kan vente til leseren har fått svar?        |
| 5. Failure Recovery  | Hva gjør vi når e-postleverandøren ikke svarer? |

[![System Design med læringsstatus](https://haraldnilsen.github.io/learning-roadmaps/system-design.svg)](https://haraldnilsen.github.io/learning-roadmaps/)

## Publisering

Repoet og nettsiden er offentlige. Alle kan lese notatene og Git-historikken. Bruk fiktive eksempler når du lærer av arbeid som ikke kan deles.

Når du pusher til `main`, bygger GitHub Actions nettsiden og SVG-bildet fra [system-design.yaml](roadmaps/system-design.yaml). Følg [publiseringen](https://github.com/haraldnilsen/learning-roadmaps/actions/workflows/publish.yml) hvis endringene ikke vises.

Kjør disse kommandoene fra roten av repoet med Bun 1.3.1 for å lage samme bygg lokalt.

```sh
bun build viewer/index.html --outdir dist
bun scripts/generate-svg.ts
```

Se [backloggen](docs/backlog.md) for planen om privat tilgang.

## Bruk kartet i en arbeidsøkt

Codex og Claude Code deler [instruksjoner for læringsøkter](AGENTS.md). Når du jobber i et annet repo, oppgi stien til kartet. Her er et eksempel fra en Mac med repoet i `~/Documents/dev/personlig/`.

> Les ~/Documents/dev/personlig/learning-roadmaps/AGENTS.md og bruk læringskartene der. Jeg jobber med doble påmeldinger. Velg ett konsept jeg kan øve på. La meg foreslå løsningen først.

Hvis du allerede vet hva du vil lære, kan du velge emne selv.

> Jeg vil øve på Unique Constraints. Hjelp meg å finne et tilfelle der løsningen min kan svikte.

Når du er ferdig, kan du be agenten oppsummere.

> Hva har jeg vist at jeg forstår? Foreslå et kort notat og vis hva du vil endre i kartet før du lagrer.

Agenten trenger lesetilgang til læringsrepoet for å slå opp emner og skrivetilgang for å lagre. Hvis du jobber på en annen maskin, bruk stien til klonen der.

Søk etter `status: learning` for å finne igjen det du øver på. Bruk `planned` for det du vil lære og `understood` når du kan forklare valget og vise et eksempel. Hvert emne har egen status. Lagre endringer med Git og push for å se dem på andre enheter.

## Rediger et kart

Hver YAML-fil i `roadmaps/` beskriver ett fag. Les `stages` i rekkefølge. Legg underemner i `children` under emnet de tilhører. Du kan fortsette med flere nivåer. Hovedstegene hører til selve kartet.

Gi hvert emne en unik, stabil `id`. Bruk `prerequisites` for å vise til tidligere emner du trenger å forstå. [Skjemaet](schemas/roadmap.schema.json) kontrollerer felter og struktur. Sjekk selv at ID-er er unike og at referansene finnes.

Under `resources` legger du inn tittel og HTTPS-lenke. Du kan også knytte et emne til prosjekter og [egne notater](notes/README.md). Eksempel på valgfrie felt i et emne følger under.

```yaml
projects: [nyhetsbrev]
notes: notes/unique-constraints.md
```

Bruk prosjektnavn som tåler å bli delt. Hold interne opplysninger og hemmeligheter utenfor kartet.
