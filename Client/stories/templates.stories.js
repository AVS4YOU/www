import React from "react";
import InstalledPage from "../src/pages/installed-video-converter.aspx";
import BuyPage from "../src/pages/register.aspx";
import HomePage from "../src/pages/index";
import PrivacyPage from "../src/pages/privacy.aspx";
import ProductPage from "../src/pages/avs-free-video-converter.aspx";
import SpecialOfferPage from "../src/pages/avs-special-offer.aspx";
import SupportPage from "../src/pages/support.aspx";
import { formsAnswer, onPhone } from "../.storybook/states";

// The real pages of src/pages, with the page context that the site gives them. The address makes the canonical links
// and says to the parts of the frame where they are.
const page = (Page, address) => ({
  parameters: { path: address },
  render: (args, { pageContext }) => <Page pageContext={pageContext} />,
});

export default {
  title: "Templates/Pages",
  parameters: { layout: "fullscreen", outsideMain: true },
  beforeEach: formsAnswer(200),
};

export const Main = page(HomePage, "/");

export const MainOnPhone = { ...Main, ...onPhone };

export const Product = page(ProductPage, "/avs-free-video-converter.aspx");

export const ProductOnPhone = { ...Product, ...onPhone };

export const Buy = page(BuyPage, "/register.aspx");

export const BuyOnPhone = { ...Buy, ...onPhone };

export const SpecialOffer = page(SpecialOfferPage, "/avs-special-offer.aspx");

export const SpecialOfferOnPhone = { ...SpecialOffer, ...onPhone };

export const PageWithForm = page(SupportPage, "/support.aspx");

export const PageWithFormOnPhone = { ...PageWithForm, ...onPhone };

export const AfterInstallation = page(InstalledPage, "/installed-video-converter.aspx");

export const AfterInstallationOnPhone = { ...AfterInstallation, ...onPhone };

export const PlainText = page(PrivacyPage, "/privacy.aspx");

export const PlainTextOnPhone = { ...PlainText, ...onPhone };
