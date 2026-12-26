# BFSU V3.6 | Antigravity handover

Open `D:\CODING\BFSU-web` on **codex/storytelling-v3.5**. The owner wants an independent local review. Keep changes local until the owner separately approves publication. Do not push, merge, deploy or change DNS, mail, sharing permissions or hosting.

## Start here

- [Local review with portraits](http://127.0.0.1:5438/) · [public-ready preview](http://127.0.0.1:5436/) · [Vite development](http://127.0.0.1:5437/)
- [Society directory](http://127.0.0.1:5438/societies) · [BFSU](http://127.0.0.1:5438/societies/bfsu) · [SOBA](http://127.0.0.1:5438/societies/soba) · [FSS](http://127.0.0.1:5438/societies/fss) · [BPMSS](http://127.0.0.1:5438/societies/bpmss) · [About committee](http://127.0.0.1:5438/about#committee)
- [Anniversary](http://127.0.0.1:5438/#anniversary) · [Life at BFSU](http://127.0.0.1:5438/#life) · [Careers](http://127.0.0.1:5438/careers) · [SOBHA](http://127.0.0.1:5438/events/sobha-26) · [Abhimanthra](http://127.0.0.1:5438/events/abhimantra-2026)
- Open `D:\CODING\BFSU-v36-handover-private-42fa351\evidence\index.html` locally for screenshots, comparisons, silent demonstrations and a visual route index. Keep this material private.

## History and recovery

| Ref | What it contains |
| --- | --- |
| `abf1140` | V3.4 baseline, still the local main at handover |
| `1d6b3a2` | Last verified production, V3.4 plus the isolated Careers correction. Local origin/main and codex/careers-guidance-hotfix point here. Leave D:\CODING\BFSU-careers-hotfix intact. |
| `c4d5674` | V3.5, tagged rollback/pre-v3.6 |
| `4795474` | The same Careers correction applied independently on the development line |
| `b53bccc`, `b71b706`, `42fa351` | Society research and review, invitation, gallery work. The final one is tagged rollback/pre-antigravity-v3.6. |
| `e5696ac` | Local V3.6 navigation, compact teams, lighting and browser regression tests |
| `recovery/antigravity-v3.6` | Annotated tag on the handover commit, including this guide |

The Careers change had already been released before the local-only instruction. The prior [release record](docs/V3.6.md) identifies the verified live script as `index-CD33U9nB.js`. No later deployment was made in this review. Existing untracked reports and research remain in place. Avoid blanket staging.

The sibling backup contains `BFSU.bundle` with all Git refs, a SHA-256 inventory, `private-review`, `originals`, `research` and `evidence`. Keep it outside any public or synced site directory. To recover, verify the bundle from a Git checkout and clone into a **new** path. Restore only the earlier untracked material you need from `research\untracked`. The private review reads its files externally.

```powershell
$backup = 'D:\CODING\BFSU-v36-handover-private-42fa351'
git bundle verify "$backup\BFSU.bundle"
git clone --branch codex/storytelling-v3.5 "$backup\BFSU.bundle" D:\CODING\BFSU-local-restore
```

## Architecture and local operation

React 19 SPA with React Router 7, Vite 8, Tailwind 3, Radix Select and Lucide. Node 26.13.0 and npm 11.20.0 were used here. The package version is historical. Use Git refs for release identity. See [App](src/App.jsx), [style import order](src/main.jsx), [data](src/data), [visibility gates](src/utils/content.js), [content workflow](CONTENT_UPDATE_GUIDE.md) and [QA](qa). The regular build includes reviewed entries. Review mode also shows preview entries. A build can contain bundled data even when a route hides it. Never put private material in application data or assets.

Run commands from the project root. Use `npm ci` on a fresh checkout. Reuse the current servers while they are running. To restart, use one terminal per server. Rebuild after editing for ports 5436 and 5438. Vite development reloads automatically.

```powershell
npm run check
npm run preview -- --host 127.0.0.1 --port 5436 --strictPort

npm run dev -- --host 127.0.0.1 --port 5437 --strictPort

node node_modules/vite/bin/vite.js build --mode review --outDir dist-ssr/review --bypass-lock
node scripts/preview-leadership.mjs "D:\CODING\BFSU-v36-handover-private-42fa351\private-review"
```

The last server binds only to 127.0.0.1 and injects the allowlisted files from `review.json`. The existing running instance uses the original private v36 directory. The sibling copy can replace it on restart. Plain `npm run review` lacks the private image service. Never expose port 5438, upload either review directory or publish a review build.

## Editorial and visual decisions

- Keep dark default, both themes, Newsreader and Instrument Serif, thin rules, readable captions and quiet controls. Avoid large repeated cards, unnecessary arrows, carousel controls and decorative effects competing with photography. Keep the seasonal hero and footer intact.
- [HeroSection](src/sections/HeroSection.jsx) selects seasonal artwork. [Schedule](src/data/seasons.js) and [Colombo clock](src/utils/seasons.js) determine Rain, Christmas, Valentine’s, New Year, Vesak, Poson and Halloween. Rain loads its canvas engine after image decode. Snow and other seasonal effects have their own layers. Preserve the session override in [SeasonExplorer](src/components/SeasonExplorer.jsx), effects pause, offscreen suspension and reduced-motion behavior. Review dates each year.
- [Atmosphere](src/components/Atmosphere.jsx) updates a composited reflection at most once per animation frame on pointer movement. [CSS](src/refinement.css) supplies inertia, a separate scroll timeline and subtle grain. Touch uses a scrolling background. The opaque gallery stage keeps the underlying layers out of the main photographic composition.
- The [contribution dialog](src/components/DevelopmentNotice.jsx) follows the welcome once per tab session. Recheck in a fresh session. Edit `developmentNotice` or `contributionForm` in [siteConfig](src/data/siteConfig.js). Complete WebP artwork lives under `public/images/contribute*`. The form opens in a new tab.
- Homepage order stays anniversary → Life at BFSU → Union news. All 12 frames remain intentionally empty and inert. Set each approved `photo` in [life.js](src/data/life.js) with WebP `src`, meaningful `alt`, optional responsive `avif` and `webp` source sets, focal point, caption, date, event slug and link. Keep the existing layout boxes. See [example](docs/V3.5.md) and [gallery notes](docs/V3.6.md). Desktop uses native sticky scroll timelines, touch and reduced motion use native horizontal pan.
- Society logos and names link internally. Official channels stay separate and collapse on small screens. The department marks on department pages lead to the corresponding UoM pages. [Shared portrait styles](src/components/directory.css) serve both About and all society pages. Desktop uses two balanced rows, small screens wrap to four, three or two columns. Keep public text-only lists where photographs lack consent.
- Careers covers BA, FSM and BPM pathways, skills, qualifications and study. Keep past fairs and workshops as historical coverage. Never reintroduce live advertisements, job feeds, application or expiry logic.

## Evidence and permissions

See the [society register](docs/V3.6_SOCIETIES.md) for each named officer, source and unresolved spelling. [Leadership records](src/data/leadership.js) and [Union data](src/data/committeeData.js) are the editable sources. BRU is academic. Wider university clubs have separate remits.

| Organisation | Latest evidence | Named / visible in private review | Cleared portraits |
| --- | --- | ---: | ---: |
| BFSU | Announced 6 October 2026 | 11 / 11 | 11 |
| SOBA | 2026 | 12 / 12 | 0 |
| FSS | 2026 | 14 / 14 | 0 |
| BPMSS | 2026/27 | 8 / 8 | 0 |

All 45 named appointments have images. Counts can include the same person in different organisations. Obtain approval for 34 crops, five committee posters and one archived group photograph. Ask for higher-resolution FSS portraits. Confirm five provisional English spellings, BFSU term boundaries, Thanurdha’s full name, printed initials, advisor details and the contact mailbox. Verify permanent announcement links and any new handovers before updating terms. The Union has verified Facebook and LinkedIn links only. Original supplied assets include the SOBA poster, the contribution PNG and BPMSS source.zip. The web logo is `public/images/logos/bpmss.webp`. See `originals` in the backup. Earlier photo research also remains under `D:\Downloads\BFSU_V2.3_Photos`.

Keep [SOBHA full event](https://www.youtube.com/watch?v=NnEjv0584XM) and [drama](https://www.youtube.com/watch?v=xS_JkaRCdCg) as separate links. No additional verified playlist was found. FSS has capital-market recordings. Keep the [Abhimanthra aftermovie](https://drive.google.com/file/d/1KxsYzYqMDcMbpw8Tqw0nTifkP2F2PUtc/view?usp=sharing) external on the event and BPMSS pages only. The owner explicitly excluded downloading, processing or embedding the video.

## Verification and next review

```powershell
$env:BFSU_URL = 'http://127.0.0.1:5436'
$env:BFSU_DEV = 'http://127.0.0.1:5437'
$env:BFSU_REVIEW = 'http://127.0.0.1:5438'
$env:AXE_PATH = 'D:\Downloads\BFSU_V2.3_Photos\qa\node_modules\axe-core\axe.min.js'
$env:BFSU_SKIP_SHOTS = '1'
Get-ChildItem qa -Filter '*.py' | ForEach-Object { python $_.FullName; if ($LASTEXITCODE) { throw $_.Name } }
```

Python Playwright with Chromium and a local axe-core script are required. Keep private screenshots outside Git. Run timing tests alone. The local check passed content validation, 42 unit tests and both builds. All 13 browser scripts completed. The full public scan covered 51 routes across six layouts and themes, with a further 72 checks after refinements. No reported axe violations or overflow. The private visual route index covers 75 including the intentional 404. A separate scan excluded all 24 old application URLs and 40 private image files from both builds.

The bottom edge of the tallest team was 748 / 768, 821 / 864 and 900 / 1080 pixels at 1366, 1536 and 1920 widths respectively. The final entry JS and CSS totalled 149,220 bytes gzip level 9 versus 149,198 for V3.5. This excludes fonts, imagery and route chunks.

[Earlier paired trials](docs/V3.6.md) measured 17 → 31 desktop and 58 → 55 mobile callbacks/s from V3.5 to the earlier V3.6. Final headless Chromium trials used the same 4.5-second journey with 12 private image fixtures. All decoded, keyboard navigation worked and measured layout shift and horizontal page overflow were zero. Each row below shows three independent runs. These are callback samples, with possible compositor and OS scheduling effects. They do not establish physical display performance.

| Viewport | Empty callbacks/s | Populated callbacks/s | Populated median rate | Median of populated p95 intervals |
| --- | --- | --- | ---: | ---: |
| 1366 × 850 | 17, 30, 42 | 17, 60, 36 | 36 | 49.9 ms |
| 390 × 844 emulated touch | 60, 58, 60 | 60, 60, 60 | 60 | 16.8 ms |

Desktop remains variable. A separate same-session probe reached 60 with each of the final, plain, stationary and hidden backgrounds. No single lighting bottleneck was demonstrated. See `evidence\stress*.log`, `probe.log` and `frame_times.log`. Seasonal timings overlapped other browser tests. Recheck on real devices before attributing gains to individual changes.

Prioritise a real Galaxy M14 or similar Android phone, an ordinary laptop, Safari, keyboard and screen reader checks. Inspect high zoom, Sinhala wrapping, native horizontal swipe, form permissions, external social links and approved image crops. The invitation form link was tested without submitting anything. Automated accessibility checks do not cover every interaction.

The existing GitHub main integration triggers Cloudflare Workers. A maintainer must review publication rights, the diff against production, canonical metadata and a clean public build before any future approved release. Consult [workflow](CONTENT_UPDATE_GUIDE.md) and [recovery notes](docs/V3.2_RELEASE.md). After an authorised release verify served asset hashes, routes, social previews and the current season. Leave domain, email and hosting configuration alone.
