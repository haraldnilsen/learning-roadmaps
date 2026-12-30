# Backlog

- [ ] Restrict roadmap access with Cloudflare Workers and Access.

  Create an empty Worker on `workers.dev`. Use [Cloudflare Access](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) on the production URL and disable preview URLs. Allow only my email address using a [one-time PIN](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/one-time-pin/). Check in a private window that the site requires sign-in before loading the roadmap.

  Connect the [Git integration](https://developers.cloudflare.com/workers/ci-cd/builds/) with access limited to the source repository. Build from `main` and publish only the generated files. Test on mobile and desktop, including a direct link to the JavaScript file. Confirm that a new push updates the roadmap.

  Retire GitHub Pages and the old publishing workflow. Make public repositories containing roadmap content private. Verify that the old addresses no longer display the roadmap. Previously public content may already have been copied.
