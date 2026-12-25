import React from "react";
import Head from "next/head";

// Analytics and affiliate scripts of every page: Avangate affiliate check, gtag, Google Tag Manager,
// Bing UET, Impact cookie. Their text and order are part of the tracking setup: do not reformat them.
// The text of a script goes through dangerouslySetInnerHTML: as a child React would write "&&" as "&amp;&amp;".
const AnalyticsScripts = () => (
                <Head>
                    <script src="https://secure.avangate.com/content/check_affiliate_v2.js"></script>
                    <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'UA-1338774-7');
            ` }} />

                    <script dangerouslySetInnerHTML={{ __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WMB2TZX');
            ` }} />

                    <script dangerouslySetInnerHTML={{ __html: `
            (function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],
            f=function(){var o={ti:"4024645"};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")}
            ,n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function()
            {var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)}
            ,i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})
            (window,document,"script","//bat.bing.com/bat.js","uetq");
            ` }} />

                    <script src="/impact-write-cookie.js" type="text/javascript"/>
                </Head>
);

export default AnalyticsScripts;
