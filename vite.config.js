import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Writes the names of the built scripts and styles into sw.js, so the installed app keeps every page for offline use.
// It also changes sw.js on each release, which is what makes phones pick the release up.
function offlineFiles() {
  let outDir
  return {
    name: 'offline-files',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle(_, bundle) {
      const files = Object.keys(bundle).filter((name) => /\.(js|css)$/.test(name)).sort().map((name) => `/${name}`)
      const path = join(outDir, 'sw.js')
      const worker = readFileSync(path, 'utf8')
      if (!worker.includes('const FILES = []')) throw new Error('sw.js has no FILES list to fill in')
      writeFileSync(path, worker.replace('const FILES = []', `const FILES = ${JSON.stringify(files)}`))
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), offlineFiles()],
})
