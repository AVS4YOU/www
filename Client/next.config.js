// The site is a static export: files for S3. How it is built: README.md
const path = require("path");
const { execSync } = require("child_process");
const webpack = require("next/dist/compiled/webpack/webpack-lib");
const PicturesPlugin = require("./lib/pictures-plugin");

const shim = name => path.resolve(__dirname, "shims", name);

// The site lowercases the path of a request before it looks the file up in S3, where names are
// case-sensitive, so a file with a capital letter in its path never opens. Every picture, font or
// sound that webpack writes gets a lower-case name, whatever the source file is called.
const lowerCaseMediaName = ({ filename }) => {
  const { name, ext } = path.parse(filename.split("?")[0]);
  return `static/media/${name.toLowerCase()}.[contenthash:8]${ext.toLowerCase()}`;
};

module.exports = {
  // out/downloads.aspx/index.html: the addresses of the site have no other form in S3
  output: "export",
  trailingSlash: true,
  // Next's own id is a random string with capital letters, and it is a folder name in the output. The
  // hash of the commit is lower case and the same for every build of the same commit.
  generateBuildId: () => {
    try {
      return execSync("git rev-parse --short=12 HEAD", { cwd: __dirname, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    } catch (error) {
      return Date.now().toString(36);
    }
  },
  reactStrictMode: false,
  devIndicators: false,
  // `next dev` would write an AGENTS.md into this folder
  agentRules: false, // and experimental.agentUpgrade
  // `import pic from "../images/x.png"` gives the address of the file (the rule below), not Next's object
  images: { unoptimized: true, disableStaticImages: true },
  compiler: { styledComponents: true },
  experimental: {
    agentUpgrade: false,
    // Report every page that fails, not only the first one
    prerenderEarlyExit: false,
  },

  webpack(config, { isServer }) {
    config.resolve.alias = {
      ...config.resolve.alias,
      gatsby$: shim("gatsby.js"),
      "gatsby-i18n$": shim("gatsby-i18n.js"),
      "react-helmet$": shim("react-helmet.js"),
    };
    // ImageGQL is a Gatsby GraphQL query: a component with the same props takes its place
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/(^|[\\/])image-gql$/, shim("image-gql.js"))
    );

    if (!isServer) config.plugins.push(new PicturesPlugin(__dirname));

    config.module.generator = { ...config.module.generator, asset: { filename: lowerCaseMediaName } };

    const oneOf = config.module.rules.find(rule => Array.isArray(rule.oneOf)).oneOf;
    oneOf.unshift(
      // The texts of a locale become a script with a name of its own (lib/texts.js)
      {
        test: /[\\/]locales[\\/]\w+[\\/]common\.json$/,
        type: "asset/resource",
        use: path.resolve(__dirname, "loaders/locale-texts.js"),
        generator: { filename: ({ filename }) => `static/texts/${path.basename(path.dirname(filename))}.[contenthash:8].js` },
      },
      // The pages and layout.js import their LESS and CSS themselves. Next takes global styles only
      // from pages/_app.js, so these imports are emptied: _app.js imports all of them as one file.
      { test: /\.(less|css)$/, issuer: path.resolve(__dirname, "src"), use: path.resolve(__dirname, "loaders/empty.js") },
      {
        test: /\.(png|jpe?g|gif|svg|webp|ico|mp3|wav|mp4|webm)$/i,
        issuer: { not: /\.(css|scss|sass)$/ },
        type: "asset/resource",
        // A picture that is imported and never used is left out of the build
        sideEffects: false,
      }
    );
    return config;
  },
};
