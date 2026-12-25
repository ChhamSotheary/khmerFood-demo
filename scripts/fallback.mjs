import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const indexHtml = await readFile(join(dist, 'index.html'), 'utf8')

await writeFile(join(dist, '404.html'), indexHtml)
await writeFile(join(dist, '.nojekyll'), '')

console.log('GitHub Pages fallback and .nojekyll written to dist/')