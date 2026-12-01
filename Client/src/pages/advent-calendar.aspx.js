import React, { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet";
import { Trans } from "react-i18next";
import { TwitterShareButton, FacebookShareButton } from "react-share";
import { withSoundCloudAudio } from "react-soundplayer/addons";
import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import CalendarItem, { getDayStatus } from "../components/calendar-item";
import "../styles/advent-calendar.less";

import MusicIcon from "../images/advent-calendar/music.svg";
import AudioCalendar from "../images/advent-calendar/christmas.wav";
import IconX from "../images/advent-calendar/2026/icon-x.svg";
import IconFacebook from "../images/advent-calendar/2026/icon-facebook.svg";
import IconShare from "../images/advent-calendar/2026/icon-share.svg";

import Day1 from "../images/advent-calendar/2026/days/day-1.svg";
import Day2 from "../images/advent-calendar/2026/days/day-2.svg";
import Day3 from "../images/advent-calendar/2026/days/day-3.svg";
import Day4 from "../images/advent-calendar/2026/days/day-4.svg";
import Day5 from "../images/advent-calendar/2026/days/day-5.svg";
import Day6 from "../images/advent-calendar/2026/days/day-6.svg";
import Day7 from "../images/advent-calendar/2026/days/day-7.svg";
import Day8 from "../images/advent-calendar/2026/days/day-8.svg";
import Day9 from "../images/advent-calendar/2026/days/day-9.svg";
import Day10 from "../images/advent-calendar/2026/days/day-10.svg";
import Day11 from "../images/advent-calendar/2026/days/day-11.svg";
import Day12 from "../images/advent-calendar/2026/days/day-12.svg";
import Day13 from "../images/advent-calendar/2026/days/day-13.svg";
import Day14 from "../images/advent-calendar/2026/days/day-14.svg";
import Day15 from "../images/advent-calendar/2026/days/day-15.svg";
import Day16 from "../images/advent-calendar/2026/days/day-16.svg";
import Day17 from "../images/advent-calendar/2026/days/day-17.svg";
import Day18 from "../images/advent-calendar/2026/days/day-18.svg";
import Day19 from "../images/advent-calendar/2026/days/day-19.svg";
import Day20 from "../images/advent-calendar/2026/days/day-20.svg";
import Day21 from "../images/advent-calendar/2026/days/day-21.svg";
import Day22 from "../images/advent-calendar/2026/days/day-22.svg";
import Day23 from "../images/advent-calendar/2026/days/day-23.svg";
import Day24 from "../images/advent-calendar/2026/days/day-24.svg";

const YEAR = 2026;
const SHARE_URL = "https://www.avs4you.com/advent-calendar.aspx";

// Gift files live in Client/static/advent-calendar-2026/ and are added there
// before the day they are needed.
const FILES = {
  wishList: "/advent-calendar-2026/christmas-wish-list.pdf",
  planner: "/advent-calendar-2026/christmas-planner.pdf",
  quiz: "/advent-calendar-2026/christmas-quiz.pdf",
  aiKit: "/advent-calendar-2026/ai-creators-kit.pdf",
  invitations: "/advent-calendar-2026/christmas-invitations.zip",
  phoneWallpapers: "/advent-calendar-2026/avs-phone-wallpapers.zip",
  desktopWallpapers: "/advent-calendar-2026/avs-desktop-wallpapers.zip",
  calendar: "/advent-calendar-2026/avs-calendar-2027.pdf",
  yearInReview: "/advent-calendar-2026/my-year-in-review-2026.pdf",
};

const PRODUCT = {
  unlimited: 604132,
  oneYear: 604110,
  unlimitedGift: 4579203,
  videoEditor: 4602803,
  reMaker: 26192289,
};

// Store language and currency for each site locale (as in the Halloween 2026 banner links).
const STORE_LOCALE = {
  en: {},
  de: { currency: "EUR", language: "de" },
  fr: { currency: "EUR", language: "fr" },
  es: { currency: "EUR", language: "es" },
  it: { currency: "EUR", language: "it" },
  jp: { currency: "JPY", language: "ja" },
  nl: { currency: "EUR", language: "nl" },
  pt: { currency: "USD", language: "pt-br" },
  pl: { currency: "EUR", language: "pl" },
  zh: { currency: "CNY", language: "zh" },
  da: { currency: "EUR", language: "da" },
  ko: { currency: "KRW", language: "ko" },
};

// ONLYOFFICE has a localized download page only for some languages.
const ONLYOFFICE_LOCALE = { de: "de", fr: "fr", es: "es", it: "it", jp: "ja", nl: "nl", pt: "pt", zh: "zh" };

// `currency` overrides the locale currency (the $20 coupon of day 3 works in USD only).
const checkout = (locale, product, coupon, currency) => {
  const store = STORE_LOCALE[locale] || {};
  const cur = currency || store.currency;
  return (
    `https://store.avs4you.com/order/checkout.php?PRODS=${product}&QTY=1&CART=1&CARD=2&SHORT_FORM=1` +
    (cur ? `&CURRENCY=${cur}` : "") +
    (store.language ? `&LANGUAGES=${store.language}` : "") +
    `&ORDERSTYLE=nLW0m5S5iLk=&COUPON=${coupon}&CLEAN_CART=ALL`
  );
};

// Translations use <0> for bold, <1> for the accent color, <3> for the e-mail link and <br/>.
const RICH = [<b key="0" />, <span key="1" className="accent" />, <span key="2" />];
const Rich = ({ k, components = RICH }) => <Trans i18nKey={k} components={components} />;

const ShareLinks = ({ t }) => (
  <div className="ac-popup__share">
    <TwitterShareButton id="first-twitter_advent-calendar" url={SHARE_URL} title="AVS4YOU Advent Calendar">
      <img src={IconX} alt="X" width="48" height="48" />
    </TwitterShareButton>
    <FacebookShareButton id="first-facebook_advent-calendar" url={SHARE_URL}>
      <img src={IconFacebook} alt="Facebook" width="48" height="48" />
    </FacebookShareButton>
    <button
      type="button"
      id="first-copy_advent-calendar"
      className="ac-popup__copy"
      onClick={() => navigator.clipboard && navigator.clipboard.writeText(SHARE_URL)}
      title={t("advent26CopyLink")}
    >
      <img src={IconShare} alt={t("advent26CopyLink")} width="48" height="48" />
    </button>
  </div>
);

const getDays = (t, locale) => {
  const shop = (id, product, coupon, currency) => ({
    text: t("advent26ShopNow"),
    href: checkout(locale, product, coupon, currency),
    id,
  });
  const download = (id, href) => ({ text: t("advent26DownloadNow"), href, id, download: true });
  const office = ONLYOFFICE_LOCALE[locale] ? `/${ONLYOFFICE_LOCALE[locale]}` : "";
  const text = (day, className) => (
    <p className={className}>
      <Rich k={`advent26Day${day}Text`} />
    </p>
  );

  return [
    {
      day: 1,
      image: Day1,
      compactTop: true,
      text: text(1, "small"),
      extra: <ShareLinks t={t} />,
      footer: (
        <p className="ac-popup__footnote">
          <Rich
            k="advent26Day1Note"
            components={[...RICH, <a key="3" id="first-sales_advent-calendar" href="mailto:sales@avs4you.com" />]}
          />
        </p>
      ),
    },
    { day: 2, image: Day2, button: download("second-text_advent-calendar", FILES.wishList) },
    {
      day: 3,
      image: Day3,
      coupon: "Creativity20",
      button: shop("third-text_advent-calendar", PRODUCT.unlimited, "Creativity20", "USD"),
    },
    { day: 4, image: Day4, button: download("fourth-text_advent-calendar", FILES.planner) },
    { day: 5, image: Day5, button: download("fifth-text_advent-calendar", FILES.quiz) },
    { day: 6, image: Day6, coupon: "40Winter", button: shop("sixth-text_advent-calendar", PRODUCT.oneYear, "40Winter") },
    {
      day: 7,
      image: Day7,
      coupon: "SnowFrost40",
      button: shop("seventh-text_advent-calendar", PRODUCT.unlimited, "SnowFrost40"),
    },
    {
      day: 8,
      image: Day8,
      button: {
        text: t("advent26GetFreeApps"),
        href: `https://www.onlyoffice.com${office}/download-desktop#mobile`,
        id: "eighth-text_advent-calendar",
      },
    },
    { day: 9, image: Day9, button: download("nineth-text_advent-calendar", FILES.aiKit) },
    { day: 10, image: Day10, button: download("tenth-text_advent-calendar", FILES.invitations) },
    {
      day: 11,
      image: Day11,
      text: text(11, "small"),
      button: {
        text: t("advent26DownloadNow"),
        href: `https://www.onlyoffice.com${office}/download-desktop`,
        id: "eleventh-text_advent-calendar",
      },
    },
    {
      day: 12,
      image: Day12,
      coupon: "Gift50",
      button: shop("twelveth-text_advent-calendar", PRODUCT.unlimitedGift, "Gift50"),
    },
    { day: 13, image: Day13, button: download("thirteenth-text_advent-calendar", FILES.phoneWallpapers) },
    {
      day: 14,
      image: Day14,
      button: {
        text: t("advent26GetItNow"),
        href: checkout(locale, PRODUCT.reMaker, "AVSgiveAway"),
        id: "fourteenth-text_advent-calendar",
      },
    },
    {
      day: 15,
      image: Day15,
      button: { text: t("advent26ExploreNow"), href: "https://avs4you.github.io/", id: "fifteenth-text_advent-calendar" },
    },
    {
      day: 16,
      image: Day16,
      coupon: "AVS45Sub",
      button: shop("sixteenth-text_advent-calendar", PRODUCT.oneYear, "AVS45Sub"),
    },
    { day: 17, image: Day17, button: download("seventeenth-text_advent-calendar", FILES.desktopWallpapers) },
    {
      day: 18,
      image: Day18,
      coupon: "Light45",
      button: shop("eighteenth-text_advent-calendar", PRODUCT.unlimited, "Light45"),
    },
    { day: 19, image: Day19, button: download("nineteenth-text_advent-calendar", FILES.calendar) },
    {
      day: 20,
      image: Day20,
      coupon: "Candle50",
      button: shop("twentyth-text_advent-calendar", PRODUCT.videoEditor, "Candle50"),
    },
    { day: 21, image: Day21, button: download("twenty-first-text_advent-calendar", FILES.yearInReview) },
    {
      day: 22,
      image: Day22,
      coupon: "A8LuckyYou",
      button: shop("twenty-second-text_advent-calendar", PRODUCT.oneYear, "A8LuckyYou"),
    },
    {
      day: 23,
      image: Day23,
      coupon: "26Christmas",
      button: shop("twenty-third-text_advent-calendar", PRODUCT.unlimited, "26Christmas"),
    },
    {
      day: 24,
      image: Day24,
      text: text(24, "small"),
      // Same offer as day 23: 55% off Unlimited with the 26Christmas coupon.
      button: {
        ...shop("twenty-fourth-text_advent-calendar", PRODUCT.unlimited, "26Christmas"),
        text: t("advent26GetItNow"),
      },
      footer: <p className="ac-popup__greeting">{t("advent26Greeting")}</p>,
    },
  ].map((item) => ({
    title: <Rich k={`advent26Day${item.day}Title`} />,
    text: text(item.day),
    ...item,
  }));
};

const CustomPlayer = withSoundCloudAudio((props) => {
  const { soundCloudAudio, playing, t } = props;
  const [autoPlay, setAutoPlay] = useState(true);
  const prevUrl = usePrevious(AudioCalendar);

  // Browsers block autoplay with sound until the visitor interacts with the page;
  // the rejected play() promise is expected then and must not surface as an error.
  const safePlay = (options) => {
    // Resume the already loaded track; play() without a stream URL would throw.
    const result =
      !options && soundCloudAudio.audio && soundCloudAudio.audio.src
        ? soundCloudAudio.audio.play()
        : soundCloudAudio.play(options || { streamUrl: AudioCalendar });
    if (result && typeof result.catch === "function") result.catch(() => {});
  };

  useEffect(() => {
    if (autoPlay) {
      safePlay({ streamUrl: AudioCalendar });
      setAutoPlay(false);
    }
    if (prevUrl !== AudioCalendar) {
      setAutoPlay(true);
    }
  }, [setAutoPlay, prevUrl, autoPlay, soundCloudAudio]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => (playing ? soundCloudAudio.pause() : safePlay());

  return (
    <button
      type="button"
      className={`advent-music${playing ? "" : " advent-music--off"}`}
      onClick={toggle}
      aria-label={playing ? t("advent26MusicOff") : t("advent26MusicOn")}
      title={playing ? t("advent26MusicOff") : t("advent26MusicOn")}
    >
      <img src={MusicIcon} alt="" />
    </button>
  );

  function usePrevious(value) {
    const ref = useRef();
    useEffect(() => {
      ref.current = value;
    });
    return ref.current;
  }
});

class AdventCalendar extends React.PureComponent {
  state = { now: null, preview: false };

  componentDidMount() {
    const params = new URLSearchParams(window.location.search);
    this.setState({ now: new Date(), preview: params.get("preview") === "1" });
  }

  render() {
    const { now, preview } = this.state;
    const { t, locale } = this.props;

    return (
      <Layout
        headerIsDisabled={false}
        footerIsDisabled={true}
        plNewsIsDisabled={true}
        customBackgroundColor={"#071A34"}
        className="advent-calendar"
        pageContext={this.props.pageContext}
        t={this.props.t}
        title={t("advent26PageTitle")}
        metaDescription={t("advent26MetaDescription")}
        metaKeywords=""
      >
        <Helmet>
          <link href="https://fonts.googleapis.com/css2?family=Bad+Script&display=swap" rel="stylesheet" />
        </Helmet>
        <div className="advent-page">
          <CustomPlayer streamUrl={AudioCalendar} preloadType="auto" t={t} />
          <div className="advent-heading">
            <h1>
              <Rich k="advent26Heading" />
            </h1>
            <p className="advent-heading__sub">
              <Rich k="advent26Sub" />
            </p>
          </div>

          <div className="advent-grid">
            {getDays(t, locale).map(({ day, ...item }) => (
              <CalendarItem
                key={day}
                day={day}
                status={getDayStatus(new Date(YEAR, 11, day), now)}
                preview={preview}
                label={t("advent26DayLabel", { day })}
                closeLabel={t("advent26Close")}
                expiredLabel={t("advent26OfferExpired")}
                note={item.coupon ? t("advent26CouponNote") : undefined}
                {...item}
              />
            ))}
          </div>
        </div>
      </Layout>
    );
  }
}

export default withI18next({ ns: "common" })(AdventCalendar);
