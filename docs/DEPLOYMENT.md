# Deployment (rubric criterion 11)

The React frontend and PHP API must run on the same origin for the relative API paths and PHP sessions. Use a host that supports PHP 8, PDO MySQL, MySQL/MariaDB, HTTPS and HTTP GET/POST/PUT/DELETE. GitHub Pages can store or show static code, but cannot run PHP. No host has been selected or deployment completed.

## Build locally
From the project folder, run in PowerShell:

```powershell
npm install
npm run build
New-Item -ItemType Directory -Force dist\api
Get-ChildItem api\*.php | Where-Object { $_.Name -ne 'config.local.php' } | Copy-Item -Destination dist\api
```

For a local production-style test only, stop the development PHP server, then run `E:\xampp\php\php.exe -S 127.0.0.1:8081 -t dist` and open http://127.0.0.1:8081/. If a private DB override is needed, create it inside dist/api temporarily for the local test, then remove it before upload. Keep MySQL running. Do not use `npm run preview` alone to run PHP.

## Host the app
1. In your hosting control panel, create a MySQL database and a user with access to that database. Use a unique strong password. Open the selected database in the host's phpMyAdmin and import `database/tables-only.sql`. It creates the same five tables but does not attempt to create or select a database by name (shared hosts often assign database names).
2. Upload only the CONTENTS of `dist` to the site's document root (often public_html) or a dedicated subfolder. Check index.html, assets/ and api/ are at the same level. Do not upload the full repository, database SQL files, node_modules or private local configuration.
3. On the server, copy `api/config.example.php` to `api/config.local.php`. Set `$dbHost`, `$dbPort`, `$dbName`, `$dbUser` and `$dbPassword` using the host's real settings. Do not publish these credentials or put them in React code. Ensure the web server executes PHP rather than returning its source; use HTTPS. Restrict access to server logs and credentials; this is a course project, not an audited production application. Use only fictional test data.
4. Open your HTTPS site URL, and then the matching `api/auth.php` URL. It should return JSON. Test registration, login, data persistence, user isolation, all services, keyboard navigation and browser Back/Forward. HashRouter uses paths such as `#/workouts`, so no server URL rewrite is necessary.
5. Open the public URL on a different computer or phone, confirm the site works there and record the URL in README and the report. Replace earlier interface previews with actual screenshots. Do not claim the deployment criterion until this succeeds.

## If something fails
Check the hosting error logs, PHP PDO MySQL extension, database names/credentials, HTTPS, relative `api` paths, and whether the host permits PUT and DELETE. Check Network in browser developer tools. Use the existing JSON error messages. Avoid publishing real health/identity data on a student host.
