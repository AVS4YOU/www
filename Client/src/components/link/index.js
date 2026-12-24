import React from "react";
import NextLink from "next/link";
import { PageContext } from '../../context/page-context';

const isOtherSite = to => !to || /^(https?:)?\/\//.test(to);

// A link inside the site. `to` is the address without the locale ("/downloads.aspx"): the locale of the page
// is put before it. `langChange`: `to` has its locale already (the language selector).
// prefetch is off: a page has dozens of links, and Next would load the data of every page they lead to.
function AvsLink({ id, className, to, langChange, children }) {
    return (
        <PageContext.Consumer>
            {(pageContext) => {
                const address = pageContext && !langChange && pageContext.locale !== "en" ? "/" + pageContext.locale + to : to;

                return isOtherSite(address)
                    ? <a id={id} className={className} href={address}>{children}</a>
                    : <NextLink id={id} className={className} href={address} prefetch={false}>{children}</NextLink>;
            }}
        </PageContext.Consumer>
    )
}

export default AvsLink;
