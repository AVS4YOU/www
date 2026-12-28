using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using System.Web.Hosting;
using System.Web.Http.ExceptionHandling;

namespace avs4youAPI.Classes
{
    // Errors of the service, one file per day in App_Data/Logs, which IIS never serves.
    // Pass only the exception or a text of our own: no passwords, keys, letters or files of visitors.
    public static class ErrorLog
    {
        private const string LogFolder = "~/App_Data/Logs";
        private const string FileMask = "errors-*.log";
        private const int KeepDays = 30;
        private const long MaxFileBytes = 5 * 1024 * 1024;

        private static readonly object Sync = new object();
        private static readonly Regex EmailAddress = new Regex(@"[^\s<>""'(),;:]+@[^\s<>""'(),;:]+");

        public static void Write(string source, Exception exception)
        {
            var text = new StringBuilder();

            for (var ex = exception; ex != null; ex = ex.InnerException)
            {
                text.Append(text.Length == 0 ? "" : " ---> ").Append(ex.GetType().FullName).Append(": ").Append(OneLine(ex.Message));
            }

            if (exception.StackTrace != null)
            {
                text.AppendLine().Append(exception.StackTrace);
            }

            Append(source, text.ToString());
        }

        public static void Write(string source, string message)
        {
            Append(source, OneLine(message));
        }

        // A message can quote what a visitor sent: keep it on one line and without e-mail addresses
        private static string OneLine(string message)
        {
            return EmailAddress.Replace(message.Replace('\r', ' ').Replace('\n', ' '), "[address]");
        }

        private static void Append(string source, string text)
        {
            try
            {
                var now = DateTime.UtcNow;
                var folder = HostingEnvironment.MapPath(LogFolder);
                var file = new FileInfo(Path.Combine(folder, FileMask.Replace("*", now.ToString("yyyy-MM-dd"))));

                lock (Sync)
                {
                    if (!file.Exists)
                    {
                        Directory.CreateDirectory(folder);
                        DeleteOldFiles(folder, now.AddDays(-KeepDays));
                    }
                    else if (file.Length > MaxFileBytes)
                    {
                        return;
                    }

                    File.AppendAllText(file.FullName, now.ToString("yyyy-MM-dd HH:mm:ssZ") + " " + source + ": " + text + Environment.NewLine);
                }
            }
            catch (Exception)
            {
                // The answer to the visitor must not depend on the log: a full disk or missing rights are ignored here
            }
        }

        private static void DeleteOldFiles(string folder, DateTime olderThan)
        {
            foreach (var path in Directory.GetFiles(folder, FileMask))
            {
                if (File.GetLastWriteTimeUtc(path) < olderThan)
                {
                    File.Delete(path);
                }
            }
        }
    }

    // Errors no controller caught: Web API answers 500 to them as before, and they are written to the log
    public class UnhandledErrorLogger : ExceptionLogger
    {
        public override void Log(ExceptionLoggerContext context)
        {
            ErrorLog.Write(context.Request == null ? "unhandled" : context.Request.Method + " " + context.Request.RequestUri.AbsolutePath, context.Exception);
        }
    }
}
