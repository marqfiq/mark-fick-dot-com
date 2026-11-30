# Mark Fick - Personal Website

Welcome to my personal website repository. This project is a work-in-progress, eventually connecting to Firebase for hosting and backend services.

## Tech Stack
- Next.js (React)
- Tailwind CSS v4
- TypeScript
- Firebase (Planned)

## Setup
1. Clone the repository
2. Run `npm install`
3. Run `npm run dev` to start the local development server

## Deploys
- **Pull requests** build and deploy to a Firebase Hosting preview channel; the preview link is posted on the PR and expires after 7 days.
- **Merges to `main`** build and deploy to production (markfick.com). You can also run "Deploy to production" by hand from the Actions tab.

Both workflows need a `FIREBASE_SERVICE_ACCOUNT_MARK_FICK` repository secret (created by `npx firebase-tools init hosting:github`).

## Roadmap
- [x] Initial UI Design (Vanilla CSS / HTML)
- [x] Migrate to Next.js + Tailwind
- [ ] Content and Portfolio sections
- [ ] Firebase Integration
- [x] Continuous Deployment
