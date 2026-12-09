# Ilmpurity / IPF Academy

Learning site for IPF Academy (https://ipfacademy.com). Sells courses, exams, and books in BDT.

**Stack:** Mentor LMS 5.7.0 on Laravel 13 (PHP ^8.3), Inertia React, Vite, nwidart modules. Enabled modules (modules_statuses.json): Blog, Course, Installer, Language, Frontend, Billing, Maintenance, Exam, Certification, Store, TutorBooking.

**Repo:** https://github.com/ratulhasanruhan/ilmpurity, branch `main`. GitHub is a source snapshot of the running app — no `.env`, `vendor`, `node_modules`, `public/build`, media, logs, or cache. A fresh clone cannot boot without `composer install` and a frontend build.

**Server:** Hostinger. SSH `u743400772@82.112.232.91 -p 65002`. App path `/home/u743400772/domains/ipfacademy.com/ilmpurity`; `public_html` symlinks to `ilmpurity/public`. PHP 8.3. Node is NOT on the server. DB credentials and APP_KEY are only in the server `.env`. Old 3.0 tree kept as `ilmpurity-3.0-backup`; pre-upgrade DB dump at `/home/u743400772/backups/ilmpurity-20261201/database.sql`.

## Local run

```
composer install
# create .env yourself — point DB at a LOCAL database, never live
php artisan key:generate   # local .env only
php artisan migrate        # local DB only — never migrate:fresh production
npm install
# build frontend with Wayfinder skipped (it shells out to php):
$env:SKIP_WAYFINDER='1'; $env:NODE_ENV='production'; npx vite build
```

`npm run build` only works if PHP is on PATH and `php artisan` runs (it calls `php artisan plugins:check-build` first). Wants Node 20.19+/22; builds on 20.18 with a warning. `public/build` is gitignored — upload it to the server for frontend changes.

## Deploying a change (manual — verified path)

1. Edit source.
2. React/CSS change → build locally (command above). Never build on the server.
3. Upload changed PHP/Blade/lang/module files + `public/build` if frontend changed.
4. On server: `php artisan view:clear`. NEVER `view:cache` (a certificate layout fails it).
5. Never overwrite the server `.env`.

`.github/workflows/deploy.yml` exists and runs on every push to main (build, SSH deploy, `migrate --force`, config:cache). Whether its Hostinger secrets exist and it has ever succeeded is UNVERIFIED — treat production as manual upload, and do not push to main assuming the workflow is harmless (if secrets exist it migrates the live DB).

## Payments — EPS (Modules/Billing)

- Settings live in DB row `type=payment, sub_type=eps` (admin → Settings → Payment → EPS). Fields: `test_mode`, `username`, `password`, `hashkey`, `merchant_id`, `store_id`, `device_type_id`. Never copy them into git or chat.
- `test_mode=true` → `https://sandboxpgapi.eps.com.bd` (left ON on purpose — sandbox rejects the live credentials; do NOT flip it off unless asked for live charges).
- `test_mode=false` → `https://pgapi.eps.com.bd`.
- Initialize must send a non-empty order id. `EpsController` builds `IPF` + datetime + rand(100,999), stored as temp-store key; `EpsPayment::initialize()` sends it as `CustomerOrderId`/`OrderId`/`merchantTransactionId`.
- Checkout starts at `POST /payments/eps/payment`. Return routes (GET, no auth):
  - `/payments/eps/success?tran_id={orderId}` → `payments.eps.success`
  - `/payments/eps/fail?tran_id={orderId}` → `payments.eps.fail`
  - `/payments/eps/cancel?tran_id={orderId}` → `payments.eps.cancel`
- Success verifies status SUCCESS/COMPLETED with EPS, logs the user in, records the purchase, redirects to the item URL saved at checkout (fallback: student courses page).
- KNOWN BUG: `success()` and `cancelOrFail()` read `$temp->properties` before checking the temp row exists — a missing row throws instead of redirecting.

## Customizations LIVE but NOT in this git tree

These exist in the server's compiled `public/build` + database only. Rebuilding the frontend from this repo and uploading it WILL REVERT them:

- Footer: `© 2026 Appibrium. All rights reserved.` with `Appibrium` linking to https://appibrium.com (target=_blank rel=noopener). In git, `resources/js/layouts/footer/index.tsx` prints it as plain text.
- Homepage: Books section directly under Popular Courses (portrait ~2:3 cards). In git, `resources/js/pages/intro/home-1.tsx` has no books case and no `books.tsx` exists.
- Book page: "Read sample" modal next to Login to Purchase / Buy Now (guests get first 4 pages). Backend IS in git (`ProductFileController::read`, `stream` 4-page sample, `store::read` hides header when embedded); the React modal is NOT in `Modules/Store/resources/js/pages/products/show.tsx`.
- Removal of yellow "UI Lib" warning text in Billing payment components — stock git code still has it (`eps.tsx` and other gateway components, `landing-footer.tsx`, `InnerSections.php`, Frontend contact/refund JSX).
- SEO: meta author "Ratul Hasan Ruhan, Appibrium", description credits Appibrium/Ratul, contact `admin@ipfacademy.com` — in DB settings + language cache. Seeders were NOT updated (SettingsSeeder still says UiLib, FooterSeeder still has uilib email) — do not re-seed.
- Demo images (mentors, courses, EPS checkout) and sample book PDFs are server media under `public/assets` / storage — not in git.

Site facts: navbar Books → `/products/books`; catalog is `/courses/all` or `/courses/{category}` (no public `/courses` index). Physical demo book "The Purification of the Heart" has no sample button (it's a physical product).

## Do NOT

- Print/commit SSH password, DB password, EPS secrets, or any `.env` value.
- `migrate:fresh`, drop, or replace the live DB.
- Touch tekfilizbd.com or trtexcellence.com.
- Force-push main.
- Commit `node_modules`, `vendor`, `public/build`, `public/storage`, private uploads, logs, cache.
- Rebuild frontend from git and upload `public/build` over live (reverts the customizations above) — re-apply them to React source first.
- Turn EPS test mode off or run a real charge unless the owner asks.
- `php artisan view:cache` on production.
- Re-seed settings/footer/translations on production.
- Drop leftover WhatsApp-reminder / exam-timer DB tables — that code is gone but the tables may still be in use elsewhere.

## Open items

- EPS test mode still on → checkout fails sandbox auth. Live initialize was fixed to send the order id. Going live is a decision, not a bug; unverified whether any paid order completed since.
- Demo book PDFs are short placeholders; real files should replace them later (server media).
- hPanel cron for `php artisan schedule:run` unverified.
- CDN/Hostinger cache unverified — stale `public/build` is the first suspect after a frontend upload.
- Verify deploy workflow secrets + last run before the next push to main.
- Port live-only frontend customizations into React source before the next frontend build.
- `success()`/`cancelOrFail()` null-temp-row bug (see Payments).
- Site phone numbers still placeholders.
