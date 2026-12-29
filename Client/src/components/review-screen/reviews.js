// The written reviews that several pages show (review-screen). "text" is a locale key. Reviews that
// only one page shows stay in that page, in the same form.
import AvatarChenWang from '../../images/common/review-carousel/chen_wang.webp';
import AvatarAndyStephens from '../../images/common/review-carousel/quote_2.webp';
import AvatarWilliamHolmes from '../../images/common/review-carousel/quote_1.webp';
import AvatarLinda from '../../images/avs-video-editor/linda_k.webp';
import AvatarMarc from '../../images/avs-video-editor/marc_n.webp';
import AvatarGayle from '../../images/avs-free-video-converter/gayle_hibbert.webp';
import AvatarTerrance from '../../images/avs-free-video-converter/terrance_jenkins.webp';
import AvatarLawrence from '../../images/avs-free-video-converter/lawrence_thompson.webp';

const chenWang = {
  name: "Chen Wang",
  avatar: AvatarChenWang,
  text: "For the price this is certainly great value for money I mostly use AVS Video Editor and Video Converter and I find them to be both excellent easy to use with quality results"
};
const easyToUse = "The product is super easy to download and use Anyone can do this in just minutes The company is always supportive I highly recommend";
const convenient = "I have been using AVS for several years and can say for sure that it is very convenient user friendly and functional";
const andyStephens = { name: "Andy Stephens", avatar: AvatarAndyStephens, text: easyToUse };
const williamHolmes = { name: "William Holmes", avatar: AvatarWilliamHolmes, text: convenient };

// What review-screen shows when the page gives no reviews
export const defaultReviews = [chenWang, andyStephens, williamHolmes];

// Disc Creator, Document Converter, Photo Editor and Registry Cleaner. Their first text is not a key of
// the locale files, so these pages show the line below as it is, in English in every language.
export const freeProgramReviews = [
  {
    ...chenWang,
    text: "For the price, this is certainly great value for money I mostly use AVS Video Editor and Video Converter and I find them to be both excellent, easy to use with quality results"
  },
  andyStephens,
  williamHolmes
];

export const videoEditorReviews = [
  chenWang,
  {
    name: "Linda K.",
    avatar: AvatarLinda,
    text: "I love all the programs I use the registry cleaner weekly and the video converter almost daily You can not get a better deal for just the registry cleaner alone The audio and video converter programs are easy to work"
  },
  {
    name: "Marc N.",
    avatar: AvatarMarc,
    text: "Ive used several AVS products for years and they have never fallen short on what I needed them to do"
  }
];

export const videoConverterReviews = [
  {
    name: "Gayle Hibbert",
    avatar: AvatarGayle,
    text: "For the price this is certainly great value for money I mostly use AVS Video Editor and Video Converter and I find them to be both excellent easy to use with quality results Would certainly recommend to anyone who wants good video software at a reasonable price"
  },
  { name: "Terrance Jenkins", avatar: AvatarTerrance, text: easyToUse },
  { name: "Lawrence Thompson", avatar: AvatarLawrence, text: convenient }
];
