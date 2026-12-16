# Changelog

All notable changes to this marketplace will be documented in this file.

## [Unreleased]

## [2.2.0] - 2026-12-16

Pick a tool by the job you need done. Nine plugin releases listed.

### Changed

- The README and the site open with a task chooser: four groups of jobs, one row per tool with the job, the tool and its first command. A "Close pairs" line separates tools that are easy to confuse (sniff, ui-ux-suite, secure-my-app; goalify, loopify).
- The site chooser is generated from `site/tools.json` by `scripts/build-site.mjs`. Each card shows when to use the tool, what it is not for, the install commands, a first prompt, a real output excerpt and its limit. It needs no script, works in light and dark, and respects reduced motion.
- The purpose line comes before the banner. The four translations carry the same chooser.
- Listed: sniff 0.9.6, ui-ux-suite 0.7.4, recap-studio 0.6.5, aws-cost-audit 0.4.6, goalify 3.1.5, humanizer 0.8.5, loopify 1.2.5, secure-my-app 0.3.3, contextify 0.3.5. Each fixes one first-use or error-recovery problem; see each plugin's changelog.
- ECOSYSTEM.md, QUALITY-BAR.md, llms.txt, AGENTS.md and CLAUDE.md carry the new versions and test counts re-run on 2026-12-16.

### Fixed

- The I4 fleet-check test edited a row it never built, so it could not fail. The fixture now edits its own row, and fixture edits must change the file.

## [2.1.5] - 2026-11-17

A clearer first screen, the Vercel skills CLI first, and the nine plugins' final versions.

### Changed

- The README opens with one line, three chips with proof, a works-with line and two install routes.
- Install leads with `npx skills add Aboudjem/<repo> -g`: one tool, all your projects, more than 70 agents.
- A row of agent badges links to each agent's command (`-g -a <agent>`). All nine install-tested into six agents.
- The Claude Code plugin route comes third. It says what the plugin adds for sniff, ui-ux-suite and recap-studio.
- The plugin table and the per-plugin blocks use each plugin's own one line, chips and limit at head.
- Listed: sniff 0.9.5, ui-ux-suite 0.7.3, recap-studio 0.6.4, aws-cost-audit 0.4.5, goalify 3.1.4, humanizer 0.8.4, loopify 1.2.4, secure-my-app 0.3.2, contextify 0.3.4.
- Each `marketplace.json` description equals its upstream `plugin.json`. recap-studio test count: 115.
- New hero banners and social preview: the headline, the three chips, the commands and the nine logos in a grid.
- llms.txt, AGENTS.md, ECOSYSTEM.md, the site page and the four translations carry the same changes.

### Fixed

- "Nine Claude Code tools" undersold the reach: every tool also installs in other agents. It now says "agent tools".
- The site heading "Works with any AI editor" overclaimed. It now says "Works in more than 70 agents".

## [2.1.4] - 2026-11-17

aws-cost-audit 0.4.3 and fresh secure-my-app counts. Install commands are unchanged.

### Changed

- aws-cost-audit 0.4.3 is listed. Its description now equals its `plugin.json`, word for word.
- aws-cost-audit lines say each cut is priced from AWS at run time, as its README does.
- The aws-cost-audit block says `make test` rejects a priced finding with no lookup record.
- aws-cost-audit test count: `Results: 144 passed, 0 failed` from `make test`.
- secure-my-app fixture checks: `54/54` from `make test`. Its block says `make test` replays the proof behind all 11 sample findings.
- The four translations carry the same changes.

### Fixed

- "every price checked live" overstated aws-cost-audit. Some figures come from a Cost Explorer read, not a unit price lookup.

## [2.1.3] - 2026-11-17

Truer lines from a final check, sniff 0.9.3, and fresh test counts. Install commands are unchanged.

### Changed

- sniff 0.9.3 is listed. Its lines now give one set of sizes from its README: about 440 MB to download, about 730 MB on disk on a Mac.
- The sniff block says the report opens with the verdict and says how many low-confidence findings it hid.
- sniff Limits: `sniff_install` reports progress, and a download cut midway returns setup steps instead of failing.
- Test counts re-read from each plugin README's Proof section: sniff 603 tests in 54 files, goalify 460/460, humanizer 90.
- `npm run sync:check` tries each upstream read up to three times, except a 404, before it counts the repo as unverified. Tests cover the retry.

### Fixed

- loopify: `STALE` needs a known interval and fires after more than two intervals, as loopify's README says.
- loopify: the status line has six verdicts; the block named three as if they were all.
- aws-cost-audit: `--yes` skips the typed yes. The README and the site now say so, and that it needs `jq`.
- "Each tool talks only to what you point it at" was false for sniff, which downloads its browser and checks external links.
- The FAQ said nothing in this repo runs on your machine. It holds scripts and tests, which run only when you run them.
- `llms.txt` and `QUALITY-BAR.md` said only contextify ships scripts. aws-cost-audit, goalify and loopify do too.
- SVG text: "zero config" is now "no signup" (aws-cost-audit needs a configured AWS CLI).
  The editors strip no longer says "any MCP client": only three plugins ship an MCP server.

## [2.1.2] - 2026-11-17

The listing now says what each tool is for and how you can check it. Install commands are unchanged.

