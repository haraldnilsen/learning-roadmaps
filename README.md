# Learning roadmaps

[Åpne kartet for System Design](roadmaps/system-design.yaml). Du skal tegne en nyhetsbrevtjeneste og følge en påmelding fra første klikk til e-posten er sendt.

| Steg                 | Spørsmål du skal kunne svare på                 |
| -------------------- | ----------------------------------------------- |
| 1. System Context    | Hvem bruker tjenesten?                          |
| 2. Module Boundaries | Hvem avgjør om en leser skal få brevet?         |
| 3. Data Modeling     | Hva hindrer doble abonnementer?                 |
| 4. Request Flow      | Hva kan vente til leseren har fått svar?        |
| 5. Failure Recovery  | Hva gjør vi når e-postleverandøren ikke svarer? |

## Bruk kartet i en arbeidsøkt

Velg ett konsept som passer oppgaven. Les målet og prøv øvelsen på ditt eget prosjekt. Be gjerne Codex eller Claude Code om hjelp.

> Finn ett konsept i System Design som passer arbeidet med doble påmeldinger. La meg foreslå løsningen først. Still et spørsmål som tester om jeg har forstått den. Vent med å endre status til jeg ber om det.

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
