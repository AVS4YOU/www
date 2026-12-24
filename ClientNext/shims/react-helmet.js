// Stands in for "react-helmet": page-head and analytics-scripts put their tags into <head> with it
import React from "react";
import Head from "next/head";

// Helmet takes onLoad="..." as text; React wants a function there, so such attributes are left out
const asHeadTag = (element, key) => {
  const props = {};
  Object.keys(element.props).forEach(name => {
    if (!(/^on[A-Z]/.test(name) && typeof element.props[name] === "string")) props[name] = element.props[name];
  });
  // Helmet writes the text of an inline <script> or <style> as it is; React would escape "&&" in it
  if ((element.type === "script" || element.type === "style") && props.children != null) {
    const text = React.Children.toArray(props.children).join("");
    delete props.children;
    props.dangerouslySetInnerHTML = { __html: text };
  }
  return React.createElement(element.type, { ...props, key });
};

export const Helmet = ({ children }) => {
  // next/head drops a tag whose key it has already seen, and the page has two Helmets (page-head and
  // analytics-scripts): the keys must differ between them
  const id = React.useId();
  return (
    <Head>
      {React.Children.toArray(children)
        .filter(React.isValidElement)
        .map((element, index) => asHeadTag(element, id + "-" + index))}
    </Head>
  );
};
