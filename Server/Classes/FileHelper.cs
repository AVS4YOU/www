using System;
using System.Configuration;
using System.Web;

namespace avs4youAPI.Classes
{
    public class FileHelper
    {

        public const string SupportRequestFolder = "File";
        public static int MaxFileSize;

        static FileHelper()
        {
            int.TryParse(ConfigurationManager.AppSettings["maxFileSize"] ?? "10485760", out MaxFileSize);
        }

        public static void SaveFile(string folder, HttpPostedFile file)
        {
            if (file == null)
            {
                throw new Exception("File is null");
            }

            if (file.ContentLength <= 0 || MaxFileSize < file.ContentLength)
            {
                throw new Exception("File size is incorrect");
            }

            new LocalFileManager(folder).SaveFile(file);
        }

    }
}
