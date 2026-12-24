import React from "react";
import { TokenTable } from "./token-table";
import tokens from "../src/styles/tokens";

const STYLE_OF = { "font-family": "fontFamily", "font-size": "fontSize", "font-weight": "fontWeight" };

export default { title: "Foundations/Typography" };

// On a title of the site: the globe in the toolbar shows it in German, Japanese and the other languages
export const Typography = {
  render: (args, { t }) => (
    <TokenTable
      kinds={["font-family", "font-weight", "font-size"]}
      note="The size properties of Text and Button are numbers and are not counted."
      sample={({ kind, value }) => <div style={{ fontSize: tokens.fontSize22, lineHeight: 1.3, [STYLE_OF[kind]]: value }}>{t("Work with all key formats and HD videos")}</div>}
    />
  ),
};