### Changed

- README first screen: a new tagline ("Nine Claude Code tools. One list. Proof for each."), one sentence, the two commands,
  the real install output, what the nine tools do for you, and a `Why use it` block with a proof per bullet.
  The limit that 10x lists plugins and does not sandbox them now sits on the first screen.
- The plugin table has one benefit-led line per plugin. Each per-plugin block leads with that plugin's promise,
  three benefits and its main limit, taken from the plugin's own README at its current release.
- "What is a plugin marketplace" moved from the opening line to the FAQ.
- `metadata.description` is now 158 characters instead of over 1,000, and drops "ship quality", which no command proves.
- Each plugin `description` in `marketplace.json` now equals its upstream `plugin.json`, so `npm run sync:check` reports no description drift.
- The four translated READMEs, `ECOSYSTEM.md`, `QUALITY-BAR.md`, `llms.txt`, `AGENTS.md` and `site/index.html` carry the same copy and the current versions.
- Hero banners, logos and the social preview carry the new headline. `.github/assets/social-preview.png` was rebuilt from `social-preview.svg`.

### Fixed

- sniff: it now depends on `zod` only and downloads its browser engine on first use. The docs said 17 runtime dependencies.
- sniff: the Limits entry about a slow first MCP start and a warm-up command is gone. Since 0.9.1 the server answers before the browser download.
- `claude plugin list`: sniff no longer shows the "packages it lists were not installed" note; recap-studio still can.
- recap-studio's MCP server runs with `npx -y github:Aboudjem/recap-studio mcp`. The docs said it needed a built clone.
- Test counts re-read from each plugin README's Proof section: sniff 555 tests in 52 files, recap-studio 113, secure-my-app 152 manifest checks.
- The hero banners said "Eight plugins"; the hero diagram's recap-studio chip said "5-MIN", a claim recap-studio no longer makes.

## [2.1.1] - 2026-11-17

Fixes from an independent check of 2.1.0, plus three plugin patch releases. Install commands are unchanged.

### Fixed

- `npm run sync:check` no longer prints `drift: none` when it could not read a plugin repo.
  It prints `unverified: <n> of <total> ...` and exits 1. Tests cover the all-failed and partly-failed cases.
- The scheduled sync writes only pins it read. A run that read none exits 1 and commits nothing.
  It now rebases and retries when another push lands first.
- `llms.txt` and `AGENTS.md` claimed a 29-item checklist; `QUALITY-BAR.md` has 30. They no longer state a count,
  and a test fails if any doc states one that differs.
- README: the Proof column names a line each command prints. The quick-start block shows both commands.
- "third gate label" now reads "third verdict", as in secure-my-app's own README.
- `QUALITY-BAR.md`: "Verify before listing" is now two short lists, tool plugins and skill plugins,
  with commands that work today. A stale sentence about 2026-09-03 results is gone.
- `docs/SYNC.md` no longer says the listed descriptions differ from upstream; all nine match.

### Added

- README Limits: sniff's MCP server downloads a browser stack on first start and can pass the connect timeout.
  Warm it up with `npx -y sniff-qa --version`. `claude plugin list` can show informational notes.

### Changed

- Pins: humanizer 0.8.1, loopify 1.2.2, contextify 0.3.2. The humanizer listing uses its new upstream description.
- Test counts refreshed: loopify gained a `5/5` suite, contextify's manifest suite is `155/155`.

## [2.1.0] - 2026-11-17

Two plugins joined the list since 2.0.1, all nine got a new release, and CI now loads the manifest
with a real Claude Code. No breaking change: every install command stays the same.

### Added

- **secure-my-app** (MIT) as the eighth plugin. It finds what a stranger can take from your app,
  then proves each fix shut with the same command. It was first listed as `lockpatch`.
- **contextify** (MIT) as the ninth plugin. It tells every coding agent how your repo works, then
  checks that it is still true.
- `category` on each marketplace entry, shown by Claude Code before install.
- A Proof section in the README: four claims, each with the command that prints it.
- A FAQ (six questions) and a Limits section in the README.
- CI loads the manifest with a pinned Claude Code (`claude plugin validate . --strict`) on every push
  and pull request. The step used to skip when the CLI was absent, which was always.
- Every GitHub Action is pinned to a commit sha; dependabot keeps them current. CODEOWNERS and a
  pull request template.
- `CONTRIBUTING.md`: plugin names never change; use the `renames` map if one must.
- `FLEET-STANDARD.md`, `FLEET-TRIAGE.md` and `scripts/fleet-check.mjs` with its tests: one bar for every
  public repo of the owner, a verdict per repo, and the checker. Run it with `npm run fleet:plugins`.

### Changed

- Version pins, synced from each plugin repo: sniff 0.9.0, ui-ux-suite 0.7.0, recap-studio 0.6.1,
  aws-cost-audit 0.4.1, goalify 3.1.1, humanizer 0.8.0, loopify 1.2.1, secure-my-app 0.3.0,
  contextify 0.3.1.
- Each entry's description now equals the one in the plugin's own `plugin.json`, so
  `npm run sync:check` reports no description drift.
- `README.md`, `ECOSYSTEM.md`, `llms.txt`, `QUALITY-BAR.md`, `AGENTS.md` and `CLAUDE.md` agree with the
  manifest. The test counts were re-derived from each plugin's README Proof section, with the command.
