# Verification before submission
Mark each only after a real successful test. Use fictional accounts, data and measurements.

- [ ] Direct PHP and Vite /api/auth.php return JSON; signed-out user is null.
- [ ] Register, log out, log in, refresh: session and account correct.
- [ ] Workout: add, edit, cancel, delete, reload; invalid set/reps rejected.
- [ ] Training: add, edit, delete; filter by exercise; bars show correct weights.
- [ ] Body weight: add, edit, delete; dashboard shows latest measurement.
- [ ] Create account B; it cannot see account A's personal records. Attempting to modify an A record while signed in as B returns 404.
- [ ] Library: search, muscle filter, Escape clears search. Count matches results.
- [ ] Calculator: e.g. male, 25, 175 cm, 70 kg, activity 1.2, maintain: BMR 1674, maintenance/target 2009 after rounding.
- [ ] Navigation: each link updates URL; browser Back/Forward works; reload on #/workouts; unknown route redirects home.
- [ ] Theme persists on reload; global site-open count increments on successful startup, not on route changes.
- [ ] Tab shows focus, Enter submits, labels are associated with inputs, errors readable, narrow screen no overflow except scrollable tables.
- [ ] Stop PHP temporarily; error appears. Restart and Retry. Test DB error separately (do not delete tables).
- [ ] `node --test tests/api.test.mjs`; `npm run build` succeeds.
- [ ] Public HTTPS URL works on a separate device and data persists; record URL and replace screenshots in README and report.

## Rubric mapping (not a grade guarantee)
1 HTML — index.html and semantic JSX.
2 CSS — styles.css with Flexbox/media query.
3 JS interactivity/validation — all forms, filter, PHP validation.
4 User events — click/change/submit and Escape key.
5 Components — separate page components and reusable Stat.
6 Props — Dashboard user, Stat title/value, Auth onLogin.
7 State — useState/useEffect.
8 Routing — HashRouter, NavLink, Routes, Route, Navigate.
9 API — api.js Fetch, JSON/HTTP checking and page try/catch.
10 Features — all seven services, theme/counter; test actual DB.
11 Deployment — instructions prepared; public hosting pending.
12 Documentation — README instructions and interface previews; replace with final live screenshots after testing.
13 Accessibility — semantic elements, labels, keyboard focus, live status; verify manually. No image elements in app currently.
