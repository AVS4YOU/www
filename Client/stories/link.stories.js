import React from "react";
import Link from "../src/components/link";

export default {
  title: "Base/Link",
  component: Link,
};

// The address gets the locale of the page: change it in the toolbar and look at the link
export const InsideTheSite = { args: { to: "/downloads.aspx" }, render: (args, { t }) => <Link {...args}>{t("Download")}</Link> };

export const OtherSite = { args: { to: "https://store.avs4you.com/" }, render: (args, { t }) => <Link {...args}>{t("Buy now")}</Link> };

// The address has its locale already
export const LanguageChange = { args: { to: "/de/downloads.aspx", langChange: true, children: "Deutsch" } };
