// The site address comes from siteMetadata.siteUrl of gatsby-config.js only
const { siteUrl } = require('./gatsby-config').siteMetadata;

const userAgentID = ['Googlebot', 'Yandex', '*'];
const langID = ['en', 'da', 'de', 'es', 'fr', 'it', 'jp', 'ko', 'nl', 'pl', 'pt', 'zh'];
const disFolderId = ['/*?', '/static', '/page-data'];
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

