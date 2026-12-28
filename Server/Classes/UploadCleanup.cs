using System;
using System.Configuration;
using System.Globalization;
using System.IO;
using System.Threading;
using System.Web.Hosting;

namespace avs4youAPI.Classes
{
    // A letter deletes the files it carries, but a visitor who uploads and never sends the form leaves them behind.
    // Files older than "UploadMaxAgeHours" are deleted in the background, when the service starts and on uploads.
    public static class UploadCleanup
    {
        private const double DefaultMaxAgeHours = 24;

        // A form uploads its files first and sends the letter after that: never delete what may still be sent
        private const double MinMaxAgeHours = 1;

        private static readonly TimeSpan MinInterval = TimeSpan.FromHours(1);
        private static long nextRunTicks;

        public static void Start()
        {
            var now = DateTime.UtcNow;
            var next = Interlocked.Read(ref nextRunTicks);

            if (now.Ticks < next || Interlocked.CompareExchange(ref nextRunTicks, now.Add(MinInterval).Ticks, next) != next)
            {
                return;
            }

            try
            {
                HostingEnvironment.QueueBackgroundWorkItem(token => DeleteOldFiles(now.AddHours(-GetMaxAgeHours()), token));
            }
            catch (Exception ex)
            {
                ErrorLog.Write("upload cleanup", ex);
            }
        }

        private static double GetMaxAgeHours()
        {
            double hours;

            if (!double.TryParse(ConfigurationManager.AppSettings["UploadMaxAgeHours"], NumberStyles.Float, CultureInfo.InvariantCulture, out hours) || !(hours > 0 && hours <= 24 * 365))
            {
                return DefaultMaxAgeHours;
            }

            return Math.Max(hours, MinMaxAgeHours);
        }

        private static void DeleteOldFiles(DateTime olderThan, CancellationToken token)
        {
            try
            {
                var folder = LocalFileManager.GetTempFolder(FileHelper.SupportRequestFolder);

                if (!Directory.Exists(folder))
                {
                    return;
                }

                foreach (var path in Directory.GetFiles(folder))
                {
                    if (token.IsCancellationRequested)
                    {
                        return;
                    }

                    DeleteIfOld(path, olderThan);
                }
            }
            catch (Exception ex)
            {
                ErrorLog.Write("upload cleanup", ex);
            }
        }

        private static void DeleteIfOld(string path, DateTime olderThan)
        {
            try
            {
                if (File.GetLastWriteTimeUtc(path) < olderThan)
                {
                    File.Delete(path);
                }
            }
            catch (Exception ex)
            {
                // One file in use must not keep the others
                ErrorLog.Write("upload cleanup", ex);
            }
        }
    }
}
