import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createContentLoader, type SiteConfig } from 'vitepress'
import { parseNewsDate } from './theme/newsDate'

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Writes /news/feed.xml (RSS 2.0) from the posts in docs/news, newest first.
 * Runs at the end of a build, so a post is in the feed as soon as the site is
 * deployed. fshost.me reads this feed to list the news.
 */
export async function writeNewsFeed(config: SiteConfig, siteUrl: string): Promise<void> {
  const pages = await createContentLoader('news/*.md').load()

  const posts = pages
    .filter((page) => !/\/news\/?$/.test(page.url))
    .map((page) => ({
      title: String(page.frontmatter.title ?? ''),
      description: String(page.frontmatter.description ?? ''),
      date: parseNewsDate(page.frontmatter.date),
      url: `${siteUrl}${page.url.replace(/\.html$/, '')}`
    }))
    .filter((post) => post.title !== '' && post.date !== null)
    .sort((a, b) => b.date!.getTime() - a.date!.getTime())

  const items = posts.map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.url)}</link>
      <guid isPermaLink="true">${escapeXml(post.url)}</guid>
      <pubDate>${post.date!.toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`)

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FSHOST News</title>
    <link>${siteUrl}/news/</link>
    <description>FSHOST.me announcements, new game server releases and service updates.</description>
    <language>en-gb</language>
    <atom:link href="${siteUrl}/news/feed.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`

  writeFileSync(join(config.outDir, 'news', 'feed.xml'), feed)
}
