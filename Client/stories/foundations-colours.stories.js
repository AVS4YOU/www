import React from "react";
import { TokenTable } from "./token-table";
import styles from "./foundations.module.scss";

export default { title: "Foundations/Colours" };

export const Colours = {
  render: () => <TokenTable kinds={["colour"]} note="Choose by role: the same value may exist as a background and as a text colour." sample={({ value }) => <div className={styles.colour}><div style={{ background: value }} /></div>} />,
};
