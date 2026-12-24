import React from "react";
import ScrollArea from "../src/components/scroll-area";
import Button from "../src/components/button";

export default { title: "Base/Scroll area", component: ScrollArea };

// A click on the button scrolls to the block below
export const AroundButton = {
  args: { to: "choose-program__info", spy: true, smooth: true, offset: 0, duration: 700 },
  render: (args, { t }) => (
    <>
      <ScrollArea {...args}><Button>{t("Learn more")}</Button></ScrollArea>
      <div style={{ height: "150vh" }} />
      <div id="choose-program__info" style={{ height: "100vh" }}>{t("Overview")}</div>
    </>
  ),
};
