import React from "react";
import classNames from "classnames";
import MenuItem from "../src/components/menu-item";
import DropdownElement from "../src/components/dropdown-element";
import styles from "./menu-item.module.scss";

export default {
  title: "Navigation/Menu item",
  component: MenuItem,
  parameters: { outsideMain: true },
  args: { hovered: false },
  render: ({ hovered }, { t }) => (
    <div className={classNames(styles.menu, hovered && styles.hovered)}>
      <MenuItem menuItemText={t("Video software")}>
        <DropdownElement path="/avs-video-editor.aspx" headerText="AVS Video Editor" descriptionText={t("Easily edit and create videos")} />
        <DropdownElement path="/avs-free-video-converter.aspx" headerText="AVS Video Converter" descriptionText={t("Convert all key video formats")} />
      </MenuItem>
      <MenuItem path="/downloads.aspx" menuItemText={t("Download")} isDropdown={false} />
    </div>
  ),
};

export const Base = {};

export const OpenMenu = { args: { hovered: true } };
