import React from "react";
import Layout from "../src/components/layout";
import PageContentWrapper from "../src/components/page-content-wrapper";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

// The frame of every page: head, banner of the season (campaigns.js), header, footer, cookie message, exit pop-up.
// The analytics scripts are replaced with nothing: .storybook/stand-ins.mjs
export default {
  title: "Page frame/Layout",
  component: Layout,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => (
    <Layout title={t("dwn_meta_title")} metaDescription={t("dwn_meta_description")} {...args} t={t} pageContext={pageContext}>
      <PageContentWrapper><Text as="h1" fontSize={28} align="center">{t("Download")}</Text></PageContentWrapper>
    </Layout>
  ),
};

export const Base = {};

export const Phone = { ...onPhone };

export const WithTinyFooter = { args: { isTinyFooter: true } };

export const WithoutBanner = { args: { plNewsIsDisabled: true } };

export const WithoutHeader = { args: { headerIsDisabled: true } };
