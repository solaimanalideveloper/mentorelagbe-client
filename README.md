# MentorLagbe Client

MentorLagbe is a tuition and mentorship platform for students, tutors, and admins. This repository contains the responsive Next.js client for browsing tuitions, managing role-based dashboards, and upgrading plans with Stripe Checkout.

## Features

- Browse approved tuitions with server-side search, filters, and pagination.
- Apply to tuitions as a student and manage student, tutor, and admin workflows.
- Create and manage tutor listings, including ImgBB image uploads.
- Compare Free and Pro plans, start Stripe Checkout, and verify payments for one-time 30-day Pro access.
- Save tuition listings, switch from the default dark theme to light, and use responsive navigation.
- Show or hide passwords on sign-in and sign-up; open profile from the account avatar and return home after saving.
- Authenticate through the MentorLagbe server with BetterAuth sessions and API JWTs.

## Local setup

1. Install dependencies with `npm install`.
2. Create an ignored `.env` file in the project root and set the required variables listed below.
3. Run `npm run dev`, then open [http://localhost:3000](http://localhost:3000).

Authentication and protected dashboard pages use the BetterAuth session and JWT endpoints hosted by the MentorLagbe server. For local development, set `NEXT_PUBLIC_API_URL=http://localhost:8000` and `NEXT_PUBLIC_SITE_URL=http://localhost:3000` in the client `.env`. In the server `.env`, use `NODE_ENV=development`, `CLIENT_URL=http://localhost:3000`, and `BETTER_AUTH_URL=http://localhost:8000`; keep database and Stripe secrets only in that server environment. For production, the client uses the deployed API and the server allows `https://mentorelagbe-client.vercel.app`. The server must implement the API contract documented in [AGENTS.md](./AGENTS.md).

## Finding the API JWT

After sign-in, the client requests `GET ${NEXT_PUBLIC_API_URL}/api/token` using the BetterAuth session cookie. The server returns one API JWT in the JSON `token` field; it expires after one hour. The client caches it and stores it in the browser's session storage under `mentorlagbe-api-token`.

To view it locally, open browser DevTools and go to **Application → Session storage → `http://localhost:3000`**, then find `mentorlagbe-api-token`. The value is the API JWT; do not copy it into messages or commit it to source control. The BetterAuth cookie appears separately under **Application → Cookies** and is not another API JWT. The client reuses the JWT for protected API requests and refreshes it when needed.

## Live deployment

Client: [https://mentorelagbe-client.vercel.app](https://mentorelagbe-client.vercel.app)

Server: [https://mentorlagbe-server-55k4.vercel.app](https://mentorlagbe-server-55k4.vercel.app)

Set `NEXT_PUBLIC_SITE_URL=https://mentorelagbe-client.vercel.app` and `NEXT_PUBLIC_API_URL` to the deployed server URL in the Vercel Production environment. Add the client origin to the Express server's credentialed CORS and BetterAuth `trustedOrigins`. After changing local environment values, restart both dev servers.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | MentorLagbe server URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB image upload key |
| `NEXT_PUBLIC_SITE_URL` | Client site URL |

Keep Stripe secret keys, authentication secrets, and database settings in the Express server repository, never in this client. The client `.env` should contain only the public settings listed above.

## npm packages

Runtime packages: `@base-ui/react`, `@shadcn/react`, `axios`, `better-auth`, `class-variance-authority`, `cmdk`, `cn`, `date-fns`, `embla-carousel-react`, `framer-motion`, `input-otp`, `lucide-react`, `next`, `next-themes`, `react`, `react-day-picker`, `react-dom`, `react-icons`, `react-resizable-panels`, `recharts`, `shadcn`, `shiki`, `sonner`, `tw-animate-css`.

Development packages: `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-next`, `tailwindcss`, `typescript`.

## Available scripts

- `npm run dev` — start the development server.
- `npm run lint` — run ESLint.
- `npm run build` — create a production build.

## Deployment and test accounts

| Item | Status |
| --- | --- |
| Live client URL | [https://mentorelagbe-client.vercel.app](https://mentorelagbe-client.vercel.app) |
| Live server URL | [https://mentorlagbe-server-55k4.vercel.app](https://mentorlagbe-server-55k4.vercel.app) |
| Admin test account | Not provided; share credentials through a secure channel, not source control |
| Tutor test account | Not provided; share credentials through a secure channel, not source control |
| Server repository | Not provided |

Add the server repository link before release. Never commit account passwords or other secrets.
