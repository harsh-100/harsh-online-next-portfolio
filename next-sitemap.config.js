/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://harshagarwal.dev',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
  exclude: ['/server-sitemap.xml'], // Exclude server-side sitemap if any
}