- `QUALITY-BAR.md`: verification table and "Last verified" date are now 2026-11-17. It no longer asks
  plugins for a stars badge and points to `FLEET-STANDARD.md`.
- README order is now install, the plugins, how it works, proof, FAQ, limits. The first screen shows
  the real output of the two install commands. The stars badge is gone.
- The README says that `npx skills add Aboudjem/10x` finds no skills, and why: install per plugin repo.
- Agent counts ("77", "70+") are replaced by a link to the skills CLI's own list.
- `SECURITY.md` lists all nine plugin repos. The four translated READMEs follow the new structure.
- `docs/DISTRIBUTION.md` and `docs/VIDEO-EMBED.md` count nine plugins.

### Removed

- `docs/LAUNCH-PLAN.md`, an internal note for the four-plugin launch.
- `docs/VIRAL-AUDIT.md`, an internal score sheet that no command can re-print.

## [2.0.1] - 2026-09-03

A motion identity across the whole fleet, and the literal synthwave scenery removed everywhere.
No behaviour changes, no new plugins.

### Changed

- **Every tracked asset in all eight repos is rebuilt** on one principle: the whole mark is drawn
  once as a muted track and a single bright element travels over it, so no frame of the loop is an
  incomplete logo and the reduced-motion resting frame is the finished mark. The hub's own motion is
  a light circling an open ring while a bar escapes through its gap.
- **The scenery is gone.** No sun disc, no horizon line, no perspective grid and no band cuts in any
  of the 61 tracked SVGs across the eight repos. The palette, the soft dual-tone wash, the restrained
  glow and the mono eyebrows stay.
- **Zero SMIL.** 42 SMIL nodes became CSS, gradient colour drift included, so the
  `prefers-reduced-motion` guard now reaches every animation in the system.
- **The plugin table shows the marks.** Each row's thumbnail is now that plugin's
  `logo-mark-animated.svg` at 40 px instead of a static PNG at 28 px, in `README.md` and all four
  translations. 28 px was measured and four of the eight marks did not read at it.
- **Every text fill re-measured** against the ground it actually ships on, by rendering each file
  with its text removed and sampling under each run. Tightest pair in this repo: 4.66:1.
- `site/index.html` takes the lifted v2 ground and text tokens.
- **All seven plugins released and re-pinned**: sniff 0.8.0 to **0.8.1**, ui-ux-suite 0.6.0 to
  **0.6.1**, recap-studio 0.5.0 to **0.5.1**, aws-cost-audit 0.3.0 to **0.3.1**, goalify 2.6.0 to
  **2.6.1**, humanizer 0.7.0 to **0.7.1**, loopify 1.1.0 to **1.1.1**. Every prose surface
  (`ECOSYSTEM.md`, `llms.txt`, `QUALITY-BAR.md`, `AGENTS.md`, `CLAUDE.md`) was refreshed to match,
  and every test figure in them was re-derived by running the command in the plugin's own repo.

### Added

- `.github/assets/logo-mark-animated.svg` and `.github/assets/logo-mark-animated-light.svg`, a
  256x256 animated mark on a rounded tile with dark and light variants.
- `logo-mark.png`, `logo-mark-512.png` and `social-preview.png` are now headless-Chrome renders of
  the mark's reduced-motion resting frame, so the raster cannot drift from the vector.

## [2.0.0] - 2026-09-02

The whole marketplace was rebuilt in one pass: a new visual identity, a rewritten README on every
repo, a released version of all seven plugins, and the hub's own docs reconciled against them.

### Added
- **Neon Noir identity.** The hub's assets were rebuilt on the palette in `.goal/research/svg-design-system.md`: new `hero-banner-dark.svg` and `hero-banner-light.svg` (1200x400), a rebuilt `logo-dark.svg` / `logo-light.svg` pair carrying the interlocking hub mark, a rebuilt `hero-diagram.svg` holding all seven plugin cards, a rebuilt `editors-strip.svg`, a rebuilt `social-preview.svg`, plus `logo-mark.png`, `logo-mark-512.png` and a regenerated 1280x640 `social-preview.png`. All motion that moves an element is now CSS, so `prefers-reduced-motion` actually stops it; SMIL is left only for gradient colour drift, which that media query cannot reach. Every file is GitHub-safe: no `<script>`, no external reference, and it renders in headless Chrome with no console error.
- `QUALITY-BAR.md` gained a "Verification runs" table recording the exact command and output behind every test figure quoted on this site, all re-derived on 2026-09-02.

