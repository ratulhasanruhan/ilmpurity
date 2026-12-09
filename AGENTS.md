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
# build frontend with Wayfinder skipped (it shells out to php — vite.config.ts
# drops the plugin when SKIP_WAYFINDER is set; routes helpers are committed):
SKIP_WAYFINDER=1 NODE_ENV=production npx vite build   # bash
# $env:SKIP_WAYFINDER='1'; $env:NODE_ENV='production'; npx vite build  # powershell
```

`npm run build` only works if PHP is on PATH and `php artisan` runs (it calls `php artisan plugins:check-build` first). Wants Node 20.19+/22; builds on 20.18 with a warning. `public/build` is gitignored — upload it to the server for frontend changes.

## Deploying a change (manual — verified path)

1. Edit source.
2. React/CSS change → build locally (command above). Never build on the server.
3. Upload changed PHP/Blade/lang/module files + `public/build` if frontend changed.
4. On server: `php artisan view:clear`. NEVER `view:cache` (a certificate layout fails it). If `routes/*.php` or module route files changed also `route:clear` (routes ARE cached: `bootstrap/cache/routes-v7.php`; `route:cache` works and is safe to re-run).
5. Never overwrite the server `.env`.

`.github/workflows/deploy.yml` is VERIFIED WORKING (run 48415819758, Dec 9 2026): every push to main builds the frontend (Node 22, `npm ci` + `SKIP_WAYFINDER=1 npx vite build` — no PHP on CI; NO `NODE_ENV=production` or npm ci skips devDeps that vite.config.ts imports), packs the repo (release.tgz pre-touched + `--exclude` so tar doesn't read it mid-write), scp's to the app path, extracts over it, then `composer install --no-dev`, `migrate --force`, `config:cache`, `route:cache`, `view:clear` — wrapped in `php artisan down`/`up` maintenance mode. Secrets: `HOSTINGER_{HOST,USER,PORT,SSH_KEY,APP_PATH}`; deploy key `~/.ssh/ilmpurity-deploy-key` (comment `github-actions-ilmpurity`). WARNING: setting secrets from Git Bash mangles values starting with `/` into `C:\Program Files\Git\...` — always use `MSYS_NO_PATHCONV=1 gh secret set ...`. Manual upload still works for quick fixes.

## Payments — EPS (Modules/Billing)

- Settings live in DB row `type=payment, sub_type=eps` (admin → Settings → Payment → EPS). Fields: `test_mode`, `username`, `password`, `hashkey`, `merchant_id`, `store_id`, `device_type_id`. Never copy them into git or chat.
- `test_mode=true` → `https://sandboxpgapi.eps.com.bd` (left ON on purpose — sandbox rejects the live credentials; do NOT flip it off unless asked for live charges).
- `test_mode=false` → `https://pgapi.eps.com.bd`.
- Initialize must send a non-empty order id. `EpsController` builds `IPF` + datetime + rand(100,999), stored as temp-store key; `EpsPayment::initialize()` sends it as `CustomerOrderId`/`OrderId`/`merchantTransactionId`.
- Checkout starts at `POST /payments/eps/payment`. Return routes (GET, no auth):
  - `/payments/eps/success?tran_id={orderId}` → `payments.eps.success`
  - `/payments/eps/fail?tran_id={orderId}` → `payments.eps.fail`
  - `/payments/eps/cancel?tran_id={orderId}` → `payments.eps.cancel`
- Success verifies status SUCCESS/COMPLETED with EPS (`CheckMerchantTransactionStatus` returns a capital-S `Status` field — must read `Status`, not `status`), re-checks the returned `MerchantTransactionId`/`TotalAmount`, retries once for settlement lag, logs the user in, records the purchase, redirects to the item URL saved at checkout (fallback: student courses page). Temp row is kept when verification fails so the sale can still complete.
- `LOG_LEVEL=error` on production — `Log::info`/`Log::warning` never reach `laravel.log`. Payment failures must use `Log::error` to be visible.

## Customizations (all ported into git source as of the nested-curriculum deploy)

- Footer: `© 2026 Appibrium. All rights reserved.` with `Appibrium` linking to https://appibrium.com — `resources/js/layouts/footer/index.tsx`.
- Homepage Books section under Popular Courses — `resources/js/pages/intro/partials/home-1/books.tsx` wired as the `books` case in `home-1.tsx`; data from the active `books` page_section row (sort 5) via `PageSectionService::getBooks()`.
- Book page "Read sample" modal — `Modules/Store/resources/js/pages/products/show.tsx` + `has_sample` prop from `ProductController::details` + `read` helper in `resources/js/routes/products/index.ts`.
- Yellow "UI Lib" vendor warnings removed from the 8 Billing gateway components. `landing-footer.tsx`, `InnerSections.php`, and Frontend contact/refund JSX still contain UI Lib text but are not rendered on live.
- SEO: meta author "Ratul Hasan Ruhan, Appibrium", description credits Appibrium/Ratul, contact `admin@ipfacademy.com` — in DB settings + language cache. Seeders were NOT updated (SettingsSeeder still says UiLib, FooterSeeder still has uilib email) — do not re-seed.
- Demo images (mentors, courses, EPS checkout) and sample book PDFs are server media under `public/assets` / storage — not in git.

## Nested curriculum (shipped Dec 2026)

`course_sections` has `parent_id` (nullable FK → itself, cascade delete) + `children_order` (JSON `["lesson:5","quiz:3","section:9"]`). Mixed children render in `children_order` when set, else lessons→quizzes→sub-sections.

- Admin: `Modules/Course/.../dashboard/partials/curriculum.tsx` — recursive `SectionNode`, "Add Sub-section" + "Sort Items" (`POST dashboard/section/items-sort`, `sortSectionItems`) per section. Root sections still sort via `section.sort`.
- Public: `courses/partials/curriculum.tsx`; player: `course-player/partials/content-list.tsx` auto-expands the ancestor chain of the playing section.
- `CoursePlayerService::sectionContentItems` flattens the tree DFS for next/previous + completion.
- `DraggableContainer` compares `data-item_id` as string (was parseInt) so `type:id` refs survive sorting.
- `UpdateSectionRequest` rejects cycles; section `sort` is per-(course_id,parent_id) via the model `creating` hook; `deleting` recurses into child sections.

## Build quirks (no local PHP)

- `vite.config.ts`: `SKIP_WAYFINDER=1` drops the wayfinder plugin; route helpers in `resources/js/routes/` are committed and edited by hand (`section/itemsSort`, `products/read`, `storage` were added this way).
- `@/routes/storage` had no generated file → `resources/js/routes/storage/index.ts` created manually.
- `@/physicalclass` → `Modules/PhysicalClass` addon not installed → stub component committed at `Modules/PhysicalClass/resources/js/components/my-physical-classes.tsx` (tab is plugin-gated, never renders).
- `npm ci` fails: lock file was out of sync — `npm install` fixed it; commit the lock. If rolldown binding missing: `npm i @rolldown/binding-win32-x64-msvc --no-save`.
- Pre-existing tsc errors (unrelated): `AiGlobalContent*` types, `@/routes/storage` (now fixed), physicalclass import (now stubbed).

Site facts: navbar Books → `/products/books`; catalog is `/courses/all` or `/courses/{category}` (no public `/courses` index). Physical demo book "The Purification of the Heart" has no sample button (it's a physical product).

## Fonts

- Bengali text renders in **Li Ador Noirrit** (আদর নৈর্ঋত, Lipighor free font — official Unicode TTFs converted to woff2, all 10 weights at `public/assets/fonts/ador-noirrit/`).
- `@font-face` rules in `resources/css/app.css` use `unicode-range` (U+0964-0965, U+0980-09FF, U+200C-200D) so they only ever serve Bengali glyphs — Latin always uses the site's configured font.
- Stack set in `resources/views/app.blade.php`: `'Li Ador Noirrit', '{site font}', 'Noto Sans Bengali', sans-serif` (Noto kept as last-resort Bengali fallback; its Google Fonts link is still loaded).
- License note: font is free for commercial use but Lipighor forbids redistributing the font FILES elsewhere — keep them on this site only.

## Mail / auth (shipped Dec 2026)

- SMTP from DB row `type=smtp` (`SmtpConfig` middleware maps fields → `mail.*` config per request; Hostinger `smtp.hostinger.com:465` SSL, from `hello@ipfacademy.com`). Live send test passed.
- Registration requires email verification (`Registered` event → `VerifyEmailNotification` → signed `verify-email.verify` link); `/payments/*` is already `auth+verified` so unverified users can browse but not pay.
- Route name MUST be `verification.notice` — `EnsureEmailIsVerified` hard-codes it (was `verify-email.index` → 500 for unverified users; fixed).
- Forgot/reset password already worked (`PasswordResetLinkController` → `ResetPasswordNotification` → `reset-password.index?token&email`).
- `PurchaseConfirmationNotification` (mail+database) emails the buyer a receipt (item, invoice, transaction, amount in `selling_currency`) after every `coursesBuy` fulfilment — legacy course/exam/product path AND module payables — `rescue()` wrapped so a dead mailbox can't break a paid order. Physical orders also still notify seller (`NewProductOrderNotification`) and buyer on status changes.
- Notifications are sync (`Queueable` trait only, no `ShouldQueue`) — no worker needed.

## Storage — Cloudflare R2 (lesson videos + uploads)

- Active driver: `r2` (DB row `type=storage`, field `storage_driver`; options local/s3/r2/bunny — set in admin Storage settings or DB).
- `AppConfig` middleware loads `r2_*` creds from that DB row into `filesystems.disks.r2.*` per web request. `R2_*` vars also exist in server `.env` so console/queue contexts work.
- Bucket `ipfacademyres`, endpoint `https://52cbb7dd8c6c9a0ca8e4728155a7d3dc.r2.cloudflarestorage.com`, public URL `https://pub-502971a4346e4b8ea17e17030bc5fb4a.r2.dev`.
- Lesson videos upload via chunked multipart: server presigns `UploadPart` URLs, the browser PUTs chunks **directly to R2** → the bucket needs a CORS policy allowing `PUT`/`GET`/`HEAD` from `https://ipfacademy.com` (set in Cloudflare dashboard → R2 → bucket → Settings → CORS; object-level API tokens can't set it).
- Playback uses per-request presigned GET URLs (`LessonVideoUrlResolver`, ~20 min TTL) — videos are private; the pub-*.r2.dev URL is only for images/docs.
- `MediaItem`/`ChunkedUpload` rows store their `disk`, so files stay resolvable after switching drivers.

## Do NOT

- Print/commit SSH password, DB password, EPS secrets, or any `.env` value.
- `migrate:fresh`, drop, or replace the live DB.
- Touch tekfilizbd.com or trtexcellence.com.
- Force-push main.
- Commit `node_modules`, `vendor`, `public/build`, `public/storage`, private uploads, logs, cache.
- Turn EPS test mode off or run a real charge unless the owner asks.
- `php artisan view:cache` on production.
- Re-seed settings/footer/translations on production.
- Drop leftover WhatsApp-reminder / exam-timer DB tables — that code is gone but the tables may still be in use elsewhere.

## Open items

- EPS test mode still on → checkout fails sandbox auth. Live initialize was fixed to send the order id. Going live is a decision, not a bug; unverified whether any paid order completed since.
- Demo book PDFs are short placeholders; real files should replace them later (server media).
- CDN/Hostinger cache unverified — stale `public/build` is the first suspect after a frontend upload.
- hPanel cron for `php artisan schedule:run` unverified — TutorBooking tick tasks currently rely on the `RunTickFallback` middleware instead.
- EPS recovery: one real completed payment predates the Status fix — get its `IPF…` tran_id (EPS dashboard / browser history) and enroll via `coursesBuy`.
- Site phone numbers still placeholders.
