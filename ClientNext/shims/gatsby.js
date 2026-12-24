// Stands in for the "gatsby" package in the files of ../Client (alias in next.config.js)
import React from "react";
import NextLink from "next/link";

const isLocal = to => to && !/^(https?:)?\/\//.test(to);

// Gatsby: <Link to="/de/downloads.aspx">. An address of another site, or none at all, gives a plain <a>,
// as in Gatsby. prefetch is off: the data of a page carries all texts of its locale (250 KB), and a page
// has dozens of links.
export const Link = ({ to, children, activeClassName, partiallyActive, ...rest }) =>
  isLocal(to)
    ? <NextLink href={to} prefetch={false} {...rest}>{children}</NextLink>
    : <a href={to} {...rest}>{children}</a>;

// The site has no path prefix: a file of static/ is at the root
export const withPrefix = file => "/" + String(file).replace(/^\//, "");

// Only ImageGQL uses these two, and this project replaces ImageGQL as a whole
export const graphql = () => null;
export const StaticQuery = () => null;
