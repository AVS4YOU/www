using System;
using System.IO;
using System.Web;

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

        public void SaveFile(HttpPostedFile file)
        {
            var fileName = Path.GetFileName(file.FileName).Replace(' ', '_');

            if (fileName == null)
                throw new Exception("File is null");

            var folderPath = Path.Combine(HttpContext.Current.Server.MapPath("~"), DataFolder, folder, TempData);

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

            var FilePath = Path.Combine(HttpContext.Current.Server.MapPath("~"), DataFolder, folder, TempData, fileName);

            if (File.Exists(FilePath))
            {
                File.Delete(FilePath);
            }
        }
    }
}
