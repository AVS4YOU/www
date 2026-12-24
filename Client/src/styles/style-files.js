// Every style file of the site, in the order of the one stylesheet that scripts/build-css.js makes of them and
// pages/_app.js imports. Next takes global styles only from there, so a page does not import its own file.
// A new file goes to the end. The order matters: every page gets all rules, and of two equal ones the later wins.
// Paths are from this folder; a name without "./" or "../" at the start is a file of a package.
module.exports = [
  "./video-editor-maker-tools.less", // mov-video-editor
  "./youtube-video-editor.less", // youtube-video-editor, youtube-video-editor-2, powerful-video-maker, precise-video-cutting-tools
  "../components/layout.css",
  "./common.less", // every page
  "./error404page.less",
  "./about-us.less",
  "./advent-calendar.less",
  "./affiliates.less",
  "./avs-video-converter.less", // avs-video-converter content, avs-free-video-converter
  "slick-carousel/slick/slick.css",
  "slick-carousel/slick/slick-theme.css",
  "./avs-special-offer.less", // avs-special-offer, avs-special-offer-halloween, special-offer, summer-sale
  "./download.less",
  "./education.less",
  "./installed-audio-editor.less",
  "./installed-pack.less",
  "./installed-video-converter.less",
  "./installed-audio-converter.less", // installed-audio-converter, installed-video-converter
  "./installed-video-editor.less",
  "./installed-video-remaker.less",
  "./privacy.less", // privacy, license-agreement
  "./partners.less",
  "./register.less", // register, register-ac, register-vc
  "./support.less",
  "./uninstall-offer.less",
  "./upgrade-now.less",
];
