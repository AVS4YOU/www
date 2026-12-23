using System.Web.Http;
using System.Web.Http.Cors;
using System.Web.Http.ExceptionHandling;
using avs4youAPI.Classes;

namespace avs4youAPI
{
    public static class WebApiConfig
    {
        public static void Register(HttpConfiguration config)
        {

            EnableCrossSiteRequests(config);
            AddRoutes(config);
            config.Services.Add(typeof(IExceptionLogger), new UnhandledErrorLogger());
        }

        private static void AddRoutes(HttpConfiguration config)
        {
            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );
        }

        private static void EnableCrossSiteRequests(HttpConfiguration config)
        {
            var cors = new EnableCorsAttribute(
                origins: "*",
                headers: "*",
                methods: "*");
            config.EnableCors(cors);
        }
    }
}
