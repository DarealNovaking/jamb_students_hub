# Admin Access Setup

The admin dashboard and every `/api/admin/*` endpoint require Cloudflare Access authentication and an email allowlist. The Worker independently validates the Access JWT signature, issuer, audience, expiry and email claim before returning or changing admin data.

## Current state

- The admin dashboard and its API are implemented.
- Admin endpoints reject requests without a valid Cloudflare Access JWT and an email in `ADMIN_EMAILS`.
- Cross-origin state-changing requests are rejected.
- Programme data edits and admission notices are audited.
- Cloudflare account inspection on 2026-12-19 reported that Access is not enabled for this account. No Access application or policy has been created yet.
- Until Access is enabled and configured, the admin interface is intentionally unavailable. Do not deploy with admin writes enabled unless the Access path protection and Worker secrets below are configured.

## Required Cloudflare Access configuration

Enable Cloudflare Access / Zero Trust for the account. Create Access protection for both admin paths on the deployed Worker hostname:

- `/admin*`
- `/api/admin/*`

Use an Allow policy limited to the owner's exact administrator email address. Do not use an email-domain-wide allow rule. Use a short, sensible session duration and retain Access's default-deny behavior.

The public candidate routes must remain public. Do not protect the whole Worker with a Worker-level Access policy because that would also block candidates. Use path-scoped Access applications for the admin page and admin API. Protect preview deployments separately before exposing preview URLs.

## Worker secrets

Set these as Worker secrets, never as committed variables:

| Secret | Value |
|---|---|
| `ACCESS_TEAM_DOMAIN` | Exact issuer origin, e.g. `https://your-team.cloudflareaccess.com` |
| `ACCESS_AUD` | Audience tag for the Access application protecting the admin routes |
| `ADMIN_EMAILS` | Comma-separated exact email allowlist; normally one owner address |

The Worker fetches the Access public signing keys from `/cdn-cgi/access/certs` and verifies the JWT with Web Crypto. The `aud` claim must contain `ACCESS_AUD`, and the `iss` claim must exactly match `ACCESS_TEAM_DOMAIN`.

## Validation before launch

1. An allowed administrator can sign in and open `/admin`.
2. An unauthorised email is denied by Access.
3. A request without an Access JWT is denied by the Worker even if it reaches the origin.
4. A valid Access user whose email is not in `ADMIN_EMAILS` is denied.
5. Direct requests to every `/api/admin/*` endpoint are denied without a valid JWT.
6. Cross-origin POST, PUT and DELETE requests are rejected.
7. Public candidate tools remain accessible without login.
8. No secret, token, candidate score or O'Level result appears in source control or application logs.

## Owner input required later

Before Access can be configured, the owner must confirm the exact email address that should have admin access. Do not infer it from a GitHub commit address or another connected account.
