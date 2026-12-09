# MentorLagbe Client

MentorLagbe হলো শিক্ষার্থী, টিউটর ও অ্যাডমিনদের জন্য একটি টিউশন ও মেন্টরশিপ প্ল্যাটফর্ম। এই repository-তে Next.js দিয়ে তৈরি ওয়েব client আছে। এখানে টিউশন খোঁজা ও আবেদন করা, role-ভিত্তিক dashboard পরিচালনা করা এবং Stripe-এর মাধ্যমে Pro plan নেওয়া যায়।

## লাইভ সাইট ও GitHub repository

- **লাইভ client:** [https://mentorelagbe-client.vercel.app](https://mentorelagbe-client.vercel.app)
- **Client repository:** [solaimanalideveloper/mentorelagbe-client](https://github.com/solaimanalideveloper/mentorelagbe-client)
- **Server repository:** [solaimanalideveloper/mentorlagbe-server](https://github.com/solaimanalideveloper/mentorlagbe-server)
- **লাইভ server API:** [https://mentorlagbe-server-55k4.vercel.app](https://mentorlagbe-server-55k4.vercel.app)

## প্রধান সুবিধা

- অনুমোদিত টিউশন সার্ভার-সাইড search, filter ও pagination দিয়ে খোঁজা।
- শিক্ষার্থীদের টিউশনে আবেদন, pending আবেদন বাতিল এবং পছন্দের টিউশন সংরক্ষণ।
- টিউটরদের টিউশন পোস্ট, সম্পাদনা ও পরিচালনা; শিক্ষার্থীর আবেদন গ্রহণ বা প্রত্যাখ্যান।
- অ্যাডমিনদের ব্যবহারকারী, টিউশন ও লেনদেন পরিচালনার dashboard।
- ImgBB-তে ছবি upload করে profile ও টিউশন banner যোগ করা।
- Free ও Pro plan; Stripe Checkout দিয়ে একবারের পেমেন্টে ৩০ দিনের Pro সুবিধা।
- BetterAuth session ও API JWT দিয়ে authentication এবং role-ভিত্তিক access।
- Dark/Light theme, responsive navigation এবং sign-in/sign-up-এ password দেখানোর সুবিধা।

## প্রযুক্তি

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, BetterAuth, Axios, Stripe Checkout, ImgBB, Framer Motion, Lucide, Sonner এবং next-themes।

## লোকাল ডেভেলপমেন্ট

প্রয়োজন: Node.js, npm এবং আলাদাভাবে চালু MentorLagbe server।

```bash
git clone https://github.com/solaimanalideveloper/mentorelagbe-client.git
cd mentorelagbe-client
npm install
```

Project root-এ `.env` ফাইল তৈরি করে প্রয়োজনীয় environment variable সেট করুন। `.env` Git-এ track করা হয় না।

| Variable | কাজ |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | MentorLagbe server API-এর address |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB image upload |
| `NEXT_PUBLIC_SITE_URL` | Client site-এর address |

এরপর development server চালান:

```bash
npm run dev
```

সাইটটি [http://localhost:3000](http://localhost:3000)-এ খুলুন। Authentication ও dashboard-এর API request-এর জন্য server repository-র server-টিও চালু থাকতে হবে। Local ও production origin-কে server-এর credentialed CORS এবং BetterAuth `trustedOrigins`-এ অনুমোদন করতে হবে। API contract-এর বিস্তারিত [AGENTS.md](./AGENTS.md)-এর Section 9-এ আছে।

## API JWT ও নিরাপত্তা

Sign-in-এর পর client BetterAuth session cookie ব্যবহার করে `GET /api/token` থেকে API JWT নেয়। JWT এক ঘণ্টা মেয়াদি; client এটি memory এবং browser `sessionStorage`-এ রাখে। নিজের JWT বা session cookie কারও সঙ্গে শেয়ার করবেন না। Stripe secret, database credential ও authentication secret শুধু server-এর private environment-এ রাখুন—client repository বা README-তে নয়।

## Production deployment

Vercel client project-এ `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL` ও `NEXT_PUBLIC_IMGBB_API_KEY` environment variable configure করুন। Production site address হলো [https://mentorelagbe-client.vercel.app](https://mentorelagbe-client.vercel.app)। Server project-এ client origin-টি CORS এবং BetterAuth `trustedOrigins`-এ যুক্ত থাকতে হবে। Server-এর private key ও database setting client project-এ দেবেন না।

## Test account

| Role | তথ্য |
| --- | --- |
| Admin | Test credential দেওয়া হয়নি; প্রয়োজন হলে নিরাপদ মাধ্যমে সংগ্রহ করুন। |
| Tutor | Test credential দেওয়া হয়নি; প্রয়োজন হলে নিরাপদ মাধ্যমে সংগ্রহ করুন। |

Account password বা অন্য secret source control-এ commit করবেন না।

## npm package

### Runtime dependency

`@base-ui/react`, `@shadcn/react`, `axios`, `better-auth`, `class-variance-authority`, `cmdk`, `cn`, `date-fns`, `embla-carousel-react`, `framer-motion`, `input-otp`, `lucide-react`, `next`, `next-themes`, `react`, `react-day-picker`, `react-dom`, `react-icons`, `react-resizable-panels`, `recharts`, `shadcn`, `shiki`, `sonner`, `tw-animate-css`।

### Development dependency

`@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `eslint`, `eslint-config-next`, `tailwindcss`, `typescript`।

## দরকারি command

| Command | কাজ |
| --- | --- |
| `npm run dev` | Development server চালু |
| `npm run lint` | ESLint চালানো |
| `npm run build` | Production build তৈরি |
| `npm run start` | Production server চালু |
