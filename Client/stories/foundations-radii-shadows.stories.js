import React from "react";
import classNames from "classnames";
import { TokenTable } from "./token-table";
import styles from "./foundations.module.scss";

export default { title: "Foundations/Radii and shadows" };

export const RadiiAndShadows = {
  name: "Radii and shadows",
  render: () => (
    <TokenTable
      kinds={["radius", "shadow"]}
      sample={({ kind, value }) => (kind === "radius"
        ? <div className={classNames(styles.box, styles.outlined)} style={{ borderRadius: value }} />
        : <div className={styles.box} style={{ boxShadow: value }} />)}
    />
  ),
};
