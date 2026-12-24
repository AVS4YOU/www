using System;
using System.Collections.Generic;
using System.Web;
using System.Web.Http;
using System.Web.Http.Cors;
using avs4youAPI.Classes;

namespace avs4youAPI.Controllers
{
    public class FileController : ApiController
    {
        [HttpPost]
        [EnableCors(origins: "*", headers: "*", methods: "*")]
        public string Upload()
        {
            var request = HttpContext.Current.Request;

            try
            {

                if (request.Files.Count == 0)
                {
                    return "The uploaded file could not be found";
                }

                if (request.Files.Count > 10)
                {
                    return "More than 10 files";
                }

                var files = new List<HttpPostedFile>();

                foreach (var key in request.Files.AllKeys)
                {
                    files.AddRange(request.Files.GetMultiple(key));
                }

                foreach (var file in files)
                {
                    FileHelper.SaveFile(FileHelper.SupportRequestFolder, file);
                }

                UploadCleanup.Start();

                return "file uploaded";
            }
            catch (Exception ex)
            {
                ErrorLog.Write("api/file", ex);
                return "file uploaded error";
            }
        }
    }
}
