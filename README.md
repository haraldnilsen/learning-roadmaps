# Learning roadmaps

[UX Design](https://haraldnilsen.github.io/learning-roadmaps/?kart=ux-design) · [Software Design](https://haraldnilsen.github.io/learning-roadmaps/?kart=software-design)

Velg et emne i kartet for å se læringsmål, en øvelse og lesestoff. Du kan bytte kart øverst på siden.

## UX Design

Undersøk hva leserne trenger, tegn en påmelding til et nyhetsbrev og test om folk forstår hva de får. De åtte stegene forenkler [UX-kartet fra roadmap.sh](https://roadmap.sh/ux-design) og bruker blant annet veiledere fra Nielsen Norman Group, GOV.UK og W3C.

[Se læringsstatus for UX Design](https://haraldnilsen.github.io/learning-roadmaps/ux-design.svg) · [Rediger emnene](roadmaps/ux-design.yaml)

## Software Design

Følg [Khalil Stemmlers ni steg](https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/) fra lesbar kode til arkitektur. Du øver blant annet på å håndtere doble påmeldinger og bytte e-postleverandør uten å endre reglene for hvem som får brevet.

[Se læringsstatus for Software Design](https://haraldnilsen.github.io/learning-roadmaps/software-design.svg) · [Rediger emnene](roadmaps/software-design.yaml)

## Publisering

Repoet og nettsiden er offentlige. Alle kan lese notatene og Git-historikken. Bruk fiktive eksempler når du lærer av arbeid som ikke kan deles.

Når du pusher til `main`, bygger GitHub Actions nettsiden og ett SVG-bilde per kart i [kartlisten](roadmaps/index.ts). Følg [publiseringen](https://github.com/haraldnilsen/learning-roadmaps/actions/workflows/publish.yml) hvis endringene ikke vises.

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

> Jeg vil øve på Invariants. Hjelp meg å finne et tilfelle der løsningen min kan svikte.

Når du er ferdig, kan du be agenten oppsummere.

> Hva har jeg vist at jeg forstår? Foreslå et kort notat og vis hva du vil endre i kartet før du lagrer.

Agenten trenger lesetilgang til læringsrepoet for å slå opp emner og skrivetilgang for å lagre. Hvis du jobber på en annen maskin, bruk stien til klonen der.

Søk etter `status: learning` for å finne igjen det du øver på. Bruk `planned` for det du vil lære og `understood` når du kan forklare valget og vise et eksempel. Hvert emne har egen status. Lagre endringer med Git og push for å se dem på andre enheter.

## Rediger et kart

Hver YAML-fil i `roadmaps/` beskriver ett fag. Legg nye kart til i [kartlisten](roadmaps/index.ts) og lenk til dem øverst her med `?kart=<id>`. Les `stages` i rekkefølge. Legg underemner i `children` under emnet de tilhører. Du kan fortsette med flere nivåer. Hovedstegene hører til selve kartet.

Gi hvert emne en unik, stabil `id`. Bruk `prerequisites` for å vise til tidligere emner du trenger å forstå. [Skjemaet](schemas/roadmap.schema.json) kontrollerer felter og struktur. Sjekk selv at ID-er er unike og at referansene finnes.

Under `resources` legger du inn tittel og HTTPS-lenke. Du kan også knytte et emne til prosjekter og [egne notater](notes/README.md). Eksempel på valgfrie felt i et emne følger under.

```yaml
projects: [nyhetsbrev]
notes: notes/unique-constraints.md
```

Bruk prosjektnavn som tåler å bli delt. Hold interne opplysninger og hemmeligheter utenfor kartet.
