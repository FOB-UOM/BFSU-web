# Testing Checklist

## Automated (all run in this delivery: results in section 3 of the handoff summary)
- [ ] `npm ci && npm run check` (validate, 11 unit tests, build)
- [ ] `npm audit` reports 0 vulnerabilities
- [ ] Optional browser suite: `pip install playwright && playwright install chromium && npm i --no-save axe-core`, then `npm run build && npx vite preview --port 4174` and in another shell `python qa/smoke_and_a11y.py` (19 routes x light/dark x desktop/mobile; console errors, sideways scroll, WCAG 2 A/AA via axe) and `python qa/functional.py` (expiry with a mocked clock, filters, copy-email, YouTube facade, keyboard, theme, third-party requests)

## Manual: every page, Light + Dark + System, desktop and a real phone
- [ ] `/`, `/academics`, `/academics/ds|im|mot`, `/societies`, `/news`, `/events`, `/careers`, `/resources`, `/10-years`, `/about`, `/contact`, a bad URL (404)
- [ ] Old links still open: `/news/colours-award-winners-2025`, `/news/urgent-safety-alert`, `/news/student-feedback-form`, all six original `/events/...`
- [ ] No horizontal scroll at 360 px; menu opens, closes with Esc, "More" works by keyboard
- [ ] Hero text and navbar readable over the photo in Light mode

## Careers
- [ ] Each Apply link opens the employer page in a new tab
- [ ] Temporarily set a `closingDate` to yesterday: listing disappears after reload
- [ ] Track and type filters change the count; Clear filters works; URL keeps the filter
- [ ] With every dated listing expired, the empty state and permanent portals remain

## News / events / resources
- [ ] Department, society, category and year filters combine correctly and announce the result count
- [ ] Event pages show event date and "Published" separately; Sinhala and Tamil text is intact
- [ ] YouTube videos load only after pressing Play

## Contact
- [ ] Copy email puts `bfsu.uom@gmail.com` on the clipboard and shows "Copied"; mailto opens a mail app
- [ ] No form, no network call to any email service (DevTools -> Network)

## Accessibility
- [ ] Tab through each page: skip link, visible focus, logical order
- [ ] Screen reader: filter result counts announced, external links say "opens in a new tab"
- [ ] "Reduce motion" on: nothing animates
- [ ] Contrast: all text legible in both themes

## Content sign-off (owner)
- [ ] Email address, committee poster, photo permissions, anniversary wording (see MISSING_CONTENT_AND_PERMISSIONS.md)
- [ ] Lighthouse mobile: performance, accessibility, best practices, SEO
