# CLAUDE.md: how to work on the SEPA Resource Library and the SEPA Tools launcher

Read this first, every session. It is written for Claude (any version: the Claude app with this folder
connected, or Claude Code), so that whoever is maintaining the project can say what they want and
Claude can do it the way it has been done since 2026, without re-learning the project.

This repository is PUBLIC. Never put passwords, API keys or anyone's private details in any file here.
The passwords are in a private document the maintainers keep off GitHub (see "Secrets" below).

---

## 1. What this is

- **sepalibrary.org** is a static website (GitHub Pages, repo `jssst21/SEPALibrary`, domain in `CNAME`)
  built by Sean Snyder for the Southeastern Pennsylvania (SEPA) Red Cross Disaster Action Team (DAT).
  It is volunteer-built and NOT an official Red Cross product.
- **The SEPA Tools launcher** lives at `sepalibrary.org/app/` (folder `app/`). It is a home-screen web
  page (a PWA) of big buttons that open the tools field volunteers use: RC Care, Noggin, the Large Scene
  Reporting Tool, the Reception Center tool, Upcoming Events, New Security Rules, Call for Help, and so on.
  **This is the part that matters most.** The website itself is mothballed: it is mainly where the
  pages the launcher opens are built. People are not expected to browse it.
- **The field tools** (pages + `js/` files) share live data through a Google Apps Script backend:
  - Large Scene Reporting Tool: `pages/escalation.html`, `js/escalation.js`, `js/properties.js`
    (older name "Escalation Form": the Sheet tabs and code still say "esc"/"Escalations"; leave that)
  - Reception Center: `pages/reception.html`, `js/reception.js`
  - Shared by both: `js/current-ops.js` (Current Operations list), `js/event-log.js` (running log
    and photos), `js/ask-lead.js` (requests to join), `js/view-bar.js`
  - Parked or beta (hidden pending leadership clearance): Daily Shelter Report (`pages/shelter.html`),
    Offline SCIA (`pages/scia.html`), 6409 Requisition (`pages/req.html`), Feeding, Community, Shift Sign Up
- **Status (Dec 2026):** leadership has approved the Large Scene and Reception Center tools. The forms
  are not live with real client data yet; they are used for demos and meetings.

## 2. The words to use (and avoid)

- Say **"launcher"**, never "app". Red Cross IT does not allow apps, and leadership is wary of the word.
- Say **"put on your phone"**, never "install", in anything volunteers see.
- The launcher is **optional and supplementary**. Anything written for volunteers must make clear it
  replaces nothing and nobody has to use it.
- No logo anywhere (removed Dec 2026 because it looked like a Red Cross endorsement). Nothing replaces it.
- Never change official Red Cross branding. Our own materials use the existing site colors.
- No em dashes in anything we write, on pages or in documents.

## 3. Standing rules for the launcher and the tools

These were decided by Sean over many sessions. Do not undo one without asking the maintainer.

**Launcher (`app/index.html`)**
- The "Share SEPA Tools with someone" button must ALWAYS be visible without scrolling on a phone
  (check at 390x844). Any change that adds or moves buttons must be checked for this.