### Changed
- **README rewritten** to the marketplace-hub skeleton, 251 lines down to 161. One first screen with the hero banner, badges, the language row, a tagline that explains what a plugin marketplace is, jump links and the `claude plugin marketplace add Aboudjem/10x` line before the first heading. Then one `## Install` block showing the `claude plugin install <name>@10x` and `npx skills add Aboudjem/<repo>` patterns once each, one seven-row plugin table carrying each plugin's own logo mark, one four-line block per plugin, one editor table, and the six-row bar. The seven per-plugin diagrams, the Star History chart and the social badge row are gone.
- **All seven plugins released and re-pinned**: sniff 0.7.0 to **0.8.0**, ui-ux-suite 0.5.0 to **0.6.0**, recap-studio 0.4.0 to **0.5.0**, aws-cost-audit 0.2.0 to **0.3.0**, goalify 2.5.0 to **2.6.0**, humanizer 0.6.2 to **0.7.0**, loopify 1.0.0 to **1.1.0**. Each release carries its own Neon Noir identity, a rewritten README with four translations, three shipped improvements and an `npx skills add` install path. `sync-plugins.yml` wrote every pin; `node scripts/sync-plugins.mjs --check` reports `drift: none`.
- Every plugin `description` in `marketplace.json` now matches its plugin's rewritten README purpose, and `metadata.description` was rewritten to the same set of claims.
- `CLAUDE.md`, `AGENTS.md`, `ECOSYSTEM.md`, `llms.txt` and `QUALITY-BAR.md` carry the seven new versions, the 2026-09-02 date, and test counts re-derived by running each plugin's own suite: sniff 507, ui-ux-suite 356, recap-studio 73, aws-cost-audit 62 smoke checks, goalify 126 manifest plus 83 skill-eval plus 18 lint checks, humanizer 64, loopify 158 manifest plus 153 skill-eval plus 13 lint checks.
- **The "zero bloat" bar is now honest.** The old wording claimed zero runtime dependencies across the shelf, and that was false twice over. sniff carries 16, among them Playwright and Lighthouse, because walking a real app in a real browser needs a browser. recap-studio's root package declares none, but its workspace packages pull `zod` and its web app pulls Next, React and Mermaid, because it renders pages. `QUALITY-BAR.md` item 1 now reads as "no runtime dependency the tool does not need" rather than "zero", names both exceptions, and explains how a maintainer judges it. Item 2 now says a plugin that needs credentials for the service it audits must say so on its first screen, because aws-cost-audit needs a configured AWS CLI. Item 4 became "runs outside Claude Code", since four of the seven are skill plugins with no MCP server.
- `site/index.html` moved to the Neon Noir tokens, its copy is in sync with the README, and it no longer embeds `demo.gif`, which is on the retired amber palette and captions "ZERO DEPENDENCIES".
- The `editors-strip.svg` header read "WORKS AS A STANDALONE MCP SERVER IN", copy carried over from a plugin repo. 10x is a marketplace, not an MCP server, so it now reads "WORKS IN THESE EDITORS AND ANY MCP CLIENT".
- The four localized READMEs were rewritten from the new English README.
- Three CLI reviewers graded the new README against the seven plugin repos. Their corrections are in it: the skills CLI symlinks by default so it "installs" rather than "copies"; recap-studio ships an MCP server but has no `npx` one-liner and runs from a built clone; humanizer ships a metrics CLI, so the count of command-line tools was wrong; the bar is a listing requirement, so it says plugins are "held to" it rather than that each has been audited against it.

### Fixed
- `CLAUDE.md` documented `.github/workflows/bump-plugin.yml`, a file removed in 1.9.0 when `sync-plugins.yml` replaced it. That section now describes the workflow that actually runs, including its six-hour schedule, its `plugin-released` dispatch trigger, and the fact that it writes only `version` fields.
- The stray `## [Unreleased] - 2026-05-29` section was folded into `[1.5.0]`, the release those changes actually shipped in.

### Removed
- The seven per-plugin diagram SVGs (`sniff-diagram.svg`, `uiux-diagram.svg`, `recap-studio-diagram.svg`, `aws-cost-audit-diagram.svg`, `goalify-diagram.svg`, `humanizer-diagram.svg`, `loopify-diagram.svg`). Each plugin now owns its own diagram in its own repo, where it stays in sync with the tool it describes. `deploy-pages.yml` no longer copies them.

### Note on versioning
This release also covers the CHANGELOG entries 1.6.0 to 1.9.0 (and the untagged 1.0.0 and 1.3.0), which were never tagged.

## [1.9.0] - 2026-09-01

### Added
- **Connected marketplace.** `scripts/sync-plugins.mjs` (Node 22, no dependencies, written test-first with `tests/sync-plugins.test.mjs`) reads every listed plugin's upstream `.claude-plugin/plugin.json`, rewrites only lagging `version` pins byte-for-byte, reports description drift without writing it, and prints `drift: none` or the bump list. `.github/workflows/sync-plugins.yml` runs it every 6 hours, on a `plugin-released` `repository_dispatch` and on demand, and commits `chore(sync): <plugin> <old> -> <new>` as `github-actions[bot]`. `validate.yml` gained a blocking `drift` job (unit tests + `--check`). `docs/SYNC.md` explains the chain, the schedule, the guard, what syncs (versions) and what does not (prose), how to add plugin #8, and the `TEN_X_DISPATCH_TOKEN` setup; it is linked from `README.md`, `CONTRIBUTING.md` and `AGENTS.md`. `package.json` (private) wires `npm test`, `npm run sync:check` and `npm run sync:write`.
- **Five sender workflows.** `recap-studio`, `aws-cost-audit-skill`, `goalify`, `humanizer-skill` and `loopify` each got a `.github/workflows/release.yml` (tag `v*` -> verify the tag matches `plugin.json` -> GitHub release -> `plugin-released` dispatch to 10x), modeled on the one `sniff` and `ui-ux-suite` already had. Until `TEN_X_DISPATCH_TOKEN` is set in those repos the dispatch step logs a notice and the 6-hour pull sync covers it.
- `demo.gif` gained a 3.0 s teal `loopify` title-card beat (`scenes/loopify.html` -> `clips/cl.mp4`, "PLUGIN 07 - Hand Claude a job that repeats") after the humanizer beat; the intro card now says "7 PLUGINS". 960x540, 675 frames (was 642), 6.1 MB. `docs/VIDEO-EMBED.md` describes the seven-beat reel.

