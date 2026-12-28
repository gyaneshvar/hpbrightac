import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGE_TITLES, PAGE_DESCRIPTIONS } from './src/data/pageMeta.js'

const SITE_URL = 'https://www.hpbrightacademy.in'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const replaceTag = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`routePages: ${pattern} not found in index.html`)
  return html.replace(pattern, (match, before, after) => before + value + after)
}

const routeJsonLd = (json, url, title, description) => {
  const data = JSON.parse(json)
  const page = data['@graph'].find((node) => node['@id'].endsWith('#webpage'))
  const breadcrumb = data['@graph'].find((node) => node['@id'].endsWith('#breadcrumb'))
  if (!page || !breadcrumb) throw new Error('routePages: WebPage or breadcrumb missing in JSON-LD')

  breadcrumb['@id'] = `${url}#breadcrumb`
  breadcrumb.itemListElement.push({ '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url })
  Object.assign(page, { '@id': `${url}#webpage`, url, name: title, description })
  page.breadcrumb = { '@id': breadcrumb['@id'] }
  page.potentialAction = [{ '@type': 'ReadAction', target: [url] }]

  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c')
}

const routeHtml = (html, route) => {
  const url = SITE_URL + route
  const title = PAGE_TITLES[route]
  const description = PAGE_DESCRIPTIONS[route]

  const tags = [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(<meta name="description" content=")[^"]*(")/, description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<link rel="alternate" hreflang="en-IN" href=")[^"]*(")/, url],
    [/(<link rel="alternate" hreflang="hi-IN" href=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, title],
    [/(<meta property="og:description" content=")[^"]*(")/, description],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta name="twitter:title" content=")[^"]*(")/, title],
    [/(<meta name="twitter:description" content=")[^"]*(")/, description],
  ]
  const page = tags.reduce((result, [pattern, value]) => replaceTag(result, pattern, escapeHtml(value)), html)

  const jsonLd = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/
  if (!jsonLd.test(page)) throw new Error('routePages: JSON-LD not found in index.html')
  return page.replace(jsonLd, (match, open, json, close) => open + routeJsonLd(json, url, title, description) + close)
}

// GitHub Pages serves about.html for /about with status 200
const routePages = () => ({
  name: 'route-pages',
  apply: 'build',
  enforce: 'post',
  generateBundle(options, bundle) {
    const html = String(bundle['index.html'].source)
    for (const route of Object.keys(PAGE_DESCRIPTIONS)) {
      this.emitFile({ type: 'asset', fileName: `${route.slice(1)}.html`, source: routeHtml(html, route) })
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routePages()],
  base: '/', // Changed from '/hpbrightac/' for custom domain
  build: {
    outDir: 'dist',
  },
})
