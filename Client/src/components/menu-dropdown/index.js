import React from 'react';
import PropTypes from "prop-types";
import classNames from "classnames";
import styles from "./menu-dropdown.module.scss";

const MenuDropdown = ({ submenuOpen = false, children }) => (
    <div className={classNames(styles.menuDropdown, submenuOpen && styles.open, "menu-dropdown")}>
        {children}
    </div>
);

MenuDropdown.propTypes = {
    // the menu of narrow screens: slid in from the right
    submenuOpen: PropTypes.bool
}

export default MenuDropdown;
