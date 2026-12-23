using System;
using System.IO;
using System.Text.RegularExpressions;
using System.Web;
using System.Web.Hosting;

namespace avs4youAPI.Classes
{
    public class LocalFileManager
    {
        private readonly string folder;

        private const string DataFolder = "App_Data";

        private const string TempData = "temp";

        public LocalFileManager(string folder)
        {
            this.folder = folder;
        }

        public static string GetTempFolder(string folder)
        {
            return Path.Combine(HostingEnvironment.MapPath("~"), DataFolder, folder, TempData);
        }

        // The path of a file directly in the folder, or null when the name, which comes from the visitor,
        // is not a plain file name or leads anywhere else
        public static string GetPathInFolder(string folderPath, string fileName)
        {
            if (string.IsNullOrEmpty(fileName) || fileName.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0 || fileName != Path.GetFileName(fileName))
            {
                return null;
            }

            var root = Path.GetFullPath(folderPath).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
            var path = Path.Combine(root, fileName);

            try
            {
                // Windows drops dots at the end of a name and turns some names into devices: check what it will open
                var fullPath = Path.GetFullPath(path);
                var isInside = fullPath.Length > root.Length
                    && fullPath.StartsWith(root, StringComparison.OrdinalIgnoreCase)
                    && fullPath.IndexOf(Path.DirectorySeparatorChar, root.Length) < 0;

                return isInside ? path : null;
            }
            catch (PathTooLongException)
            {
                return null;
            }
        }

        // One line in the error log for a name that was refused
        public static void LogRefusedName(string source, string fileName)
        {
            const int maxLength = 200;
            var name = Regex.Replace(fileName ?? "", @"\p{Cc}", " ");

            ErrorLog.Write(source, "file name refused: " + (name.Length > maxLength ? name.Substring(0, maxLength) + "..." : name));
        }

        // An uploaded file is kept with "_" instead of spaces, and a letter names it as the visitor's computer does
        public string GetFilePath(string fileName)
        {
            return fileName == null ? null : GetPathInFolder(GetTempFolder(folder), fileName.Replace(' ', '_'));
        }

        public void SaveFile(HttpPostedFile file)
        {
            // Some browsers send the full path of the file on the visitor's computer
            var path = GetFilePath(Path.GetFileName(file.FileName));

            if (path == null)
                throw new Exception("File name refused");

            var folderPath = GetTempFolder(folder);

            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            file.SaveAs(path);
        }

        public void DeleteFile(string fileName)
        {
            var path = GetFilePath(fileName);

            if (path != null && File.Exists(path))
            {
                File.Delete(path);
            }
        }
    }
}
