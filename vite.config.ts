import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { execSync } from 'node:child_process'

// CI passes APP_VERSION into the Docker build. Locally, use the same
// <tag>.<commits since tag> scheme, plus -dirty for uncommitted changes (e.g. 1.2.3-dirty).
function appVersion(): string {
  if (process.env.APP_VERSION) return process.env.APP_VERSION
  const git = (args: string) =>
    execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  try {
    const tag = git("describe --tags --abbrev=0 --match 'v[0-9]*'")
    const count = git(`rev-list --count ${tag}..HEAD`)
    const dirty = git('status --porcelain') ? '-dirty' : ''
    return `${tag.replace(/^v/, '')}.${count}${dirty}`
  } catch {
    return 'dev'
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(appVersion()),
  },
})
