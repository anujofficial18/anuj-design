import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, 'dist')
const serverDir = path.resolve(distDir, 'server')
const templatePath = path.resolve(distDir, 'index.html')
const serverEntryPath = path.resolve(serverDir, 'entry-server.js')

const ROUTES = [
  '/',
  '/project/sarthi-ai',
  '/case-study/sarthi-ai',
  '/sarthi-ai',
  '/project/zet-journey',
  '/project/zet-credit',
  '/project/moneyview-uxr',
  '/project/moneyview-data',
  '/playground',
  '/designs',
]

const template = fs.readFileSync(templatePath, 'utf-8')
const { render } = await import(pathToFileURL(serverEntryPath).href)

const rootMarker = '<div id="root"></div>'
if (!template.includes(rootMarker)) {
  throw new Error(`Expected ${rootMarker} in ${templatePath}`)
}

for (const route of ROUTES) {
  const appHtml = render(route)
  const routeHtml = template
    .replace('<html ', () => `<html data-prerendered-path="${route}" `)
    .replace(rootMarker, () => `<div id="root">${appHtml}</div>`)

  const outFile =
    route === '/'
      ? templatePath
      : path.join(distDir, route.slice(1), 'index.html')

  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, routeHtml, 'utf-8')
  console.log(`Pre-rendered ${route} -> ${path.relative(__dirname, outFile)}`)
}

fs.rmSync(serverDir, { recursive: true, force: true })
