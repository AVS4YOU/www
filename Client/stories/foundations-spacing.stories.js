import React from "react";
import { TokenTable } from "./token-table";
import styles from "./foundations.module.scss";

export default { title: "Foundations/Spacing" };

export const Spacing = {
  render: () => <TokenTable kinds={["spacing"]} note="The bars have the real size. Literal paddings and margins of the old pages are not counted." sample={({ value }) => <div className={styles.bar} style={{ width: value }} />} />,
};
