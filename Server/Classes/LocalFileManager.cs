using System;
using System.IO;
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

        public void SaveFile(HttpPostedFile file)
        {
            var fileName = Path.GetFileName(file.FileName).Replace(' ', '_');

            if (fileName == null)
                throw new Exception("File is null");

            var folderPath = GetTempFolder(folder);

            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            var path = Path.Combine(folderPath, fileName);
            file.SaveAs(path);
        }

        public void DeleteFile(string fileName)
        {
            if (fileName == null)
                throw new Exception("File is null");

            var FilePath = Path.Combine(GetTempFolder(folder), fileName);

            if (File.Exists(FilePath))
            {
                File.Delete(FilePath);
            }
        }
    }
}
