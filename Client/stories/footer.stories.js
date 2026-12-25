import React from "react";
import Footer from "../src/components/footer";
import { TinyFooter } from "../src/components/footer/tinyFooter";
import { onPhone } from "../.storybook/states";

export default {
  title: "Page frame/Footer",
  component: Footer,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => <Footer t={t} locale={pageContext.locale} />,
};

export const Base = {};

export const Phone = { ...onPhone };

// The footer of the landing pages
export const Tiny = { render: (args, { t }) => <TinyFooter {...args} t={t} /> };

export const TinyWithoutLine = { ...Tiny, args: { hideLine: true } };

export const TinyOnPhone = { ...Tiny, ...onPhone };
