import React from "react";
import layoutUses from "virtual:layout-uses";
import Layout from "../src/components/layout";
import PageContentWrapper from "../src/components/page-content-wrapper";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

// The frame of every page: head, banner of the season (campaigns.js), header, footer, cookie message, exit pop-up.
// One story for each set of properties that pages give to it; the text of the story names these pages, found in the
// code. The analytics scripts are replaced with nothing: .storybook/stand-ins.mjs
export default {
  title: "Page frame/Layout",
  component: Layout,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => {
    const set = Object.keys(args).filter(name => args[name]).sort().join(" ");
    return (
      <Layout title={t("dwn_meta_title")} metaDescription={t("dwn_meta_description")} {...args} t={t} pageContext={pageContext}>
        <PageContentWrapper>
          <Text>{set || "No properties"}. Pages: {(layoutUses[set] || ["none"]).join(", ")}</Text>
        </PageContentWrapper>
      </Layout>
    );
  },
};

export const Base = {};

export const Phone = { ...onPhone };

export const WithoutHeader = { args: { headerIsDisabled: true } };

export const Landing = { args: { headerIsDisabled: true, isTinyFooter: true } };

export const LandingOnPhone = { ...Landing, ...onPhone };

export const ContentOnly = { args: { headerIsDisabled: true, footerIsDisabled: true } };

export const AdventCalendar = { args: { footerIsDisabled: true, plNewsIsDisabled: true, customBackgroundColor: "#071A34" } };
