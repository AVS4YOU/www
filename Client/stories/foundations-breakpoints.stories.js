import React from "react";
import { largest, TokenTable } from "./token-table";
import styles from "./foundations.module.scss";

const KINDS = ["breakpoint", "container"];
const SAMPLE_WIDTH = 400;

export default { title: "Foundations/Breakpoints and widths" };

export const BreakpointsAndWidths = {
  name: "Breakpoints and widths",
  render: () => (
    <TokenTable
      kinds={KINDS}
      note="One scale for all bars: the widest token takes the whole column."
      sample={({ value }) => <div style={{ width: SAMPLE_WIDTH }}><div className={styles.bar} style={{ width: `${(parseFloat(value) / largest(KINDS)) * 100}%` }} /></div>}
    />
  ),
};
