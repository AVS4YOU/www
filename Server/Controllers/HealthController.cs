using System.IO;
using System.Linq;
using System.Net;
using System.Web.Configuration;
using System.Web.Hosting;
using System.Web.Http;

namespace avs4youAPI.Controllers
{
    // GET api/health: is the service up and can it build a letter. It only looks at the disk: no mail,
    // no captcha request, no file written, and no setting of the service in the answer.
    public class HealthController : ApiController
    {
        [HttpGet]
        public IHttpActionResult Get()
        {
            var hasTemplates = HasEmailTemplates();
            var assemblyFile = Path.Combine(HostingEnvironment.MapPath("~/bin"), typeof(HealthController).Assembly.GetName().Name + ".dll");

            var result = new
            {
                status = hasTemplates ? "ok" : "error",
                built = File.GetLastWriteTimeUtc(assemblyFile).ToString("yyyy-MM-ddTHH:mm:ssZ"),
                emailTemplates = hasTemplates
            };

            return Content(hasTemplates ? HttpStatusCode.OK : HttpStatusCode.ServiceUnavailable, result, Configuration.Formatters.JsonFormatter);
        }

        private static bool HasEmailTemplates()
        {
            var folder = WebConfigurationManager.AppSettings["EmailPatternsBaseDir"];

            if (string.IsNullOrEmpty(folder))
            {
                return false;
            }

            var path = HostingEnvironment.MapPath(folder);

            return Directory.Exists(path) && Directory.EnumerateFiles(path, "*.html").Any();
        }
    }
}
