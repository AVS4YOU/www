# Deploying the forms server

The forms server is built and put on its machine **by hand**. Nothing committed to this repository reaches the
running server by itself. What the service does, its endpoints and every setting with its meaning, default and
file: `README.md`.

The service has no database. It reads no connection string and needs no `connectionStrings` section in
`Web.config`.

## To fill in

The repository does not know these facts. Whoever has access to the server writes them down here (no passwords
or keys in this file).

| Fact | Value |
|---|---|
| Public address | `https://avs4youapi.teamlab.info` (from `Client/static/static-data.js`) |
| Server (machine) and how to connect to it | **FILL IN** |
| Folder of the site on the server (`$site` below) | **FILL IN** |
| IIS site name | **FILL IN** |
| Application pool name | **FILL IN** |
| Account the application pool runs under | **FILL IN** |
| Who has access to the server, and who deploys | **FILL IN** |
| Where a backup of the real values is kept | **FILL IN** |
| Where backups of the site folder go (`$backup` below) | **FILL IN** |
| Branch of this repository the server is built from | **FILL IN** |
| What monitoring watches, and who it alerts | **FILL IN** |

## Needed

- To build: Visual Studio 2022 or its Build Tools with web development and the .NET Framework 4.8 targeting
  pack, and access to nuget.org.
- On the server: IIS with ASP.NET 4.8 (.NET Framework 4.8), the application pool in the integrated pipeline
  mode.

## What goes to the server

| From `Server/Release/` to the site folder | On the server only: never copy over it, never delete |
|---|---|
| `Web.config`, `Global.asax` | `AppSettings.config`: the real values |
| `bin/` (replaced as a whole) | `App_Data/File/`: files uploaded by visitors |
| `App_Data/Emails/`: the e-mail templates | `App_Data/Logs/`: the error log |

Sources, `obj/` and `packages/` do not go to the server. `Release/` holds none of the three items of the right
column, so copying it keeps them. Two things would destroy them:

- `robocopy /MIR` (or "delete everything, then copy") on the whole site folder. Use `/MIR` on `bin` only.
- Publishing straight into the site folder: publishing first deletes the files it finds there.

## Build

In "Developer PowerShell for VS", in the `Server` folder of a fresh copy of the repository, on the branch to
deploy:

```powershell
msbuild avs4youAPI.csproj -restore -p:Configuration=Release -p:DeployOnBuild=true -p:PublishProfile=Release
```

