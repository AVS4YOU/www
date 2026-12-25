import React from "react";

// The row and cell of a <table> that only boxes its content: the browser draws the same without
// them, but React 18 does not accept a link or a heading directly in a <table>.
const SingleCell = ({ children }) => (
    <tbody><tr><td style={{ padding: 0 }}>{children}</td></tr></tbody>
);

export default SingleCell;
