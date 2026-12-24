import React from "react";
import classNames from "classnames";
import MenuItem from "../src/components/menu-item";
import DropdownElement from "../src/components/dropdown-element";
import styles from "./menu-item.module.scss";

export default {
  title: "Components/Menu Item",
  args: {
    hovered: false,
    menuItemName: "Free software",
    headerText: "AVS Video Editor",
    descriptionText: "Easily edit and create videos",
    menuItemName2: "Video software",
  },
  render: ({ hovered, menuItemName, headerText, descriptionText, menuItemName2 }) => (
    <div className={classNames(styles.menu, hovered && styles.hovered)}>
      <MenuItem menuItemText={menuItemName}>
        <DropdownElement path="/" headerText={headerText} descriptionText={descriptionText} />
      </MenuItem>
      <MenuItem menuItemText={menuItemName2}></MenuItem>
    </div>
  ),
};

export const Base = { name: "base" };