### Changed
- `README.md` rewritten as seven compact plugin cards (417 -> 251 lines): badge heading, the plugin's own tagline, two or three plain sentences, the diagram, the install block, one sourced proof number (or none) and the GitHub link. Every number traces to the plugin's own README or `plugin.json`; the roster note keeps only sourced facts. Reviewed by a separate two-persona judge (non-technical reader 3/3, mechanical checks 10/10). "How it works" links `docs/SYNC.md`.
- **humanizer** pinned at **0.6.2** (was 0.1.0, five minor versions behind its repo) and described with **55** AI writing patterns (was 43) in `marketplace.json`, `README.md`, the four translations, `llms.txt`, `site/index.html`, `AGENTS.md`, `ECOSYSTEM.md`, `QUALITY-BAR.md` and the title and aria-label of `humanizer-diagram.svg`.
- recap-studio's "one-page explainers in under 5 minutes" (10x's own wording) now says "you can read offline in about 5 minutes", which is what its `plugin.json` states; the `ATTRIBUTED` label in `aws-cost-audit-diagram.svg` moved below the ring it straddled and the overflowing `verified live · $/unit` tag reads `verified live`.
- Unsourced claims cut everywhere they appeared: ui-ux-suite's "24 named UX laws" (its README states no count; the copy now says it cites the named law behind every finding), aws-cost-audit's "independently verified end-to-end on a live account", and the goalify/loopify eval figures in the README roster note. The quality bar is eight points and 28 items (`llms.txt` and `AGENTS.md` said 32).
- The four translated READMEs (`zh-CN`, `ja`, `es`, `fr`) rewritten from the new English README with the same 13 headings, seven badge cards and absolute asset links.
- `SECURITY.md` lists all seven plugin contacts and the CI drift check; `docs/LAUNCH-PLAN.md` is marked as the historical four-plugin plan; `.gitignore` ignores `.goal/`.
- GitHub repo settings: description names all seven plugins, homepage set to the Pages site, topics gained `claude-code-plugins`, `agent-skills`, `claude-skills`.
- `validate.yml` link check: lychee now gets `GITHUB_TOKEN` and skips `adam-boudjemaa.com` (refuses GitHub-hosted runners) and GitHub `/stargazers` pages (404 to non-browser clients), which had been failing the job since before this release.

### Fixed
- `editors-strip.svg` lost two of its eight editor chips, `logo-light.svg`/`logo-dark.svg` pulled their sparkles onto the wordmark, and `aws-cost-audit-diagram.svg` stacked savings rows 2 and 3 onto row 1: a CSS `transform` keyframe was overriding the attribute `transform` that positioned the same element (the class of bug `[1.8.0]` fixed in `goalify-diagram.svg`). The position now lives on a wrapper `<g>`. `humanizer-diagram.svg` had the same latent bug on its second chip (noted in `[1.8.0]`) and gets the same fix. Re-rendered and seek-proved at t=0.3 s and t=4.5 s; a static re-scan finds no remaining case in any of the 12 SVGs.
- `uiux-diagram.svg`: the 12-dimension caption was clipped mid-word; it now wraps onto three lines inside its frame at 900 px and 380 px.

### Removed
- `.github/workflows/bump-plugin.yml` (single-pin bump on dispatch), replaced by `sync-plugins.yml`, which accepts the same `plugin-released` payload and re-reads every upstream instead.

## [1.8.0] - 2026-09-01

