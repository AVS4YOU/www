// Every style file of the site, in the order of the one stylesheet that scripts/build-css.js makes of them and
// pages/_app.js imports. Next takes global styles only from there, so a page does not import its own file.
// A new file goes to the end. The order matters: every page gets all rules, and of two equal ones the later wins.
// Paths are from this folder; a name without "./" or "../" at the start is a file of a package.
module.exports = [
  "./video-editor-maker-tools.scss", // mov-video-editor
  "./youtube-video-editor.scss", // youtube-video-editor, youtube-video-editor-2, powerful-video-maker, precise-video-cutting-tools
  "../components/layout.css",
  "./common.scss", // every page
  "./error404page.scss",
  "./about-us.scss",
  "./advent-calendar.scss",
  "./affiliates.scss",
  "./avs-video-converter.scss", // avs-video-converter content, avs-free-video-converter
  "slick-carousel/slick/slick.css",
  "slick-carousel/slick/slick-theme.css",
  "./avs-special-offer.scss", // avs-special-offer, avs-special-offer-halloween, special-offer, summer-sale
  "./download.scss",
  "./education.scss",
  "./installed-audio-editor.scss",
  "./installed-pack.scss",
  "./installed-video-converter.scss",
  "./installed-audio-converter.scss", // installed-audio-converter, installed-video-converter
  "./installed-video-editor.scss",
  "./installed-video-remaker.scss",
  "./privacy.scss", // privacy, license-agreement
  "./partners.scss",
  "./register.scss", // register, register-ac, register-vc
  "./support.scss",
  "./uninstall-offer.scss",
  "./upgrade-now.scss",
];
