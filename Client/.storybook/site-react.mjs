// The Next plugin of Storybook replaces "react" and "react-dom" with the copies inside Next, which are made for
// the App Router. The site has the Pages Router and runs on the React of package.json, so the replacement is taken out.
export default () => ({
  name: "site-react",
  config: {
    order: "post",
    handler(config) {
      const alias = config.resolve?.alias;
      if (!Array.isArray(alias)) throw new Error(".storybook/site-react.mjs: the list of aliases has another form in this version of Vite");
      config.resolve.alias = alias.filter(({ find }) => !(find instanceof RegExp && /^\^react(-dom)?(\\\/|\$)/.test(find.source)));
    },
  },
});
