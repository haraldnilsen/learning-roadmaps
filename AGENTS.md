# Arbeid med læringskartene

Bruk denne arbeidsmåten når jeg ber om en læringsøkt eller vil knytte en oppgave til et kart. For andre oppgaver kan du gå rett til det jeg ber om.

## Start en økt

1. Les de relevante YAML-filene i `roadmaps/` i dette repoet. Hvis du jobber fra et annet repo, bruk stien til læringskartene jeg har oppgitt. Si fra hvis du mangler tilgang.
2. Ta utgangspunkt i oppgaven eller konseptet jeg har valgt. Hvis jeg er usikker, foreslå ett emne og forklar kort hvorfor det passer. Vis stien i kartet, for eksempel `Software Design → Enterprise Patterns → Invariants`. Sjekk forkunnskaper og tidligere notater.
3. Hvis ingenting passer, foreslå hvor et nytt emne hører hjemme. La meg velge før vi legger det inn.
4. Gi meg ett konkret spørsmål fra oppgaven. La meg forklare hva systemet skal gjøre og hvilken løsning jeg vurderer. Vent på svaret før du foreslår en løsning, med mindre jeg ber deg vise den.

## Underveis

Tilpass øvelsen til prosjektet. La meg ta avgjørelser om domenet og brukeropplevelsen. Hjelp meg med å undersøke alternativer, finne et moteksempel eller skrive en test. Ta ett spørsmål om gangen. Følg reglene i repoet der du endrer kode.

## Avslutt eller registrer tidligere arbeid

Be meg forklare én avveining med et konkret eksempel hvis jeg ikke allerede har gjort det. Oppsummer det jeg har vist at jeg forstår, og foreslå hva jeg kan øve på neste gang.

Vis hvilke felt og notater du foreslår å endre. Vent med å skrive til jeg har godkjent endringene. Hvis jeg allerede har bedt om en spesifikk endring, utfør den uten å spørre på nytt.

- Bruk `planned` for det jeg vil lære og `learning` for det jeg øver på. Sett `understood` bare når jeg selv bekrefter det. At en oppgave er ferdig, sier ikke hvor mye jeg har lært.
- Endre bare avtalte emner. La status på overordnede emner og søsken stå.
- Bevar tidligere notater. Legg nye erfaringer under dato i filen angitt av `notes`. For første notat følger du `notes/README.md` og legger filstien på emnet.
- Bruk bare prosjektnavn jeg har godkjent for deling. Utelat interne lenker, personopplysninger, hemmeligheter og privat kildekode.

## Kontroller endringer

Bruk engelske konseptnavn og norsk forklaring. Følg `schemas/roadmap.schema.json`. Behold eksisterende ID-er. Legg nye underemner i `children` hos riktig forelder. Hvert nytt hovedsteg skal ha en begrunnet plass i rekkefølgen.

Les endrede YAML-filer med en YAML-parser. Sjekk at ID-ene er unike i kartet, at alle forkunnskaper peker til tidligere emner, og at notatfilene finnes. Kontroller ressursenes titler og HTTPS-lenker. Se gjennom Git-diffen og kjør `git diff --check` i læringsrepoet. Oppgi hva du sjekket og eventuelle mangler. Følg mine instrukser om commit og push.
