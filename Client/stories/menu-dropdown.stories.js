import React from "react";
import MenuDropdown from "../src/components/menu-dropdown";
import DropdownElement from "../src/components/dropdown-element";
import { onPhone } from "../.storybook/states";

// On a wide screen a menu item shows it under the mouse (Navigation/Menu item); on a narrow one it slides in
export default {
  title: "Navigation/Menu dropdown",
  component: MenuDropdown,
  parameters: { outsideMain: true },
  args: { submenuOpen: true },
  render: (args, { t }) => (
    <MenuDropdown {...args}>
      <DropdownElement path="/avs-audio-editor.aspx" headerText="AVS Audio Editor" descriptionText={t("Easily edit and create audio")} />
      <DropdownElement path="/avs-free-audio-converter.aspx" headerText="AVS Audio Converter" descriptionText={t("Convert all popular audio formats")} />
    </MenuDropdown>
  ),
};

export const OpenOnPhone = { ...onPhone };
