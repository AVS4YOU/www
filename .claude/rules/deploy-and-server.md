---
paths:
  - ".jenkins/**"
  - "Server/**"
  - "Client/static/static-data.js"
---

# Deploy pipeline and the forms server

Neither is changed without an explicit request. Both act on live systems the moment they run.

## `.jenkins/`: deploys the site on every push

- `Jenkinsfile` runs on every push (`githubPush()`) and deploys only the branches `test.new`
  (new.avs4you.com), `test.teststatic` (teststatic.avs4you.com) and `production.avs4you`
  (www.avs4you.com). Each case holds the bucket name, CloudFront id and Telegram chat of its site.
- `deploy.sh` builds `Client/` first (`npm ci`, `npm run build`), then creates a new S3 bucket
  named after the site and the time, copies the policy and ACL of the current one, uploads
  `Client/out/`, copies `sitemap.xml` from the old bucket when the build has none, checks that the new bucket
  answers 200, points the CloudFront origin at it, waits until the distribution is deployed,
  invalidates `/*`, waits for the invalidation, deletes the old bucket and posts to Telegram. Keep
  that order: an invalidation sent before the origin has changed leaves files of the old build in
  the cache.
- **A failed build or upload stops the deploy** (`fail` in the script): the build is red in
  Jenkins, Telegram gets the reason, the new bucket (if one was made) is deleted, and the site
  stays on the old bucket. The steps after the upload check (CloudFront, deleting the old bucket)
  do not stop on an error, as before.
- AWS keys and the Telegram token come from Jenkins credentials (`aws-s3`,
  `token_bot_jenkins_notifier`), never from the repository; keep it that way.
- The build needs the Node of `Client/.nvmrc` (24). The agent's default was 16.20.2 on 23.12.2026;
  `deploy.sh` takes Node 24 from nvm when the Jenkins user has it, and stops before the build when
  it finds no Node 24. What the agent needs: `Client/README.md`, "Deploy".
- A branch with the Next build goes to a deploy branch only on the owner's word, `test.teststatic` first.
- Why hands off: a mistake here takes down or overwrites the live site, deletes a bucket, or
  leaks credentials into the build log. Changes are reviewed by the people who run Jenkins.

## `Server/`: ASP.NET Web API for the site forms

- A .NET Framework 4.8 Web API (`avs4youAPI.sln`) used by the forms of the site: support,
  education, partners, coupon (`Controllers/EmailController.cs`, `FileController.cs`,
  `RecaptchaController.cs`). The site calls it at `AjaxUrls.domain` in
  `Client/static/static-data.js`.
- It is **built and deployed by hand**, outside Jenkins and outside this repository's branches:
  a change committed here does not reach the running server by itself. Say so whenever you change
  something in `Server/`.
- **`Server/AppSettings.config` holds placeholders, and they must stay placeholders**:
  `SmtpServer`, `SmtpPort`, `SmtpLogin`, `SmtpPassword`, `SmtpSender`, and `recaptcha.private-key`
  (Google's public test key). `Web.config` reads the file through `appSettings file="..."`. The
  real values live only in the copy on the server. Never put a real value into the file, and
  never "fix" a placeholder by guessing one.
- A setting that changes with the code goes to `Web.config`, one set by hand on the server to
  `AppSettings.config`. The latter stays a `None` item of the project, so that it is never
  published over the server's copy; `Web.config` goes to the server as it is.
- `Server/README.md` describes the endpoints, the build, the local run and the settings;
  `Server/DEPLOY.md` how the service is put on a server, with blanks for what the repository does
  not know. Update them in the same commit as the change they describe. NuGet
  packages are restored by `msbuild avs4youAPI.sln -restore`; `Server/packages/`, `bin/`, `obj/`,
  `Release/`, `App_Data/File/`, `App_Data/Logs/`, `*.suo` and `*.user` are ignored: never commit
  them.
- Published site builds call `api/email` and `api/file`: do not change their routes, fields,
  answers or CORS headers. `GET /api/health` shows that the service is up.
- `Web.config` and `bin/` go to the server together: the libraries do not start with an older
  `Web.config`.
- The service has no database and reads no connection string, so `Web.config` has no
  `connectionStrings` section; do not add one.

## `Client/static/static-data.js`

Holds the API address of the forms and the **public** reCAPTCHA site key; both are visible to
every visitor anyway. The matching private key belongs only on the server. Changing either breaks
every form of the site: only on request, and say which forms to test.
