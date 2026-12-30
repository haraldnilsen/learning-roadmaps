# Backlog

- [ ] Gi læringskartet privat tilgang med Cloudflare Workers og Access.

  Opprett en tom Worker på `workers.dev`. Bruk [Cloudflare Access](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) på produksjonsadressen og slå av forhåndsvisningsadresser. Tillat bare min e-postadresse med [engangskode](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/). Test i et privat vindu at innlogging kreves før kartet lastes.

  Koble til [Git-integrasjonen](https://developers.cloudflare.com/workers/ci-cd/builds/) med tilgang bare til kilderepoet. Bygg fra `main` og publiser bare ferdigbygde filer. Test på mobil og PC, også med direkte lenke til JavaScript-filen. Bekreft at en ny push oppdaterer kartet.

  Avvikle GitHub Pages og den gamle publiseringsjobben. Gjør offentlige repoer med kartinnhold private. Kontroller at de gamle adressene ikke lenger viser kartet. Regn med at tidligere offentlig innhold kan være kopiert.
