import React from "react";
import { fn } from "storybook/test";
import Cookies from "universal-cookie";
import { BlackFriday } from "../src/components/black-friday";
import { SECTORS } from "../src/components/black-friday/prizes";
import { onTablet } from "../.storybook/states";

// A visitor who has spun the wheel today sees the same prize again
const won = kind => ({ beforeEach: () => new Cookies().set("bfWheel2026", SECTORS.find(sector => sector.kind === kind).id, { path: "/" }) });

export default {
  title: "Campaigns/Black Friday wheel",
  component: BlackFriday,
  parameters: { layout: "fullscreen" },
  args: { onCloseBanner: fn() },
  render: (args, { t, pageContext }) => <BlackFriday {...args} t={t} locale={pageContext.locale} />,
};

export const Start = {};

export const StartOnTablet = { ...onTablet };

export const PercentWon = won("percent");

export const DollarsWon = won("dollar");

export const MysteryBoxWon = won("mystery");
