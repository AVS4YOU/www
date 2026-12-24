// Modules that a story must not run, and what the stories get instead of them:
//   react-google-recaptcha   loads Google's script, whose key works only on the addresses of the site
//   analytics-scripts        gtag, Google Tag Manager, Bing, affiliate cookies: a story is not a visit
//   the pages of Gartner     a review in an iframe; what such a page loads cannot be seen or stopped from here
import path from "node:path";

const GARTNER = "https://datainsights-cdn.dm.aws.gartner.com/vp/snippet/";
const GARTNER_STAND_IN = "data:text/html,<body style='margin:0;padding:16px;background:white;font:14px sans-serif'>A review from Gartner (stand-in)<br>";

export default root => {
  const file = name => path.join(root, ".storybook/stand-ins", name).replaceAll("\\", "/");
  return {
    name: "stand-ins",
    enforce: "pre",
    resolveId(source) {
      if (source === "react-google-recaptcha") return file("recaptcha.js");
      if (/(^|\/)analytics-scripts(\/index(\.js)?)?$/.test(source)) return file("nothing.js");
      return null;
    },
    transform(code, id) {
      if (!/\/src\/components\/gartner-snippet\/index\.js$/.test(id.split("?")[0].replaceAll("\\", "/"))) return null;
      if (!code.includes(GARTNER)) throw new Error(`.storybook/stand-ins.mjs: ${GARTNER} is not in gartner-snippet`);
      return { code: code.replace(GARTNER, GARTNER_STAND_IN), map: null };
    },
  };
};
