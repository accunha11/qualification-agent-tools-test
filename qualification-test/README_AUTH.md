# Authentication (partial docs)

This app uses **email/password** login. Register on the login page.

## Default accounts

| Email | Password |
|-------|----------|
| admin@example.com | admin123 |
| demo@test.com | demo |

## Routes

- `POST /api/auth/login` - email/password login
- `POST /api/auth/register` - create account
- `GET /api/auth/login?provider=google` - old OAuth redirect (legacy?)
- `/api/auth/callback` - OAuth callback (google)
- `/api/auth/logout` - logout

## Setup

No env vars required for email login.

OAuth still has config in `.env.example` if you want to try legacy Google login.

## Known issues

- Users stored in memory (lost on restart)
- Password hashing is weak
- OAuth code still in repo
- `/api/auth/signin` duplicate endpoint
- Register doesn't auto-login
- (add more here)

## Files

Look in `lib/users/`, `lib/credentials.ts`, and `app/api/auth/`.
