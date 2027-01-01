import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Minimal .env / .env.local loader so local `npm run dev` runs /api/* with real MongoDB & Cloudinary
function loadLocalEnv() {
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(__dirname, filename)
    if (!fs.existsSync(filePath)) continue
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/)
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq === -1) continue
      const key = trimmed.slice(0, eq).trim()
      let val = trimmed.slice(eq + 1).trim()
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1)
      }
      if (!(key in process.env) || filename === '.env.local') {
        process.env[key] = val
      }
    }
  }
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      loadLocalEnv()

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) return next()

        try {
          // Reload .env.local edits without restarting Vite
          loadLocalEnv()

          const parsedUrl = new URL(req.url, 'http://localhost')
          const pathname = parsedUrl.pathname.replace(/\/+$/, '')

          let handlerPath = null
          const query = Object.fromEntries(parsedUrl.searchParams.entries())

          const routeMap = {
            '/api/health': './api/health.js',
            '/api/auth': './api/auth.js',
            '/api/letters': './api/letters/index.js',
            '/api/upload': './api/upload.js',
            '/api/subscribers': './api/subscribers.js',
            '/api/categories': './api/categories.js',
            '/api/seed': './api/seed.js',
          }

          if (routeMap[pathname]) {
            handlerPath = routeMap[pathname]
          } else if (pathname.startsWith('/api/letters/')) {
            handlerPath = './api/letters/[id].js'
            query.id = decodeURIComponent(pathname.slice('/api/letters/'.length))
          }

          if (!handlerPath) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: `API route not found: ${pathname}` }))
            return
          }

          req.query = query
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            const raw = await readRawBody(req)
            if (raw) {
              try {
                req.body = JSON.parse(raw)
              } catch {
                req.body = raw
              }
            } else {
              req.body = {}
            }
          }

          const wrappedRes = {
            status(code) {
              res.statusCode = code
              return wrappedRes
            },
            json(payload) {
              if (!res.headersSent) {
                res.setHeader('Content-Type', 'application/json')
              }
              res.end(JSON.stringify(payload))
              return wrappedRes
            },
            send(payload) {
              res.end(payload)
              return wrappedRes
            },
            setHeader(k, v) {
              res.setHeader(k, v)
              return wrappedRes
            },
          }

          const absHandler = path.resolve(__dirname, handlerPath)
          const mod = await import(pathToFileURL(absHandler).href)
          await mod.default(req, wrappedRes)
        } catch (err) {
          console.error('[local-api]', err)
          if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
          }
          res.end(JSON.stringify({ error: err?.message || 'Internal server error' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), localApiPlugin()],
})
