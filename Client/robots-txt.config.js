// The rules of robots.txt, the one place for them: scripts/build-sitemaps.js writes the file
const { siteUrl } = require('./src/site-url');
const { availableLocales, defaultLocale } = require('./src/locale-list');

const userAgentID = ['Googlebot', 'Yandex', '*'];
// The default locale first (its pages are at the root), then the others by name
const langID = [defaultLocale, ...availableLocales.map(({ value }) => value).filter(value => value !== defaultLocale).sort()];
// '/_next/data' holds the data of the pages as JSON, for clicks inside the site: not pages to list.
// '/_next/static' stays open: a search engine needs the scripts, styles and pictures to draw a page.
const disFolderId = ['/*?', '/_next/data'];
const pageID = [
    '/advent-calendar.aspx',
    '/mov-video-editor.aspx',
    '/powerful-video-maker.aspx',
    '/precise-video-cutting-tools.aspx',
    '/installed.aspx',
    '/summer-sale.aspx',
];

let policeDisallow = [];

policeDisallow.push(...disFolderId);

for(let i = 0; i < langID.length; i++){
    for(let j = 0; j < pageID.length; j++){
        if(i !== 0){
            policeDisallow.push('/' + langID[i] + pageID[j]);
        } else{
            policeDisallow.push(pageID[j]);
        }
    }
}

module.exports = {
    host: siteUrl,
    // the pages and guides index of this site, and the blog (WordPress), which has its own
    sitemap: [`${siteUrl}/sitemap.xml`, `${siteUrl}/blog/sitemap_index.xml`],
    policy: [{ userAgent: userAgentID[2], disallow: [...policeDisallow] }],
};

