import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { test } from 'node:test'

const text = async (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

const PAPER_DOIS = [
  '10.5281/zenodo.24189855',
  '10.5281/zenodo.22092356',
  '10.5281/zenodo.24189826',
  '10.5281/zenodo.24405606',
  '10.5281/zenodo.25083194',
]

test('the cinematic has eight complete, unique, statically rendered chapters', async () => {
  const [html, source, controller, styles] = await Promise.all([
    text('index.html'),
    text('src/scenes.js'),
    text('src/main.js'),
    text('src/style.css'),
  ])
  const ids = [...source.matchAll(/\n\s+id: '([^']+)'/g)].map((match) => match[1])
  const renderedIds = [...html.matchAll(/<section class="chapter [^"]+" id="([^"]+)"/g)].map((match) => match[1])
  assert.deepEqual(ids, ['forge', 'boundary', 'userland', 'authority', 'world-model', 'evidence', 'inputs', 'horizon'])
  assert.deepEqual(renderedIds, ids)
  assert.equal(new Set(ids).size, 8)
  assert.equal((source.match(/\n\s+video: '/g) ?? []).length, 8)
  assert.equal((source.match(/\n\s+poster: '/g) ?? []).length, 8)
  assert.equal((source.match(/\n\s+scroll: /g) ?? []).length, 8)
  assert.equal((html.match(/class="scene-media(?: is-active)?"/g) ?? []).length, 8)
  assert.match(html, /<h1 id="title-forge">FerrumOS: an agentic OS, forged from the kernel up\.<\/h1>/)
  assert.match(html, /<noscript><p class="noscript-notice">/)
  assert.doesNotMatch(html, /<footer>/)
  assert.doesNotMatch(html, /progress-rail/)
  assert.doesNotMatch(controller, /progressFill|progressCount/)
  assert.doesNotMatch(html, /id="app"/)
  assert.doesNotMatch(controller, /\.innerHTML\s*=/)
  assert.match(controller, /chapterMetrics\[index\]\.top - activationOffset/)
  assert.doesNotMatch(controller, /scrollY \/ maxScroll/)
  assert.match(controller, /Math\.max\(segmentStart \+ 1, maxScroll\)/)
  assert.match(controller, /opening\.currentTime >= cap/)
  assert.match(controller, /openingBaseline = Math\.max\(openingBaseline, opening\.currentTime\)/)
  assert.match(controller, /video === media\[0\] \? openingBaseline : 0/)
  assert.match(controller, /if \(!userHasScrolled && Number\.isFinite\(opening\?\.currentTime\)\)/)
  assert.match(controller, /sceneTargets\.set\(opening, 0\)[\s\S]*sceneCurrents\.set\(opening, 0\)[\s\S]*opening\.pause\(\)/)
  assert.doesNotMatch(controller, /URL\.createObjectURL/)
  assert.match(controller, /video\.dataset\.transport = 'byte-range'/)
  assert.match(controller, /window\.addEventListener\('load', scheduleOpeningMotion/)
  assert.match(controller, /window\.setTimeout\(\(\) =>/)
  assert.match(controller, /ensureAdjacentSources\(activeIndex\)/)
  assert.doesNotMatch(controller, /ensureAdjacentSources\(0\)/)
  assert.match(controller, /localProgress >= 0\.35[\s\S]*loadSceneSource\(nextIndex, 'auto'\)/)
  assert.match(html, /rel="preload" as="font" type="font\/woff2" href="\/fonts\/manrope-latin\.woff2" crossorigin/)
  assert.match(controller, /pendingSeeks\.set/)
  assert.match(controller, /smooth\(\(localProgress - 0\.78\) \/ 0\.22\)/)
  assert.match(controller, /updateCopyStage\(index, localProgress\)/)
  assert.match(controller, /classList\.toggle\('is-enhanced', enhancedMotion\(\)\)/)
  assert.match(controller, /if \(!enhancedMotion\(\)\)/)
  assert.match(controller, /coarsePointer\.matches && !widthChanged/)
  assert.match(controller, /querySelector\('source'\)\?\.dataset\.src/)
  assert.match(controller, /video\.dataset\.poster/)
  assert.match(controller, /event\.key !== 'Escape'/)
  assert.match(controller, /Static scene markup is out of sync/)
  assert.match(styles, /(?:^|\n)\.chapter__copy\s*{[^}]*transform:\s*translateY\(0\);[^}]*opacity:\s*1/s)
  assert.match(styles, /\.is-enhanced \.chapter__copy\s*{[^}]*position:\s*fixed;[^}]*opacity:\s*var\(--copy-opacity, 0\)/s)
  assert.match(styles, /@keyframes camera-breathe/)
  assert.match(styles, /overflow-x:\s*clip/)
  assert.match(styles, /@media \(max-width: 900px\)[\s\S]*?\.chapter__copy[\s\S]*?width:\s*auto;[\s\S]*?max-width:\s*none;/)
})

test('the landing page exposes semantic and agent-readable evidence', async () => {
  const [html, proofHtml, researchHtml, llms, llmsFull, proof, capabilities, benchmarks, releases, docsCatalog, apiCatalog, sitemap] = await Promise.all([
    text('index.html'),
    text('proof.html'),
    text('research.html'),
    text('public/llms.txt'),
    text('public/llms-full.txt'),
    text('public/proof.md'),
    text('public/capabilities.json'),
    text('public/benchmarks.json'),
    text('public/releases.json'),
    text('public/.well-known/ferrumos-docs.json'),
    text('public/.well-known/api-catalog.json'),
    text('public/sitemap.xml'),
  ])

  assert.match(html, /SoftwareApplication/)
  assert.match(html, /"@type": "WebSite"/)
  assert.match(html, /"dateModified": "2026-12-17"/)
  assert.match(html, /"sameAs": \[/)
  assert.match(html, /Skip to the FerrumOS journey/)
  for (const page of [html, proofHtml, researchHtml, await text('faq.html')]) {
    assert.doesNotMatch(page, /fonts\.(?:googleapis|gstatic)\.com/)
    assert.doesNotMatch(page, /href="\/(?:proof|research)\.html"/)
    const jsonLd = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    assert.ok(jsonLd.length >= 1)
    jsonLd.forEach((match) => assert.doesNotThrow(() => JSON.parse(match[1])))
  }
  assert.match(proofHtml, /"@type": "TechArticle"/)
  assert.match(researchHtml, /"@type": "ScholarlyArticle"/)
  assert.match(proofHtml, /Evidence center \/ current main/)
  const sourceCommit = JSON.parse(capabilities).source.commit
  assert.ok(proofHtml.includes(`Source ${sourceCommit}`))
  assert.ok(proofHtml.includes(`"version": "${sourceCommit}"`))
  for (const doi of PAPER_DOIS) {
    assert.ok(researchHtml.includes(`href="https://doi.org/${doi}"`), `research page links ${doi}`)
    assert.ok(researchHtml.includes(`"@id": "https://doi.org/${doi}"`), `research page describes ${doi} in JSON-LD`)
    assert.ok(html.includes(`"@id": "https://doi.org/${doi}"`), `homepage references ${doi}`)
    assert.ok(llms.includes(`https://doi.org/${doi}`), `llms.txt lists ${doi}`)
  }
  assert.match(researchHtml, /id="papers"/)
  assert.match(html, /href="\/research#papers">Read the papers/)
  assert.match(html, /"sameAs": \[\s*"https:\/\/orcid\.org\/0009-0009-1434-7148"/)
  assert.match(llms, /no live-EEG accuracy or medical claim/i)
  assert.match(llmsFull, /0\.2 percentage-point difference does not establish a material JEPA safety advantage/i)
  assert.match(llmsFull, /Distinguish the v0\.2\.0 tagged release from later main commits/i)
  assert.match(proof, /simple baseline result/i)
  assert.match(sitemap, /<loc>https:\/\/ferrum-os\.vercel\.app\/faq<\/loc><lastmod>2026-12-17<\/lastmod>/)

  const capabilityData = JSON.parse(capabilities)
  assert.equal(capabilityData.schemaVersion, 2)
  assert.equal(capabilityData.counts.canonicalExecutableOperations, 41)
  assert.equal(capabilityData.counts.kernelSyscalls, 68)
  assert.equal(capabilityData.counts.modelAdvertisedOperations, 37)
  assert.equal(capabilityData.safety.learnedAllowGrantsAuthority, false)
  assert.equal(capabilityData.actions.length, 41)
  assert.deepEqual(
    [...new Set(capabilityData.actions.map((action) => action.permission_tier_name))].sort(),
    ['destructive', 'modify', 'network', 'observe', 'safe'],
  )
  assert.match(capabilityData.source.commit, /^[0-9a-f]{40}$/)
  assert.match(capabilityData.source.sha256, /^[0-9a-f]{64}$/)

  const benchmarkData = JSON.parse(benchmarks)
  assert.equal(benchmarkData.schemaVersion, 2)
  assert.equal(benchmarkData.benchmarks.length, 8)
  assert.equal(benchmarkData.benchmarks[0].value, 0.8140000000000001)
  assert.equal(benchmarkData.benchmarks[0].sampleSize, 500)
  assert.equal(benchmarkData.benchmarks[2].unit, 'microseconds')
  assert.equal(benchmarkData.benchmarks[6].focusedPassed, 101)
  assert.equal(benchmarkData.benchmarks[6].catalogPassed, 81)
  assert.equal(benchmarkData.benchmarks[6].unknownCommandPaths, 0)
  assert.equal(benchmarkData.benchmarks[6].coldRestartPassed, 3)
  assert.equal(benchmarkData.benchmarks[7].contractTestsPassed, 163)
  assert.equal(benchmarkData.benchmarks[7].modelAndDecoderGatesPassed, 91)
  assert.equal(benchmarkData.benchmarks[7].systemChecksPassed, 259)
  assert.equal(benchmarkData.benchmarks[4].falseNegatives, 0)
  assert.equal(benchmarkData.benchmarks[4].runtimeSimulationCaution, true)
  assert.match(benchmarkData.benchmarks[7].boundary, /does not prove/i)
  assert.ok(benchmarkData.globalLimitations.length >= 3)

  const releaseData = JSON.parse(releases)
  assert.equal(releaseData.latestTaggedSoftwareRelease, 'v0.2.0')
  assert.equal(releaseData.development.status, 'at-or-after-v0.2.0')
  assert.equal(JSON.parse(capabilities).releaseVersion, '0.2.0')

  for (const catalog of [JSON.parse(docsCatalog), JSON.parse(apiCatalog)]) {
    assert.equal(catalog.runtimeControl ?? catalog.controlPlane, false)
  }
  assert.ok(JSON.parse(apiCatalog).endpoints.some(({ path }) => path === '/.well-known/ferrumos-docs.json'))
  assert.equal(JSON.parse(docsCatalog).acceptsCommands, false)
})

test('machine endpoints reference local schemas and do not impersonate a runtime agent', async () => {
  const [capabilities, benchmarks, capabilitySchema, benchmarkSchema, openapiSource, apiCatalogSource, configSource] = await Promise.all([
    text('public/capabilities.json'),
    text('public/benchmarks.json'),
    text('public/schemas/capabilities-v2.schema.json'),
    text('public/schemas/benchmarks-v2.schema.json'),
    text('public/openapi.json'),
    text('public/.well-known/api-catalog.json'),
    text('vercel.json'),
  ])
  const capabilityData = JSON.parse(capabilities)
  const benchmarkData = JSON.parse(benchmarks)
  assert.equal(JSON.parse(capabilitySchema).$id, capabilityData.$schema)
  assert.equal(JSON.parse(benchmarkSchema).$id, benchmarkData.$schema)

  const openapi = JSON.parse(openapiSource)
  const apiCatalog = JSON.parse(apiCatalogSource)
  const config = JSON.parse(configSource)
  assert.equal(openapi.openapi, '3.1.0')
  assert.equal(openapi['x-ferrumos-safety'].runtimeControl, false)
  assert.equal(openapi['x-ferrumos-safety'].acceptsCommands, false)
  assert.equal(apiCatalog.canonicalUrl, 'https://ferrum-os.vercel.app/.well-known/api-catalog')
  assert.equal(apiCatalog.openapi, 'https://ferrum-os.vercel.app/openapi.json')
  assert.deepEqual(apiCatalog.allowedMethods, ['GET'])
  assert.deepEqual(config.rewrites, [{
    source: '/.well-known/api-catalog',
    destination: '/.well-known/api-catalog.json',
  }])
  for (const path of Object.values(openapi.paths)) {
    assert.deepEqual(Object.keys(path), ['get'])
  }
  assert.equal(Object.hasOwn(openapi.paths, '/api/mcp'), false)
  await assert.rejects(stat(new URL('../public/.well-known/agent-card.json', import.meta.url)), /ENOENT/)
  await assert.rejects(stat(new URL('../public/.well-known/mcp.json', import.meta.url)), /ENOENT/)
})

test('deployment metadata negotiates Markdown and enforces browser safety headers', async () => {
  const [html, proofHtml, researchHtml, faqHtml, markdown, proofMarkdown, researchMarkdown, configSource, middlewareSource] = await Promise.all([
    text('index.html'),
    text('proof.html'),
    text('research.html'),
    text('faq.html'),
    text('public/index.md'),
    text('public/proof.md'),
    text('public/research.md'),
    text('vercel.json'),
    text('middleware.js'),
  ])
  const config = JSON.parse(configSource)
  const { acceptsMarkdown, config: middlewareConfig, MARKDOWN_ROUTES, default: middleware } = await import('../middleware.js')
  assert.deepEqual(middlewareConfig.matcher, ['/', '/proof', '/research', '/faq'])
  assert.deepEqual([...MARKDOWN_ROUTES], [
    ['/', '/index.md'],
    ['/proof', '/proof.md'],
    ['/research', '/research.md'],
    ['/faq', '/faq.md'],
  ])
  assert.equal(acceptsMarkdown('text/markdown'), true)
  assert.equal(acceptsMarkdown('text/html, text/markdown;q=0.8'), true)
  assert.equal(acceptsMarkdown('text/html, text/markdown;q=0'), false)
  assert.equal(acceptsMarkdown('text/html,application/xhtml+xml'), false)

  for (const [route, destination] of MARKDOWN_ROUTES) {
    const markdownResponse = middleware(new Request(`https://ferrum-os.vercel.app${route}`, { headers: { accept: 'text/markdown' } }))
    const htmlResponse = middleware(new Request(`https://ferrum-os.vercel.app${route}`, { headers: { accept: 'text/html' } }))
    assert.equal(markdownResponse.headers.get('x-middleware-rewrite'), `https://ferrum-os.vercel.app${destination}`)
    assert.equal(htmlResponse.headers.get('x-middleware-next'), '1')
  }
  const unknownResponse = middleware(new Request('https://ferrum-os.vercel.app/not-a-page', { headers: { accept: 'text/markdown' } }))
  assert.equal(unknownResponse.headers.get('x-middleware-next'), '1')
  assert.match(middlewareSource, /url\.pathname = destination/)
  assert.match(html, /rel="alternate" type="text\/markdown" href="\/index\.md"/)
  assert.match(proofHtml, /rel="alternate" type="text\/markdown" href="\/proof\.md"/)
  assert.match(researchHtml, /rel="alternate" type="text\/markdown" href="\/research\.md"/)
  assert.match(faqHtml, /rel="alternate" type="text\/markdown" href="\/faq\.md"/)
  assert.match(markdown, /v0\.2\.0 \(17 December 2026\) is the latest tagged software release/i)
  assert.match(proofMarkdown, /simple baseline result/i)
  assert.match(researchMarkdown, /learned forecast add caution/i)

  for (const route of ['/', '/proof', '/research', '/faq']) {
    const routeHeaders = config.headers.find((entry) => entry.source === route).headers
    const routeHeaderMap = Object.fromEntries(routeHeaders.map(({ key, value }) => [key, value]))
    assert.equal(routeHeaderMap.Vary, 'Accept')
    assert.match(routeHeaderMap.Link, /rel="alternate"; type="text\/markdown"/)
  }

  const globalHeaders = config.headers.find((entry) => entry.source === '/(.*)').headers
  const headerMap = Object.fromEntries(globalHeaders.map(({ key, value }) => [key, value]))
  assert.equal(headerMap['X-Frame-Options'], 'DENY')
  assert.match(headerMap['Content-Security-Policy'], /frame-ancestors 'none'/)
  assert.match(headerMap['Content-Security-Policy'], /media-src 'self' blob:/)
  assert.match(headerMap['Permissions-Policy'], /camera=\(\)/)
})

test('the type system is self-hosted with its license notices', async () => {
  const assets = [
    'public/fonts/ibm-plex-mono-400-latin.woff2',
    'public/fonts/ibm-plex-mono-500-latin.woff2',
    'public/fonts/ibm-plex-mono-600-latin.woff2',
    'public/fonts/manrope-latin.woff2',
    'public/fonts/space-grotesk-latin.woff2',
  ]
  const licenses = [
    'public/fonts/licenses/IBM-Plex-LICENSE.txt',
    'public/fonts/licenses/Manrope-OFL.txt',
    'public/fonts/licenses/Space-Grotesk-OFL.txt',
  ]

  for (const asset of assets) {
    const file = await stat(new URL(`../${asset}`, import.meta.url))
    assert.ok(file.size > 10_000)
  }
  for (const license of licenses) {
    assert.match(await text(license), /SIL OPEN FONT LICENSE Version 1\.1/)
  }

  const socialImage = await stat(new URL('../public/og-ferrumos.jpg', import.meta.url))
  assert.ok(socialImage.size > 50_000 && socialImage.size < 1_000_000)
})

test('evidence pages retain required scientific boundaries and sources', async () => {
  const [proof, research] = await Promise.all([text('proof.html'), text('research.html')])
  for (const page of [proof, research]) {
    assert.match(page, /doi\.org\/10\.5281\/zenodo\./)
    assert.match(page, /Claim boundary/i)
    assert.match(page, /FerrumOS/)
  }
  assert.match(proof, /81\.4%/)
  assert.match(proof, /81\.2%/)
  assert.match(research, /No live participant or live-EEG accuracy has been measured/i)
})

test('generated scenes ship as playable, bounded media with lossless handoffs', async () => {
  for (const scene of ['01', '02', '03', '04', '05', '06', '07', '08']) {
    const media = await stat(new URL(`../public/media/scene-${scene}.mp4`, import.meta.url))
    assert.ok(media.size > 500_000 && media.size < 10_000_000)
  }

  for (const poster of [
    'scene-01-opening.png',
    'scene-02.png',
    'scene-03.png',
    'scene-04.png',
    'scene-05.png',
    'scene-06.png',
    'scene-07.png',
    'scene-08.png',
  ]) {
    const image = await stat(new URL(`../public/posters/${poster}`, import.meta.url))
    assert.ok(image.size > 500_000)
  }

  for (const poster of [
    'scene-01-opening.webp',
    'scene-02.webp',
    'scene-03.webp',
    'scene-04.webp',
    'scene-05.webp',
    'scene-06.webp',
    'scene-07.webp',
    'scene-08.webp',
  ]) {
    const image = await stat(new URL(`../public/posters-webp/${poster}`, import.meta.url))
    assert.ok(image.size > 50_000 && image.size < 1_000_000)
  }
})

test('the FAQ answers identity questions and its structured data matches the visible text', async () => {
  const [faqHtml, faqMarkdown, identity, llms, robots] = await Promise.all([
    text('faq.html'),
    text('public/faq.md'),
    text('public/what-is-ferrumos.md'),
    text('public/llms.txt'),
    text('public/robots.txt'),
  ])
  const ld = JSON.parse(faqHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  const faq = ld['@graph'].find((node) => node['@type'] === 'FAQPage')
  const visible = [...faqHtml.matchAll(/<article class="faq-item" id="q\d+">\s*<h3>([^<]+)<\/h3>/g)].map((match) => match[1].replaceAll('&#x27;', "'"))
  assert.deepEqual(faq.mainEntity.map((question) => question.name), visible)
  assert.ok(visible.length >= 10)
  assert.match(faqHtml, /<h1>What is FerrumOS\?<\/h1>/)
  for (const page of [faqHtml, faqMarkdown, identity, llms]) {
    assert.match(page, /Ferrum Health/)
    assert.match(page, /getferrum\.com/)
    assert.match(page, /ferrumos\.com/)
  }
  for (const doi of PAPER_DOIS) assert.ok(identity.includes(doi))
  assert.match(robots, /User-agent: OAI-SearchBot/)
  assert.match(robots, /User-agent: PerplexityBot/)
  assert.match(robots, /Sitemap: https:\/\/ferrum-os\.vercel\.app\/sitemap\.xml/)
  assert.doesNotMatch(robots, /Disallow/)
})

test('new findability copy avoids em dashes and names no unpublished or embargoed work', async () => {
  const files = ['faq.html', 'public/faq.md', 'public/what-is-ferrumos.md', 'public/llms.txt', 'public/index.md', 'public/research.md', 'public/llms-full.txt', 'research.html', 'index.html']
  for (const file of files) {
    const content = await text(file)
    assert.doesNotMatch(content, /Thresholds That Travel|Thresholds in the Wild|Robotarium|Stella|24123217|24035417/i, file)
  }
  for (const file of ['faq.html', 'public/faq.md', 'public/what-is-ferrumos.md', 'public/llms.txt', 'index.html', 'proof.html', 'research.html', 'src/scenes.js', 'public/proof.md', 'public/research.md', 'public/index.md', 'public/llms-full.txt', 'public/changelog.md']) {
    assert.doesNotMatch(await text(file), /\u2014/, file)
  }
})

test('pages carry no superseded evidence values', async () => {
  const files = ['index.html', 'proof.html', 'research.html', 'faq.html', 'src/scenes.js', 'public/index.md', 'public/proof.md', 'public/research.md', 'public/faq.md', 'public/what-is-ferrumos.md', 'public/llms.txt', 'public/llms-full.txt', 'public/changelog.md']
  for (const file of files) {
    const content = await text(file)
    assert.doesNotMatch(content, /152 ?\/ ?152|32 ?\/ ?32|61 syscalls|61-call|61-syscall|numbered 0(?:\u2013| to | through )60|permanently shadow-only|99\.44%|c92056d/i, file)
  }
})

test('the evidence page states the counts of its own snapshot', async () => {
  const [proofHtml, proofMarkdown, capabilities, benchmarks] = await Promise.all([
    text('proof.html'),
    text('public/proof.md'),
    text('public/capabilities.json'),
    text('public/benchmarks.json'),
  ])
  const counts = JSON.parse(capabilities).counts
  const byId = Object.fromEntries(JSON.parse(benchmarks).benchmarks.map((entry) => [entry.id, entry]))
  const card = (title) => proofHtml.match(new RegExp(`<h3>${title}</h3><span class="metric">([^<]+)</span>`))?.[1]
  assert.equal(card('Executable operations'), String(counts.canonicalExecutableOperations))
  assert.equal(card('Kernel syscalls'), String(counts.kernelSyscalls))
  assert.ok(proofHtml.includes(`spans numbers 0 to ${counts.kernelSyscalls - 1}`))
  assert.equal(card('Permission tiers'), String(counts.permissionTiers))
  const cyber = byId['cyber-physical-software-regression']
  assert.equal(card('Cyber-physical contracts'), `${cyber.contractTestsPassed} / ${cyber.contractTestsPassed + cyber.contractTestsFailed}`)
  assert.equal(card('Model &amp; decoder gates'), `${cyber.modelAndDecoderGatesPassed} / ${cyber.modelAndDecoderGatesPassed + cyber.modelAndDecoderGatesFailed}`)
  assert.equal(card('Build &amp; QEMU checks'), `${cyber.systemChecksPassed} / ${cyber.systemChecksPassed + cyber.systemChecksFailed}`)
  const qemu = byId['qemu-command-audit']
  assert.equal(card('QEMU command audit'), `${qemu.focusedPassed} / ${qemu.focusedCases}`)
  assert.ok(proofHtml.includes(qemu.osSourceCommit), 'proof page names the audited OS commit')
  for (const page of [proofHtml, proofMarkdown]) {
    assert.ok(page.includes(`${counts.kernelSyscalls} kernel syscalls`) || page.includes(`<span class="metric">${counts.kernelSyscalls}</span>`))
    assert.ok(page.includes(`${cyber.contractTestsPassed}`))
  }
  const physical = byId['physical-jepa-simulator']
  assert.ok(proofHtml.includes(`${physical.falseNegatives} FN, ${physical.falsePositives} FP`))
})