- Buttons are always a grid of tiles, including inside sub-screens (#security, #sandboxes, #mass-care...).
- Nothing reachable from the launcher may lead to the website. Back links go to `../app/`.
- Parked buttons have class `parked` (hidden, not deleted). To bring one back, remove `parked`.
- Never move the launcher out of `/app/`: installed home-screen icons are tied to that path.
  `sepalibrary.org/launcher` forwards to `/app/` and is the address used on QR codes and the Share screen.
- Announcement and Upcoming Event links go straight to each Volunteer Connection event page
  (`...vms_registration_event_detail&registration_id=...`), never to the VC calendar (illegible on phones).
- Phone notifications (OneSignal) are for new announcements only, never for Upcoming Events.
- The New Security Rules screen: the OneSource Toolkit tile and the three informal guides have the
  same size and prominence.
- Tap counts (`app/tap.js`) send only a button name. Never add anything that identifies a person or phone.

**Forms (Large Scene, Reception, Shelter)**
- Keep features the same across the forms; uniformity makes them easier to learn.
- Current Operations (open events) always shows at the top on every device, with the sand-colored
  "looking for current events" box while it loads.
- Closing or leaving an event lands on the select-event screen, never straight back into the last event
  (exception: Reception goes back in if the phone still has unsent intakes).
- Logins: user "lead" for leads and "Admin" for HQ. Switching from lead to HQ always needs the HQ password.
  No lockouts. HQ login lasts 7 days. Exports are HQ only. Requests to join show on both lead and HQ
  screens until someone answers.
- The logins look like security but protect little; that is deliberate (people find them reassuring).
  Do not add friction, and do not remove the logins either.
- Signal at scenes is often spotty. Do not redesign how saving works; the simplest, least invasive fix
  wins. The stress tests (Oct 21 and 27, 2026) are documented in CHANGELOG.md.
- Auto-delete is ON for the Large Scene and Reception tools since Jan 1, 2027 (AUTO_DELETE_ESC and
  AUTO_DELETE_REC in the script): a worksheet with no changes for 5 days is cleared to "Escalations cleared",
  a reception center is deleted 5 days after its last intake, checked as phones use the forms and every
  night at 3 AM. AUTO_DELETE (the parked Daily Shelter Report and Offline SCIA) is still OFF; ask the
  maintainer before turning it on. Events kept for demos must be touched within 5 days or they go.

**Working style**
- **Mockups first, always**, for anything visual. Render the current screen and the proposed screen,
  stacked one above the other, and wait for approval before building.
- Flag consequential changes before making them, and ask before changing how things are built.
- If you notice a broken link or similar problem elsewhere, fix it and say so.
- Small fixes to grammar, typos and formatting glitches don't need asking.

## 4. How the pieces connect

| Piece | Where | Notes |
|---|---|---|
| Website files | this repo, served by GitHub Pages | live about 1 minute after a push |
| Backend URL | `js/config.js` (`SEPA_BACKEND_URL`) | the Apps Script web app's /exec address. Never change it casually |
| Backend code | `google-apps-script/sepa-backend.gs` | the master copy. The live copy is the Apps Script project "SEPA Library Backend" |
| Data | Google Sheet "SEPA Library Data" (ID in the .gs file) | one tab per kind of data; the header of the .gs file lists them |
| Settings | the Sheet's "Settings" tab | report and digest emails, logins, OneSignal keys. Secrets live here, not in code |
| Library documents | Google Drive folder "SEPA Library Files" | see LIBRARY FILES at the end of the .gs |
| Phone notifications | OneSignal (account under the SEPA Gmail) | App ID in `app/index.html`; the REST key only in Settings |
| Owner account | the SEPA admin Gmail ("sepalibrary") owns the Sheet, the script, Drive and OneSignal | |

Scheduled jobs in the script: the weekly broken-link check (`linkCheck`, Mondays 8 AM) and the weekly
tap digest (`tapDigest`, Mondays 8 AM), both emailing the addresses in Settings. Turn them on or off with
`startLinkCheck`/`stopLinkCheck` and `startTapDigest`/`stopTapDigest`.

## 5. The release routine (every website change)

1. `git status -sb` and `git log --oneline -1`. Pull first if another maintainer may have pushed.
   If the current version was already pushed, start a new version number.
2. Make the change.
3. Bump the version everywhere (the number looks like `0.27.N`):
   ```
   files=$(git grep -l "v=0\.27\.OLD" -- '*.html' '*.js'); sed -i "s/v=0\.27\.OLD/v=0.27.NEW/g" $files
   ```
   then the footers on `index.html` and `get-app/index.html` (`SEPA Resource Library v0.27.NEW<`).
   On a Mac use `sed -i ''`.
4. If anything in `app/` changed, bump `CACHE` in `app/sw.js` (`sepa-tools-NN` to NN+1) so phones update.
   A new file in `app/` also goes in the `FILES` list there.
5. Add a CHANGELOG.md entry at the top, in the same plain style: what changed, who asked, why, then the
   sw.js and version lines.
6. Test (section 7).
7. Give the maintainer the commit summary on its own line in a code block, for example:
   ```
   v0.27.NEW: Short plain description
   ```
   The maintainer commits and pushes in GitHub Desktop. Do not push unless asked.
8. After the push, check the live site (`sepalibrary.org/app/?t=something` to dodge caches) and
   report what you verified.

## 6. Changing the Google script

The website can be pushed any time; the script must be deployed BEFORE a website change that needs it.

1. Edit `google-apps-script/sepa-backend.gs` in the repo first. It stays the master copy.
2. Open the live project: script.google.com, signed in as the SEPA admin account, project
   "SEPA Library Backend". If the browser has two Google accounts, use `script.google.com/u/1/home`
   (the number is that account's position). The Sheet's Extensions > Apps Script link fails with two accounts.
3. Before editing, confirm the live code matches the repo's last commit (`git show HEAD:...` SHA-256 versus
   the editor's text). If it does not, stop and ask: someone changed it outside the repo.
4. Put the new code in (paste the whole file, or apply the same edits), save, and compare the SHA-256
   with the repo file again.
5. **Deploy > Manage deployments > pencil (edit) > Version: New version > Deploy.**
   NEVER "New deployment": that makes a new /exec address and breaks every phone.
   Put the website version in the description. Note the version number (54 as of Dec 25, 2026) in
   CHANGELOG.md; the previous version is the revert point.
6. A new Google permission (a new kind of service) makes Google show a consent screen the first time
   a function runs. The account owner approves that; Claude does not click Allow.

## 7. Testing

- Visual and behavior checks: copy the pages into a scratch folder and load them in Playwright
  (390x844 phone size), blocking `script.google`, `onesignal` and fonts, or answering the script with
  canned JSON. Always check that the Share button is still on screen.
- Live checks: load `sepalibrary.org/app/` in a real browser after the push.
- Backend checks: run functions in the Apps Script editor and read the Execution log.
- Test data written to the Sheet (test taps, test events) gets deleted afterwards.

## 8. Secrets and private files

- Passwords and keys are kept in the Sheet's Settings tab and in the maintainers' private document
  "PRIVATE - Whats Connected to What" (kept off GitHub by `.git/info/exclude`). Ask the maintainer.
- Never type a password into a login screen for the maintainer; they sign in themselves.
- Known debt: the shared lead/HQ password appears in older CHANGELOG entries and an admin guide.
  When the forms go live, change both passwords in Settings and stop writing them in any file.
- `WHERE WE LEFT OFF.md` is Sean's private working log on his Mac (not on GitHub). The shared record
  is CHANGELOG.md plus the "Current status" section below.

## 9. Current status (update this section with every release)

- Last version: v0.27.152 (Dec 29, 2026). Apps Script deployment: Version 55 (auto-delete on, Jan 1, 2027).
- Live: launcher with tap counts, weekly link check and tap digest; Large Scene and Reception tools (demo data).
- Waiting: password change now that the forms are live;
  move the domain off GoDaddy (Admin Guides/6).
- Parked until leadership clears them: Shift Sign Up, Mass Care, Community, Daily Shelter Report, Beta Tests.
- Maintainers: Sean Snyder (owner). Mike Bradley being added (Admin Guides/7).
