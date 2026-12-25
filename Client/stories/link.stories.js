import React from "react";
import Link from "../src/components/link";
import Text from "../src/components/text";
import tokens from "../src/styles/tokens";

export default {
  title: "Base/Link",
  component: Link,
};

// The address gets the locale of the page: change it in the toolbar and look at the link
export const InsideTheSite = { args: { to: "/downloads.aspx" }, render: (args, { t }) => <Link {...args}>{t("Download")}</Link> };

export const OtherSite = { args: { to: "https://store.avs4you.com/" }, render: (args, { t }) => <Link {...args}>{t("Buy now")}</Link> };

// The address has its locale already
export const LanguageChange = { args: { to: "/de/downloads.aspx", langChange: true, children: "Deutsch" } };

// A link has no look of its own: the text inside it gives the size and the colour
const linkWith = look => (args, { t }) => <Link {...args}><Text as="span" {...look}>{t("Download")}</Text></Link>;

export const Blue = { args: { to: "/downloads.aspx" }, render: linkWith({ color: tokens.brandBlueLink }) };

export const BlueUppercase = { args: { to: "/downloads.aspx" }, render: linkWith({ color: tokens.brandBlueLink, textTransform: "uppercase" }) };

export const Small = { args: { to: "/downloads.aspx" }, render: linkWith({ color: tokens.brandBlueLink, fontSize: 14 }) };

export const OnDark = {
  args: { to: "/downloads.aspx" },
  render: linkWith({ color: tokens.textOnDark, fontSize: 16, fontWeight: 400 }),
  globals: { backgrounds: { value: "dark" } },
};
