import React from "react";
import MenuWrapper from "../src/components/menu-wrapper";
import MenuItem from "../src/components/menu-item";
import { onPhone } from "../.storybook/states";

// The frame of the header: logo, menu items, language selector. With all its items: Page frame/Header
export default {
  title: "Navigation/Menu wrapper",
  component: MenuWrapper,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => (
    <MenuWrapper {...args} t={t} locale={pageContext.locale} availableLocales={pageContext.availableLocales}>
      <MenuItem path="/downloads.aspx" menuItemText={t("Download")} isDropdown={false} />
      <MenuItem path="/register.aspx" menuItemText={t("Buy now")} isDropdown={false} />
    </MenuWrapper>
  ),
};

export const Base = {};

export const Phone = { ...onPhone };
