# Testing Checklist

## Automated
- [ ] `npm install` finishes; `npm audit` shows 0 vulnerabilities
- [ ] `npm run check` passes (validate, 4 unit tests, build)

## Themes (repeat on desktop and a phone)
- [ ] First visit follows the OS setting; toggling System/Light/Dark works and survives reload
- [ ] No flash of the wrong theme on hard reload
- [ ] Every page readable in both themes: Home, About, News, a news article, Events, an event, Contact, 404
- [ ] Hero text and navbar readable over the photo in Light mode

## Anniversary
- [ ] Pill in hero, band on Home, line in footer; no date anywhere
- [ ] `anniversary.enabled=false` hides all three

## Contact (on a Vercel preview with env vars set)
- [ ] Empty submit shows field errors; invalid email rejected
- [ ] Valid message arrives at bfsu.uom@gmail.com with the sender as Reply-To
- [ ] Success message shown; form resets
- [ ] Filling the hidden field or submitting instantly sends nothing
- [ ] 6+ rapid submissions get the rate-limit message
- [ ] Browser DevTools → Network/Sources contain no API keys
- [ ] Without env vars the form shows the friendly "unavailable" message

## Navigation, links, content
- [ ] All nav, footer, portal tiles and social links open correctly
- [ ] Deep links reload correctly (e.g. `/news/colours-award-winners-2025`); unknown URL shows the 404 page
- [ ] Sinhala and Tamil text is not clipped and matches the original
- [ ] Committee names confirmed by the union

## Accessibility and motion
- [ ] Tab through each page: skip link, visible focus ring, menu closes with Esc
- [ ] Screen-reader pass on the contact form (labels, errors announced)
- [ ] With "reduce motion" on, nothing animates
- [ ] Mobile 360 px wide: no horizontal scroll

## Performance and security
- [ ] Lighthouse mobile: performance, accessibility and best practices all green
- [ ] Response headers include CSP, X-Frame-Options, nosniff; Turnstile widget loads (CSP allows it)