The result is `Server\Release\`. Then copy to a new, empty folder on the server, here `C:\Temp\forms`:

- the folder `Server\Release` (so that `C:\Temp\forms\Release\Web.config` exists);
- the file `Server\AppSettings.config` of the repository (`C:\Temp\forms\AppSettings.config`), the one
  with the placeholders.

All commands below run on the server, in PowerShell started as administrator, in one window. Set the folders
first, with the real ones from "To fill in", without a `\` at the end:

```powershell
$site = 'C:\FILL-IN\site-folder'
$new = 'C:\Temp\forms\Release'
$backup = "C:\FILL-IN\backups\forms-$(Get-Date -Format yyyy-MM-dd-HHmm)"
```

## First deployment with a settings file (once)

For a server that has everything in one `Web.config`. Steps 1 to 4 change nothing that the running service
reads.

1. Back up the site folder. The copy holds the real passwords: keep it where only the people with access can
   read it, outside the site folder. Note its name, you need it to roll back.

   ```powershell
   robocopy $site $backup /E /XD "$site\App_Data\File" "$site\App_Data\Logs"
   $backup
   ```

   `robocopy` succeeded when its table at the end shows no failed files.

2. See what differs between the server's `Web.config` and the new one. The output shows real passwords: do not
   paste it into a chat or a ticket.

   ```powershell
   Compare-Object (Get-Content "$site\Web.config") (Get-Content "$new\Web.config") | Format-Table -Wrap
   ```

   Lines marked `<=` are only in the server's file:

   - `SmtpServer`, `SmtpPort`, `SmtpLogin`, `SmtpPassword`, `SmtpSender`, `recaptcha.private-key`: step 4.
   - `SalesEmail`, `SupportEmail` or `EmailPatternsBaseDir` with a value other than in the new file: add the
     line to `AppSettings.config` in step 4.
   - `webpages:...`, `ClientValidationEnabled`, `UnobtrusiveJavaScriptEnabled`, `Attachments`,
     `system.codedom`, `bindingRedirect` lines, `debug="true"`: old, not needed.
   - **Anything else that was added by hand** (a redirect, an IP rule, an upload limit): the new `Web.config`
     would lose it. Stop and ask the developers to add it to `Server/Web.config` in the repository.

3. See whether an e-mail template was edited on the server: the deployment overwrites the templates. This
   prints the names of those that differ; for each, ask the developers to take the server's text into the
   repository first.

   ```powershell
   Get-ChildItem "$site\App_Data\Emails" -File | Where-Object { -not (Test-Path "$new\App_Data\Emails\$($_.Name)") -or (Compare-Object (Get-Content $_.FullName) (Get-Content "$new\App_Data\Emails\$($_.Name)")) } | Select-Object -ExpandProperty Name
   ```

4. Create the server's settings file and put the real values into it. In the server's `Web.config`, take each
   `<add .../>` line of the six names above and paste it, whole, over the line with the same name.

   ```powershell
   Copy-Item C:\Temp\forms\AppSettings.config $site
   notepad "$site\AppSettings.config"
   ```

   Check the file. The first command must print nothing: an error names the line that is not valid XML. The
   second must print nothing too: a line it prints still has its placeholder.

   ```powershell
   $null = Select-Xml -Path "$site\AppSettings.config" -XPath '//add'
   Compare-Object (Get-Content C:\Temp\forms\AppSettings.config) (Get-Content "$site\AppSettings.config") -IncludeEqual -ExcludeDifferent | Where-Object InputObject -match '<add '
   ```

   Store a copy of the values where "To fill in" says.

5. Look into `App_Data\File\temp` in the site folder. The new version deletes files older than 24 hours there
   as soon as it starts: copy away any that are still needed.

6. Stop the application pool (IIS Manager, "Application Pools", select the pool, "Stop"). The forms of the
   site do not work until step 9.

7. Copy the new version:

   ```powershell
   robocopy "$new\bin" "$site\bin" /MIR
   robocopy $new $site /E /XD "$new\bin"
   ```

8. Delete what the old version had and the new one does not use (it is in the backup):

   ```powershell
   'Areas', 'Views', 'Content', 'Scripts', 'fonts', 'packages', 'favicon.ico', 'packages.config' | ForEach-Object { if (Test-Path "$site\$_") { Remove-Item "$site\$_" -Recurse -Force } }
   ```

9. Let the account of the application pool write to `App_Data`, then start the pool in IIS Manager.

   ```powershell
   $account = 'IIS AppPool\FILL-IN-pool-name'
   icacls "$site\App_Data" /grant "${account}:(OI)(CI)M"
   ```

   If the pool runs under another account than its own identity, put that account into `$account`.

10. Do all of "Check after an update". If monitoring asks for `/` or `/Help`, point it to `/api/health`: the
    new version has no pages.

11. Delete the temporary folder: `Remove-Item C:\Temp\forms -Recurse -Force`.

## Routine update

1. Build and copy to the server as in "Build", and set `$site`, `$new`, `$backup`.
2. See whether the repository has a setting that the server's file lacks:

   ```powershell
   Compare-Object (Select-Xml -Path C:\Temp\forms\AppSettings.config -XPath '//add').Node.key (Select-Xml -Path "$site\AppSettings.config" -XPath '//add').Node.key
   ```

   A name marked `<=` is new: add its line to `$site\AppSettings.config` with the real value. A name marked
   `=>` was added on this server: leave it. No output: nothing to do.
3. Back up the site folder:

   ```powershell
   robocopy $site $backup /E /XD "$site\App_Data\File" "$site\App_Data\Logs"
   $backup
   ```

4. Stop the application pool in IIS Manager.
5. Copy the new version:

   ```powershell
   robocopy "$new\bin" "$site\bin" /MIR
   robocopy $new $site /E /XD "$new\bin"
   ```

6. Start the application pool.
7. Do all of "Check after an update".
8. Delete the temporary folder: `Remove-Item C:\Temp\forms -Recurse -Force`.

## Check after an update

1. The service is up, and it is the new one:

   ```powershell
   $api = 'https://avs4youapi.teamlab.info'
   curl.exe "$api/api/health"
   ```

   Expected: `"status":"ok"`, `"emailTemplates":true`, and in `"built"` the time of your build, in UTC.

2. The captcha is checked with a real key (no letter is sent, whatever the answer):

   ```powershell
   Invoke-RestMethod -Method Post -Uri "$api/api/email" -ContentType 'application/json' -Body '{"MailType":"check","RecaptchaValue":"check"}'
   ```

   Expected: `Error recaptcha`. `Error MailType is undefined` means the server still has the public test key,
   so anyone can send the forms: correct `recaptcha.private-key` and recycle the pool.

3. Send each form once from the test site, which calls the same server. The letters are real: write "test" in
   them and tell the people who receive them.

   | Form | Where | The letter goes to |
   |---|---|---|
   | Support, with a file of about 5 MB attached | `https://teststatic.avs4you.com/support.aspx` | `SupportEmail` |
   | Education | `https://teststatic.avs4you.com/education.aspx` | `SalesEmail` |
   | Partners (reseller) | `https://teststatic.avs4you.com/partners.aspx` | `SalesEmail` |
   | Coupon: shown on phones and tablets only, behind the "get $5 coupon code" button. Once sent, the browser does not show it again: use a private window | `https://teststatic.avs4you.com/`, on a phone or in the browser's device emulation | the address you type |

   Each form must show that it was sent, and each letter must arrive; the support letter with its file.

