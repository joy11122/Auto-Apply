# Auto-Apply

AI-powered job discovery and application management for job seekers in Bangladesh.

## Stack

- Next.js App Router + TypeScript
- MongoDB + Mongoose
- OpenAI API only for AI-powered CV analysis, job discovery, and matching
- Auth.js (authentication integration planned)
- Redis + BullMQ (background processing planned)
- Resend (email reporting planned)

## Development

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the values you have configured.
4. Run `npm run dev`.

## Safety and compliance

Job discovery and application submission are separate capabilities. Applications must only be submitted through authorized APIs or workflows permitted by each platform. CAPTCHA, access controls, and platform restrictions must never be bypassed. The app must record a submission as successful only after verifiable confirmation.

Never commit real credentials, CVs, or personal applicant data.