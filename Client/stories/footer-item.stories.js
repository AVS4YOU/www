import React from "react";
import { userEvent } from "storybook/test";
import FooterItem from "../src/components/footer-item";
import Link from "../src/components/link";
import Text from "../src/components/text";
import styles from "../src/components/footer/footer.module.scss";
import { onPhone } from "../.storybook/states";

export default {
  title: "Navigation/Footer item",
  component: FooterItem,
  parameters: { outsideMain: true },
  decorators: [Story => <footer className={styles.footer}><Story /></footer>],
  render: (args, { t }) => (
    <FooterItem header={t("Partnership")}>
      <Link to="/affiliates.aspx"><Text className="footer-link-text">{t("Affiliates")}</Text></Link>
      <Link to="/partners.aspx"><Text className="footer-link-text">{t("Resellers")}</Text></Link>
      <Link to="/education.aspx"><Text className="footer-link-text">{t("Education")}</Text></Link>
    </FooterItem>
  ),
};

export const Base = {};

export const ClosedOnPhone = { ...onPhone };

export const OpenOnPhone = { ...onPhone, play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".footerHeader")) };
