# Auto-Apply

AI-powered job discovery and application management for job seekers in Bangladesh.

## Stack

- Next.js App Router + TypeScript
- Auth.js v5 + Google OAuth
- MongoDB + Mongoose
- OpenAI API only for AI-powered CV analysis, job discovery, and matching
- Redis + BullMQ (background processing planned)
- Resend (email reporting planned)

## Development

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the values you have configured.
4. Generate an authentication secret with `openssl rand -base64 32` and set it as `AUTH_SECRET`.
5. Create a Google OAuth 2.0 Web application in Google Cloud Console. Add your local and deployed app origins as authorized JavaScript origins.
6. Add the following Authorized redirect URI in Google Cloud Console:
   - Local: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://YOUR_DOMAIN/api/auth/callback/google`
7. Set `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` from the Google OAuth client.
8. Run `npm run dev`.

The dashboard requires a valid Google-authenticated session. When credentials are missing, the login page explains which environment values must be configured instead of pretending login is available.

## User data isolation

Auth.js uses a signed, HTTP-only session cookie. The authenticated Google account's stable provider subject is exposed as `session.user.id`. Server-side private data access must call `requireUser()` and scope every database read/write by that returned `id` (stored as the owning `userId`). Never accept an owner ID from a client request body or query string.

## Safety and compliance

Job discovery and application submission are separate capabilities. Applications must only be submitted through authorized APIs or workflows permitted by each platform. CAPTCHA, access controls, and platform restrictions must never be bypassed. The app must record a submission as successful only after verifiable confirmation.

Never commit real credentials, CVs, or personal applicant data.
## Profile and private CV storage

The authenticated `/profile` workspace stores career details in MongoDB with a server-derived `userId`. CV uploads use short-lived presigned PUT URLs to a private S3-compatible bucket; CV bytes are never written to the public Next.js filesystem.

Configure these server-only environment variables before enabling uploads:

- `STORAGE_ENDPOINT`: S3-compatible endpoint (for example, your private object-storage endpoint).
- `STORAGE_REGION`: provider region (use the provider's documented value).
- `STORAGE_BUCKET`: private bucket name.
- `STORAGE_ACCESS_KEY` and `STORAGE_SECRET_KEY`: restricted credentials for that bucket.

Configure bucket CORS to allow PUT requests from your exact application origin and the `Content-Type` header. Keep the bucket private and do not enable public object access. Uploads are limited to PDF/DOCX and 5 MB. The app only records an upload after the object is confirmed in storage. Configure object lifecycle/deletion policies before production launch.
