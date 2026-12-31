# Mamta & Pratik’s Wedding

Build me a website for my wedding. Bride - Mamta and Groom - Pratik
It should be a single page. Take inspiration from https://www.wooowinvites.com/ 
We have 3 ceremonies - Mehendi, Ceremony and Party. Not everyone is invited to all three so have a page where the user has to enter their email to see the invite and accordingly details for which function they are invited to. A cool invite opening animation would also be nice.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6b317b1e-6124-4274-8566-f1d91017d88b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

The garden artwork is served from `public/images/wedding-garden.webp` in every environment, including production, so it does not require Lovable's asset proxy or preview credentials. The original CDN pointer is preserved as source artwork.

## Independent hosting readiness

This is a TanStack Start app with server-rendered routes, not a static-only site. Independent hosting must support its server runtime. See Lovable’s [external deployment guide](https://docs.lovable.dev/tips-tricks/external-deployment-hosting#deploy-a-tanstack-start-app) for manual deployment requirements. No external deployment has been provisioned or verified by this project change.

- Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` at build time for a publicly reachable backend API. Use only the publishable key here, never a private key. The guest lookup calls `lookup_wedding_invite` directly through that API.
- Hosting the website elsewhere does not move its Lovable Cloud guest records or event assignments. If changing the backend too, preserve the lookup function, records, assignments, and access policies; do not expose guest tables to anonymous queries.
- Serve the bundled public files and support direct requests to `/invitation` and `/photos`. Use HTTPS for browser location permission.
- Countdowns use the confirmed California start times in `src/lib/event-clock.ts`, independent of visitor timezone. Photo sharing appears after March 11, 2027 has ended in California.
- `/photos` deliberately has no upload connection yet. Connect storage and enforce appropriate private upload/access rules before enabling submissions.
- Before switching traffic, check the artwork, real invited and unknown emails, assigned event filtering, direct-route refreshes, directions, countdowns, and photo sharing on the external host. Local checks are not proof of an external deployment.
