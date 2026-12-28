using System.Web.Http;
using avs4youAPI.Classes;

namespace avs4youAPI
{
    public class WebApiApplication : System.Web.HttpApplication
    {
        protected void Application_Start()
        {
            GlobalConfiguration.Configure(WebApiConfig.Register);
            UploadCleanup.Start();
        }
    }
}
