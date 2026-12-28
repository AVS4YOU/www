# Forms server

An ASP.NET Web API (.NET Framework 4.8) that serves the forms of www.avs4you.com: support, education,
partners and coupon. It checks the reCAPTCHA answer, fills an e-mail template and sends the letter by
SMTP. It has no pages, no database and no users. The site calls it at the address in
`Client/static/static-data.js`. It is not part of the site build.

## Endpoints

Every endpoint allows any origin (CORS `*`). Texts come back as JSON strings, in quotes. A site build
that is already published must keep working, so do not change routes, fields or answers.

| Request | Answer |
|---|---|
| `POST /api/email`, JSON body | 200 with the `UserEmail` of the request when the letter is sent, otherwise 200 with `"Error recaptcha"`, `"Error MailType is undefined"` or `"Error email sending"` |
| `POST /api/file`, `multipart/form-data`, 1 to 10 files | 200 with `"file uploaded"`, `"The uploaded file could not be found"`, `"More than 10 files"` or `"file uploaded error"` |
| `GET /api/health` | 200, or 503 when there are no e-mail templates |

Fields of `api/email`:

| Field | Meaning |
|---|---|
| `MailType` | `getCoupon` (the letter goes to `UserEmail`), `reseller` and `education` (to `SalesEmail`), `support` (to `SupportEmail`) |
| `MailPatternName` | Template file in `App_Data/Emails`, for example `ru-support.html` |
| `RecaptchaValue` | The answer of the reCAPTCHA widget |
| `UserEmail`, `UserName`, `NumOfSubs`, `Comment`, `Occupation`, `Institution` | What the visitor filled in |
| `FileNames` | Names of files sent to `api/file` before, attached to `support` and `education` letters |

`MailPatternName` and `FileNames` are plain file names: a name with a path is refused with the answer of a
missing file and one line in the error log.

`api/health` needs no authentication and answers:

```json
{"status":"ok","built":"2026-12-23T15:58:12Z","emailTemplates":true}
```

`built` is the time of `bin/avs4youAPI.dll`. The method does not check SMTP or reCAPTCHA, writes nothing
and returns no settings.

## Build

Needs Visual Studio 2022 or its Build Tools with web development and the .NET Framework 4.8 targeting
pack. In "Developer PowerShell for VS", in this folder:

```powershell
msbuild avs4youAPI.sln -restore
```

It restores the NuGet packages (listed in `avs4youAPI.csproj`, not kept in git) and builds into `bin/`.
A copy with only the files IIS needs, without the sources, goes to `Release/`:

```powershell
msbuild avs4youAPI.csproj -restore -p:Configuration=Release -p:DeployOnBuild=true -p:PublishProfile=Release
```

`bin/`, `obj/` and `Release/` are not committed. `Release/` holds no `AppSettings.config`: every server
keeps its own. How to put the copy on a server: `DEPLOY.md`.

## Run locally

After the build, in this folder:

```powershell
& "C:\Program Files\IIS Express\iisexpress.exe" /path:"$PWD" /port:8600
```

```powershell
curl.exe http://localhost:8600/api/health
```

With the placeholders of `AppSettings.config` the captcha accepts any answer (it is Google's public test
key) and no letter can be sent: `api/email` answers `"Error email sending"`. If you put real values there to
try them, do not commit them.

Debugging is off in `Web.config`. To debug, accept the offer of Visual Studio to turn it on, or set
`debug="true"` in `<compilation>` for the session, and do not commit it.

## Settings

The settings are `appSettings` in two files:

- `AppSettings.config`: what is set by hand on the server. The repository holds placeholders, and they stay
  placeholders; the real values are only on the server, and no deployment overwrites that file.
- `Web.config`: what changes together with the code. It goes to the server as it is.

A key in `AppSettings.config` wins over the same key in `Web.config`, so a value one server needs
differently goes into `AppSettings.config`. The service reads a changed file only after its application
pool is recycled.

| Name | What it is for | Where | Value in the repository, or default |
|---|---|---|---|
| `SmtpServer`, `SmtpPort` | The mail server (STARTTLS) | `AppSettings.config` | placeholder |
| `SmtpLogin`, `SmtpPassword` | The account on the mail server | `AppSettings.config` | placeholder |
| `SmtpSender` | The "From" address of the letters | `AppSettings.config` | placeholder |
| `recaptcha.private-key` | The private key that matches the public key in `Client/static/static-data.js` | `AppSettings.config` | Google's public test key, which accepts any answer |
| `SalesEmail` | Who receives the `reseller` and `education` letters | `Web.config` | `sales@avs4you.com` |
| `SupportEmail` | Who receives the `support` letters | `Web.config` | `support@avs4you.com` |
| `EmailPatternsBaseDir` | The folder with the e-mail templates | `Web.config` | `~/App_Data/Emails` |
| `recaptcha.verify-url` | The address that checks the captcha | in neither file | Google's `siteverify` address |
| `maxFileSize` | The largest uploaded file in bytes. All the files of one upload together are limited by `maxRequestLength` of `httpRuntime` in `Web.config`: 16 MB | in neither file | 10485760 |
| `UploadMaxAgeHours` | Uploaded files older than this many hours are deleted | in neither file | 24; at least 1 |

Without `AppSettings.config` the service starts and `api/health` answers `ok`, but `api/email` answers
`"Error recaptcha"` to every submission: there is no private key.

## What it writes

Both folders are created when needed, so the account of the application pool must be able to write to
`App_Data`.

- `App_Data/File/temp`: uploaded files. A letter deletes its own files; the rest are deleted by age.
- `App_Data/Logs/errors-<date>.log`: errors, UTC, kept for 30 days, up to 5 MB a day. No settings, letters
  or file contents, and no e-mail addresses.
