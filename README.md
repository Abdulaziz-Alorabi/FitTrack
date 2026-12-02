# FitTrack — Fitness & Workout Management System
CPIT-405 Web Applications | Final course revision

FitTrack helps adult gym users plan weekly exercises, record training performance and body weight, and estimate daily energy needs. It uses React function components, React Router, basic CSS, Fetch/JSON, PHP and MySQL/MariaDB. The extra features are dark mode and a global application-open counter.

## Requirements and local setup
- Node.js 22.12+ (or a compatible Node version), XAMPP with PHP 8 and MySQL/MariaDB, and WebStorm or VS Code.
- Extract this ZIP. Open the inner folder containing `package.json`, `src`, `api` and `database`. Stop old project terminals with Ctrl+C.
- Start MySQL in XAMPP; start Apache to use http://localhost/phpmyadmin/. Import `database/fittrack.sql` once if the database does not exist. The five existing tables from the earlier FitTrack version can be reused without deleting data.
- The default connection is local XAMPP root, empty password, port 3306. If different, copy `api/config.example.php` to `api/config.local.php` and set the five connection values. Never commit your real credentials.

Terminal 1 (PowerShell, from the inner project folder):

```powershell
E:\xampp\php\php.exe -S 127.0.0.1:8081 -t .
```
Use the actual XAMPP path on your computer (e.g. C: instead of E:). Keep this terminal open.

Terminal 2 (same project folder):

```powershell
npm install
npm run dev
```
Open the Local URL printed by Vite (usually http://localhost:5173/). Do not use Go Live. Check both http://127.0.0.1:8081/api/auth.php and http://localhost:5173/api/auth.php: a working signed-out API returns `{"user":null}`. If either returns HTML, check the PHP document root, API path and Vite proxy; if MySQL fails, check credentials and port.

## Build and publish
```powershell
npm run build
```
Follow [deployment instructions](docs/DEPLOYMENT.md) for copying PHP into the build and publishing on an HTTPS host with PHP/MySQL. GitHub Pages alone cannot execute PHP. No public hosting account or live URL has been configured. Do not claim deployment until tested.

## Source guide
| File | Responsibility |
|---|---|
| index.html, src/main.jsx | HTML root, React createRoot, HashRouter |
| src/App.jsx | Session, login/logout, NavLink and Route, theme, visit count |
| src/Auth.jsx | Login/register forms, onLogin prop |
| src/Dashboard.jsx | Stats, user prop, data fetching |
| src/Workouts.jsx | Weekly plan CRUD |
| src/Library.jsx | Search/filter and Escape keyboard shortcut |
| src/Progress.jsx | Training log CRUD and CSS bars |
| src/Weight.jsx | Body weight CRUD and CSS bars |
| src/Calculator.jsx | Educational calorie estimate |
| src/api.js | Fetch, relative API URL, HTTP and JSON error handling |
| src/data.js | Days, exercise array, today() |
| src/styles.css | CSS design, Flexbox, focus, responsiveness |
| api/db.php | PDO, session, JSON validation and error handling |
| api/auth.php, workouts.php, logs.php, weights.php, visits.php | Explicit SQL and endpoints |
| api/config.example.php | Example DB settings, not real credentials |
| database/fittrack.sql, tables-only.sql | Local schema and shared-host schema |
| package.json, vite.config.js | Dependencies, commands, local PHP proxy |

## Interface previews
These nine images were captured from the prior simplified UI with simulated API data. The final revision preserves the layouts while adding route links, keyboard focus and an Escape search hint. Replace these previews with actual final-version captures after live testing; they do not prove MySQL or hosting works.

### Login / registration
![Login form](docs/screenshots/login.png)
![Registration form](docs/screenshots/registration.png)
### Dashboard
![Dashboard with sample records](docs/screenshots/dashboard.png)
### Workout planner
![Workout planner](docs/screenshots/workouts.png)
### Exercise library
![Exercise search and muscle filter](docs/screenshots/library.png)
### Training progress
![Training log and weight history](docs/screenshots/progress.png)
### Body weight
![Body weight history](docs/screenshots/weight.png)
### Calorie calculator
![Calorie estimate](docs/screenshots/calculator.png)
### Dark mode
![Dark mode preview](docs/screenshots/dark-mode.png)

## Testing and demonstration
Use [test checklist](docs/TEST_CHECKLIST.md) and the separate Arabic/English Word code guides. PHP syntax and JSX/JS transpilation passed in the preparation environment; mocked response checks are included in `tests/api.test.mjs`. The actual dependency installation, Vite build, MySQL integration, browser routing/accessibility and public deployment must still be verified. Follow the instructor's AI-use policy and demonstrate your own understanding and modifications.