4. The error log (UTC). The line `reCAPTCHA: not accepted` of step 2 is expected; other new lines are not.

   ```powershell
   Get-ChildItem "$site\App_Data\Logs" -ErrorAction SilentlyContinue | Sort-Object LastWriteTime | Select-Object -Last 1 | Get-Content -Tail 20
   ```

## When something is wrong

| What you see | Likely cause |
|---|---|
| Every request answers 500, `api/health` too, right after `AppSettings.config` was edited | The file is not valid XML (`&` must be written `&amp;`). The ASP.NET error page on the server names `web.config`, but its line number is the line in `AppSettings.config` |
| Every request answers 500 after a copy | `Web.config` and `bin/` are not of the same build |
| `Error recaptcha` for real visitors | `recaptcha.private-key` is missing or wrong, or `AppSettings.config` is not in the site folder. The log has a `reCAPTCHA` line |
| `Error email sending` | The log has an `SMTP` line or a line of the letter, with the reason |
| `api/health` answers 503 | No templates in `App_Data\Emails` |
| Uploads fail | The account of the pool cannot write to `App_Data`, or the files of one request are over 16 MB together (`maxRequestLength` in `Web.config`); a server whose IIS has a lower `maxAllowedContentLength` refuses them earlier, with the status 413 |

## Roll back

`$backup` is the folder you noted before the update.

1. Stop the application pool.
2. Put the old version back:

   ```powershell
   robocopy "$backup\bin" "$site\bin" /MIR
   robocopy $backup $site /E /XD "$backup\bin"
   ```

3. Start the application pool and repeat "Check after an update". `built` in `api/health` shows the old build
   (a version older than this document may have no `api/health`: check the forms).

An `AppSettings.config` left by the rolled-back version does no harm: an old `Web.config` with the values in
it does not read the file. Rolling back also takes away the fixes of the newer version, security fixes
included, so deploy a corrected version soon.
