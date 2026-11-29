# Vercel multi-service deployment

## Service manifest (public routes)

| Service | Root | Public path(s) | Internal bindings |
|---|---|---|---|
| app | . | /, /practical-01/, /practical-02/, /practical-03/, /practical-04/, /practical-11/, /practical-12/ | None |
| practical-five | practical-05 | /practical-05/ | None |
| practical-six | practical-06 | /practical-06/ | None |
| practical-seven | practical-07 | /practical-07/ | None |
| practical-eight | practical-08 | /practical-08/ | None |
| practical-nine | practical-09 | /practical-09/ | None |
| practical-ten | practical-10 | /practical-10/ | None |
| practical-thirteen | practical-13 | /practical-13/ | None |
| practical-fourteen | practical-14 | /practical-14/ | None |
| practical-fifteen | practical-15 | /practical-15/ | None |

Service identifiers use alphabetic words rather than digits to comply with the Vercel service-name pattern. Folder names and public URLs are unchanged. All ten services are public because the original dashboard links to every practical. No services are internal-only. Confirm this exposure before using a public production URL. The six static practicals do not require their own Express service. No binding is necessary: all nine server applications implement their own APIs and do not make HTTP calls to each other. Browser requests use relative `api/...` URLs. Public API paths are `/practical-XX/api/...`, not the old root `/api/...` paths. The Postman collection now uses a configurable baseUrl.

## Routing details

- Root `vercel.json` is the only active Vercel configuration. Practical 13's standalone example is retained under `vercel.standalone.example.json`.
- Specific practical rules precede the root catch-all. Each full-stack practical receives its own homepage, static files and API paths. The `destination.path` field selects unprefixed files in its service `public/` directory (for CDN serving); Express still accepts the original request path.
- The six static sites have deployment copies under root `public/`. Vercel serves those assets through its CDN. The local root server uses Express static middleware for offline local testing. Run `npm run sync:static` after editing original static source files.
- All backends export their Express app and retain standalone execution. `local-server.js` composes them in-process for `npm start` without network dependencies. Vercel builds the separate services, not this local composition. The root server no longer contains duplicate handlers or Referer-based API routing.
- The existing Express dependency and lockfile were aligned across all services, with Node.js 22 declared. `node_modules` is excluded from the ZIP; install from lockfiles.

## Verification

`npm test` passed 12 local automated tests, covering all 15 homepages, referenced local CSS/JS assets, Practical 04 additional pages, all nine API services with prefixed and standalone paths, sample CRUD actions, demo login/profile/logout, AI demo endpoints, health and security demo endpoints. Tests execute Express locally; they are not a test of the Vercel CDN, build pipeline, or deployment routing infrastructure. The Vercel CLI was not available/authenticated in the editing environment, so `vercel dev` and a real preview deployment have not been run. Check them on your machine/account before production.

## Important demo limitations

This remains a lab demonstration, not a production-grade student information system. Original data, passwords, tokens and AI responses are simulated; several APIs use process memory. In-memory changes and login sessions may disappear on cold starts or across Vercel instances. Demo accounts have public sample passwords and the registration flow is not suitable for real authorization; do not submit actual student data, real passwords or confidential records. Use deployment protection or a durable database and proper authentication before real-world use. Practical 13 and 14 contain illustrative deployment/test status messages, not evidence of actual CI or security certification. External CDN fonts/icons may require an internet connection.

Original lab documents and their assets are preserved in the ZIP but excluded from Vercel upload by `.vercelignore`.

References: https://vercel.com/docs/services ; https://vercel.com/docs/services/routing ; https://vercel.com/docs/frameworks/backend/express