### Added
- **loopify** (1.0.0, MIT) joins the marketplace as the seventh plugin: a Claude Code skill for a job that repeats rather than finishes (babysitting a release PR, watching a deploy, sweeping new bug reports). It writes the brief (a standing file the loop re-reads at the start of every tick) plus the line (one short string you paste into Claude Code's built-in `/loop`), with a tick cap, a stop rule and five safety rails; every tick logs what it did to `TICKS.md` and leaves what it cannot do safely in `QUEUE.md`. Installed from the `github` source (`Aboudjem/loopify`). Listed under the same skill-plugin carve-out as `aws-cost-audit`, `goalify` and `humanizer` (the dual-mode/MCP and standalone-CLI bar items do not apply to a skill plugin).
- New animated, GitHub-safe `.github/assets/loopify-diagram.svg` (teal `#14b8a6` accent, hand-authored SMIL/CSS, three stages: scope one cycle -> the brief and the line -> every tick re-reads the brief and logs to `TICKS.md`, with `prefers-reduced-motion` and light-mode guards, no scripts or external refs).

### Changed
- Roster is now seven plugins across every text surface: `marketplace.json` (7 entries, passes `claude plugin validate . --strict` clean), `README.md` (badge `plugins-6`->`7`, hero alt text, new plugin card 07, editor/skill carve-out, roster note), `QUALITY-BAR.md` (roster table 6->7 + loopify skill carve-out note), `ECOSYSTEM.md` (table row + what's-tested bullet + hub bumped to v1.8.0), `llms.txt`, `AGENTS.md`, `examples/README.md`, `site/index.html`, `CLAUDE.md` (current pins), and the four localized READMEs (`zh-CN`, `ja`, `es`, `fr`).
- **goalify refreshed to 2.5.0** on every surface. It no longer self-deletes: goalify now writes the brief (a file the run works from) plus the condition (one line you paste into `/goal`), and on full success the run quotes the passing checks and archives the brief to `.goal/done/` instead of deleting it. The pin, the descriptions, the README pitch and heading, the diagram alt text, and the `<text>` inside `goalify-diagram.svg` ("SELF-DELETING" -> "ARCHIVED ON DONE", "rm /goal" -> ".goal/done/") were all updated to match.
- `hero-diagram.svg` rebuilt from a 3-3 (six-card) grid to a 4-over-3 layout that holds seven plugin cards, on a widened `0 0 1560 480` viewBox; `aws-cost-audit` moved up to the top row, the bottom row of three was re-centred under it, a teal `#14b8a6` `loopify` card was added bottom-right, and the seven hub-to-card flow paths were recomputed. `social-preview.svg` sub-tagline updated to "7 plugins. sniff, ui-ux-suite, recap-studio, aws-cost-audit, goalify, humanizer, loopify."
- `social-preview.png` regenerated from the updated `social-preview.svg` via headless Chrome at exactly 1280x640 (the `system-ui` wordmark/taglines fall back to San Francisco since Inter is not installed; the JetBrains Mono install pill renders natively). It now reads "7 plugins ... loopify."
- `demo.gif` is not yet re-recorded for seven plugins: deferred. The reel still runs its six beats and has no `loopify` segment; `docs/VIDEO-EMBED.md` now says so instead of claiming the montage covers every plugin.

### Fixed
- The `check-in` keyframes in `goalify-diagram.svg` animate `transform: translateX(...)`, and a CSS transform overrides the element's SVG `transform` presentation attribute. The second and third checklist rows carried their row offset on that same element, so once the animation settled all three rows collapsed onto the first. The offsets now sit on a wrapper `<g>` and the animated `<g>` sits inside it. `loopify-diagram.svg` uses the fixed shape from the start. (`humanizer-diagram.svg` has the same latent problem on one of its two chips and is left untouched here.)

## [1.7.0] - 2026-05-30

### Added
- **humanizer** (0.1.0, MIT) joins the marketplace as the sixth plugin: a Claude Code skill that detects 43 AI writing patterns and rewrites text with sentence-length burstiness, 5 voice profiles (casual, professional, technical, warm, blunt), and a 0-100 AI-tell score, across three modes (detect, rewrite, edit). Pure Markdown, zero dependencies, no network calls. Installed from the `github` source (`Aboudjem/humanizer-skill`). Listed under the same skill-plugin carve-out as `aws-cost-audit` and `goalify` (the dual-mode/MCP and standalone-CLI bar items do not apply to a skill plugin).
- New animated, GitHub-safe `.github/assets/humanizer-diagram.svg` (magenta `#d946ef` accent, hand-authored SMIL/CSS, three stages detect -> rewrite -> humanized, `prefers-reduced-motion` and light-mode guards, no scripts or external refs).

### Changed
- Roster is now six plugins across every text surface: `marketplace.json` (passes `claude plugin validate . --strict` clean), `README.md` (badge `plugins-5`->`6`, hero alt text, new plugin card 06, editor/skill carve-out, roster note), `QUALITY-BAR.md` (roster table 5->6 + humanizer skill carve-out note), `ECOSYSTEM.md` (table row + what's-tested bullet + hub bumped to v1.7.0), `llms.txt`, `AGENTS.md`, `examples/README.md`, `site/index.html`, and the four localized READMEs (`zh-CN`, `ja`, `es`, `fr`).
- `hero-diagram.svg` rebuilt from a 3-2 (five-card) grid to a 3-3 layout that holds six plugin cards on the same `0 0 1320 480` viewBox; the bottom row was realigned to the top row's columns and a magenta `#d946ef` `humanizer` card added bottom-right, with the six hub-to-card flow paths recomputed. `social-preview.svg` sub-tagline updated to "6 plugins. sniff, ui-ux-suite, recap-studio, aws-cost-audit, goalify, humanizer."
- `social-preview.png` regenerated from the updated `social-preview.svg` via headless Chrome at 1280x640 (the `system-ui` wordmark/taglines fall back to San Francisco since Inter is not installed; the JetBrains Mono install pill renders natively). It now reads "6 plugins ... humanizer."
- `demo.gif` rebuilt to a ~54s montage that now includes a `humanizer` beat: a 3.0s magenta title-card segment (`scenes/humanizer.html` -> `clips/chum.mp4`, accent `#d946ef`) inserted after the goalify beat and before the editors strip, crossfaded into the chain via an updated `xfade.txt`/`build_concat.sh`. `humanizer` is skill-only so it has no hero segment. Output is 960x540, 6.78 MB (under the 10 MB GitHub cap). The demo pipeline (`demo-output/`, gitignored) and `make-titles.sh` were updated to include the humanizer card.

## [1.6.0] - 2026-05-30

### Added
- **goalify** (1.0.0, MIT) joins the marketplace as the fifth plugin: a Claude Code skill that scopes a big coding task, locks the few real decisions, and writes a self-contained, self-deleting `/goal` file so a fresh full-context session executes and verifies the whole job, then deletes the file only on full success. Installed from the `github` source (`Aboudjem/goalify`). Listed under the same skill-plugin carve-out as `aws-cost-audit` (the dual-mode/MCP and standalone-CLI bar items do not apply to a skill plugin).
- New animated, GitHub-safe `.github/assets/goalify-diagram.svg` (green `#3FB950` accent, hand-authored SMIL/CSS, `prefers-reduced-motion` and light-mode guards, no scripts or external refs).

### Changed
- Roster is now five plugins across every text surface: `marketplace.json` (passes `claude plugin validate . --strict` clean), `README.md` (badge `plugins-4`->`5`, hero alt text, new plugin card 05, editor/skill carve-out, roster note), `QUALITY-BAR.md` (roster table 4->5 + goalify skill carve-out note), `ECOSYSTEM.md` (table row + what's-tested bullet + hub bumped to v1.6.0), `llms.txt`, `AGENTS.md`, `examples/README.md`, `site/index.html`, and the four localized READMEs (`zh-CN`, `ja`, `es`, `fr`).
- `hero-diagram.svg` rebuilt from a 2x2 (four-card) grid to a balanced 3-2 layout that holds five plugin cards, on a widened `0 0 1320 480` viewBox; cards refactored into self-contained group transforms. `social-preview.svg` sub-tagline updated to "5 plugins. sniff, ui-ux-suite, recap-studio, aws-cost-audit, goalify."
- `social-preview.png` regenerated from the updated `social-preview.svg` via headless Chrome at 1280x640 (the `system-ui` wordmark/taglines fall back to San Francisco since Inter is not installed; the JetBrains Mono install pill renders natively). It now reads "5 plugins ... goalify."
- `demo.gif` rebuilt to a ~52s montage that now includes a `goalify` beat: a 3.0s green title-card segment (`scenes/goalify.html` -> `clips/cg.mp4`, accent `#3FB950`) inserted before the editors strip and crossfaded into the chain via an updated `xfade.txt`/`build_concat.sh`. `goalify` is skill-only so it has no hero segment. Output is 960x540, 5.79 MB (under the 10 MB GitHub cap). The demo pipeline (`demo-output/`, gitignored) and `make-titles.sh` were updated to include the goalify card.

## [1.5.0] - 2026-05-30

### Changed
- The 2026-05-29 doc-alignment pass, previously filed under a stray `[Unreleased]` heading, ships here.
- Aligned the plugin one-liners across `marketplace.json`, `README.md`, `ECOSYSTEM.md`, and `llms.txt` so all four surfaces agree with each plugin's own README.
- sniff: corrected the README blurb to "Auto-detects your dev server" (was "framework and port"), matching the marketplace and llms.txt; framed `/sniff` as the flow-walk and named the unified `sniff` MCP tool.
- ui-ux-suite: aligned the 12 dimension labels in the README to the schema (interaction quality, information architecture, platform appropriateness) and stated it is audit-only ("it audits, it never edits"); kept the 311-test and 24-UX-law counts consistent.
- aws-cost-audit: led the marketplace description and the ECOSYSTEM row with "read-only"; corrected the ECOSYSTEM license from Apache-2.0 to MIT (matches the repo LICENSE, plugin.json, and the other surfaces).
- Removed marketing fluff ("Battle-tested") and sentence-break em-dashes from the docs.
- Synced marketplace pins to the four released plugins: `recap-studio` 0.3.1 -> 0.4.0 and `aws-cost-audit` 0.1.0 -> 0.2.0 (the auto-bump bot had already set `sniff` 0.7.0 and `ui-ux-suite` 0.5.0). Cross-checked each entry's version, description, and license against the plugin's live `.claude-plugin/plugin.json`.
- Removed the `metadata.keywords` array from `marketplace.json`. Claude Code ignores it at load time and its presence made `claude plugin validate . --strict` fail with an unknown-field error. `metadata.description` is kept, and per-entry `keywords` arrays are kept. Validation now passes clean under `--strict`.
- Refreshed plugin versions across the prose docs that the bump bot does not touch (`README.md`, `ECOSYSTEM.md`, `llms.txt`, `QUALITY-BAR.md`, `AGENTS.md`) to sniff 0.7.0, ui-ux-suite 0.5.0, recap-studio 0.4.0, aws-cost-audit 0.2.0.
- Corrected the recap-studio test figure to 43 tests across 5 test-bearing packages (was 44 across 6). Updated every "Last verified" / "Last aligned" date to 2026-05-30.
- Documented the one-line `curl` multi-CLI installer for the tool plugins across the README, ECOSYSTEM, and llms.txt, keeping `claude plugin install <name>@10x` as the primary path.
- Updated `AGENTS.md` validation guidance to require `claude plugin validate . --strict` (clean), reflecting the removal of `metadata.keywords`.

### Added
- Marketplace montage demo (`.github/assets/demo.gif` + `demo.mp4`) embedded in the README.
- Discoverability layer: a static GitHub Pages hub landing page (`site/index.html`) listing all four plugins with install commands and the one-line curl, plus `.github/workflows/deploy-pages.yml` to publish it.
- Localized full READMEs at `READMEs/{zh-CN,ja,es,fr}.md` and a language-switcher row at the top of the README.
- A Star History `<picture>` (dark/light) for `Aboudjem/10x` near the end of the README.
- `.github/FUNDING.yml` (`github: Aboudjem`).
- `CLAUDE.md` documenting the marketplace conventions (per-entry versions, no top-level version, no `metadata.keywords`), the bump-bot prose-drift gotcha, the gitleaks CI approach, and the funding handle.

### Fixed
- Animated SVGs now respect `prefers-reduced-motion`; added light-theme guards on the dark-only sniff and ui-ux diagrams.
- The `validate` CI secret-scan job was red: `gitleaks/gitleaks-action@v2` fails on this repo with "failed to scan Git repository error=stderr is not empty" (a known action bug). Replaced it with a pinned gitleaks v8.24.3 binary running `gitleaks dir . --no-banner --redact --exit-code 1`, a working-tree scan that does not depend on git history. Verified locally to exit 0 (no leaks). The `claude plugin validate` step now runs with `--strict`.
- Removed em-dashes (U+2014) from `CODE_OF_CONDUCT.md`, `SECURITY.md`, `docs/VIDEO-EMBED.md`, the `validate.yml` comments, and the `<text>` / comments of two SVG assets, per house style.

## [1.4.0] - 2026-05-28

### Changed
- Synced plugin pins to the current upstream versions: `sniff` 0.5.2 -> 0.6.1, `ui-ux-suite` 0.4.0 -> 0.4.1, `recap-studio` 0.2.0 -> 0.3.1. `aws-cost-audit` stays 0.1.0.
- Rewrote `metadata.description` and the per-plugin descriptions to be honest and count-free: dropped the hardcoded "427 tests" for sniff and the disowned "13 specialist agents / 7-dimension validation board" for recap-studio. sniff now describes its autonomous flow-walk model (walks your running app, finds real bugs; source scan via `sniff scan`); recap-studio is described as self-contained offline HTML explainers validated by deterministic heuristic checks.
- README roster note updated to sniff 0.6.1 (441 tests), ui-ux-suite 0.4.1 (311 tests), recap-studio 0.3.1 (44 tests), aws-cost-audit 0.1.0; dropped the "9.7/10" claim. Refreshed the sniff and recap-studio sections, diagram alt text, and feature table to match the honest framing, and added a pointer to each tool's own demo.
- `QUALITY-BAR.md` roster table updated to 0.6.1 / 0.4.1 / 0.3.1.

### Added
- `llms.txt`, `AGENTS.md`, `CODE_OF_CONDUCT.md` (by-reference), and `SECURITY.md`: the marketplace now satisfies its own QUALITY-BAR.md item 8.
- `.github/workflows/validate.yml`: CI that validates the marketplace JSON, runs `claude plugin validate .` when the CLI is available, checks markdown links (lychee), and scans for secrets (gitleaks). The existing `bump-plugin.yml` automation is kept.

## [1.3.0] - 2026-05-28

### Added
- `aws-cost-audit` v0.1.0: evidence-first AWS cost auditor that reads a live AWS account read-only, attributes every dollar, finds idle/orphaned/over-provisioned resources, verifies prices live (never hardcoded), and ships a safe, reversible, gated savings plan with confidence levels. A Claude Code skill plugin (no MCP server).
- Animated `aws-cost-audit-diagram.svg` asset.

### Changed
- README now features four plugins instead of three; roster note and "last verified" date updated to 2026-05-28.
- Recreated `hero-diagram.svg` to show all four plugins (it previously showed only two), in an even 2x2 grid; bottom caption no longer claims universal MCP dual-mode, since `aws-cost-audit` is skill-only.
- `social-preview.svg` updated from "3 plugins" to "4 plugins".
- Marketplace `metadata.description` and keywords now include `aws-cost-audit`, AWS, and FinOps; the dual-mode line is scoped to the tool plugins.

## [1.2.0] - 2026-05-13

### Added
- `recap-studio` v0.2.0: visual one-page explainers in under 5 minutes (13 specialist agents, 7-dimension validation board, mobile-first Next.js renderer, offline-safe demo for "Latest AI models").
- `QUALITY-BAR.md`: the explicit checklist every listed plugin must meet, with a `Verify before listing` section maintainers can run.
- Animated recap-studio diagram asset.

### Changed
- README now features three plugins instead of two.
- Bumped `sniff` pin from `0.4.0` → `0.5.2` to match upstream.
- Bumped `ui-ux-suite` pin from `0.2.0` → `0.3.0` to match upstream.
- `Works with any AI editor` section adds the recap-studio MCP scaffold path.

## [1.0.0] - 2026-04-17

### Added
- Initial marketplace with two curated plugins
- `sniff` - AI-powered QA testing plugin
- `ui-ux-suite` - Design audit tool across 12 dimensions
