# Admin Access Setup

The admin dashboard and every `/api/admin/*` endpoint require Cloudflare Access authentication and an exact email allowlist. The Worker independently validates the Access JWT signature, issuer, audience, expiry and email claim before returning or changing admin data.

## Confirmed account setup — 2026-12-20

- Cloudflare Zero Trust team domain: `lami-lakes.cloudflareaccess.com`.
- Workers account subdomain: `novaking5002.workers.dev`.
- Sole authorised administrator: `oluwafemimayowa480@gmail.com`.
- Cloudflare account currently has no Access applications.
- The JAMB Match Hub Worker has not yet been deployed, so its final hostname is not yet available.
- No Access application or policy has been created. This is intentional: create path-scoped applications against the real deployed hostname, not a guessed hostname.

## Required Cloudflare Access configuration

After the Worker is deployed, create path-scoped Access protection on its actual `workers.dev` hostname for:

- `/admin*`
- `/api/admin/*`

Use an Allow policy containing only the exact email `oluwafemimayowa480@gmail.com`. Do not allow the entire `gmail.com` domain. Use email one-time PIN authentication if no other identity provider is configured, and retain default-deny behavior.

The public candidate routes must remain public. Do not protect the whole Worker, all Workers, or all preview deployments. Do not modify Access settings for any other Worker. If the Access product cannot isolate the required paths on the deployed hostname without protecting public routes, stop and reassess before applying a broader policy.

## Worker secrets

Set these as Worker secrets, never as committed variables:

| Secret | Value |
|---|---|
| `ACCESS_TEAM_DOMAIN` | `https://lami-lakes.cloudflareaccess.com` |
| `ACCESS_AUD` | Audience tag returned by the Access application protecting the admin paths |
| `ADMIN_EMAILS` | `oluwafemimayowa480@gmail.com` |

The Worker fetches the Access public signing keys from `/cdn-cgi/access/certs` and verifies the JWT with Web Crypto. The `aud` claim must contain `ACCESS_AUD`, and the `iss` claim must exactly match `ACCESS_TEAM_DOMAIN`.

## Validation before launch

1. The authorised administrator can sign in and open `/admin`.
2. An unauthorised email is denied by Access.
3. A request without an Access JWT is denied by the Worker even if it reaches the origin.
4. A valid Access user whose email is not in `ADMIN_EMAILS` is denied.
5. Direct requests to every `/api/admin/*` endpoint are denied without a valid JWT.
6. Cross-origin POST, PUT and DELETE requests are rejected.
7. Public candidate tools remain accessible without login.
8. No secret, token, candidate score or O'Level result appears in source control or application logs.

## Deployment order

1. Complete the application and source-data safety checks on the `development` branch.
2. Deploy the Worker to its free `workers.dev` hostname only after the admin API is confirmed fail-closed.
3. Create the two path-scoped Access applications against that exact hostname, with the single-email Allow policy.
4. Configure the three Worker secrets.
5. Run the full authorised/unauthorised/public-route smoke tests before considering launch.

No paid plan, domain, add-on or upgrade is authorised. If Cloudflare requests payment details or a paid upgrade for any required step, stop and reassess rather than entering payment information.
