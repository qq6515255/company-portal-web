import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = process.cwd()

function extractNginxLocationBlocks(conf: string): Array<{ header: string; body: string }> {
  const blocks: Array<{ header: string; body: string }> = []
  const locationRegex = /^\s*(location\s+[^{]+)\{/gm
  let match: RegExpExecArray | null

  while ((match = locationRegex.exec(conf)) !== null) {
    const header = match[1]!.trim()
    let depth = 1
    let idx = locationRegex.lastIndex
    const start = idx

    while (idx < conf.length && depth > 0) {
      const ch = conf[idx]
      if (ch === '{') depth++
      else if (ch === '}') depth--
      idx++
    }

    const body = conf.slice(start, idx - 1)
    blocks.push({ header, body })
  }

  return blocks
}

describe('Deployment & SEO Configuration Guards (BLK-01, SF-01, SF-02, NIT-01/02)', () => {
  it('enforces try_files $uri $uri/index.html =404 and security headers in every add_header location', () => {
    const nginxConf = readFileSync(
      resolve(ROOT, 'deploy/nginx-company-portal-v2.conf'),
      'utf-8'
    )

    // BLK-01: canonical extensionless routes resolve directly to $uri/index.html with HTTP 200 (zero 301)
    expect(nginxConf).toContain('try_files $uri $uri/index.html =404;')
    expect(nginxConf).not.toContain('try_files $uri $uri/ =404;')

    // Core routing & isolation invariants
    expect(nginxConf).toContain('error_page 404 /404.html;')
    expect(nginxConf).toContain('location = /api/public/website-inquiry')
    expect(nginxConf).toContain('location ^~ /api/')
    expect(nginxConf).toContain('location ^~ /p/')

    // SF-01: every location block that defines add_header must repeat all 3 security headers with `always`
    const locationBlocks = extractNginxLocationBlocks(nginxConf)
    const blocksWithAddHeader = locationBlocks.filter(b => /\badd_header\b/.test(b.body))

    expect(blocksWithAddHeader.length).toBeGreaterThanOrEqual(5)
    const headers = blocksWithAddHeader.map(b => b.header)
    expect(headers).toEqual(
      expect.arrayContaining([
        'location ~* \\.html$',
        'location ^~ /_nuxt/',
        'location ^~ /images/v2/',
        'location = /404.html',
        'location /'
      ])
    )
    const rootLocation = blocksWithAddHeader.find(b => b.header === 'location /')
    expect(rootLocation?.body).toContain('add_header Cache-Control "no-cache" always;')

    const requiredSecurityHeaders = [
      'add_header X-Frame-Options "SAMEORIGIN" always;',
      'add_header X-Content-Type-Options "nosniff" always;',
      'add_header Referrer-Policy "strict-origin-when-cross-origin" always;'
    ]

    for (const block of blocksWithAddHeader) {
      for (const directive of requiredSecurityHeaders) {
        expect(
          block.body,
          `Missing "${directive}" inside "${block.header}"`
        ).toContain(directive)
      }
    }
  })

  it('enforces non-cancelling production concurrency and direct build -> deploy-ecs atomic release in deploy.yml', () => {
    const deployYml = readFileSync(
      resolve(ROOT, '.github/workflows/deploy.yml'),
      'utf-8'
    )

    // SF-02: never cancel an in-progress production deployment
    expect(deployYml).toContain('cancel-in-progress: false')
    expect(deployYml).not.toContain('cancel-in-progress: true')

    // No dead workflow_dispatch input & no blocking deploy-oss job
    expect(deployYml).not.toContain('invalidate_all')
    expect(deployYml).not.toMatch(/^\s*deploy-oss:/m)
    expect(deployYml).not.toContain('NUXT_APP_CDN_URL')

    // Direct build -> deploy-ecs pipeline with atomic symlink switch & legacy-* retention guard
    expect(deployYml).toMatch(/deploy-ecs:[\s\S]*?needs:\s*build\b/)
    expect(deployYml).toContain('NUXT_PUBLIC_AMAP_API_KEY: ${{ secrets.NUXT_PUBLIC_AMAP_API_KEY }}')
    expect(deployYml).toContain(
      'NUXT_PUBLIC_AMAP_SECURITY_JS_CODE: ${{ secrets.NUXT_PUBLIC_AMAP_SECURITY_JS_CODE }}'
    )
    expect(deployYml).toContain('CURRENT_LINK="/var/www/company-portal-current"')
    expect(deployYml).toContain('RELEASES_DIR="/var/www/company-portal-releases"')
    expect(deployYml).toContain('sudo ln -sfn "${RELEASE_PATH}" "${CURRENT_LINK}"')
    expect(deployYml).toContain("grep -v '^legacy-'")
    expect(deployYml).toContain('sudo find "${RELEASE_PATH}" -type d -exec chmod 755 {} \\;')
    expect(deployYml).toContain('sudo find "${RELEASE_PATH}" -type f -exec chmod 644 {} \\;')
    expect(deployYml).toContain('sudo nginx -t')
  })

  it('enforces NIT-01 & NIT-02 hygiene across robots.txt, AppFooter.vue, and package.json', () => {
    const robotsTxt = readFileSync(resolve(ROOT, 'public/robots.txt'), 'utf-8')
    expect(robotsTxt).not.toMatch(/Disallow:\s*\/_nuxt\//)

    const footerVue = readFileSync(resolve(ROOT, 'app/components/AppFooter.vue'), 'utf-8')
    expect(footerVue).toContain('new Date().getFullYear()')
    expect(footerVue).not.toMatch(/const\s+currentYear\s*=\s*2026\b/)

    const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf-8')) as {
      scripts: Record<string, string>
    }
    expect(pkg.scripts['deploy:oss-cdn']).toBeUndefined()
    expect(pkg.scripts['deploy:ecs']).toBeUndefined()
    expect(pkg.scripts.deploy).toBeUndefined()
  })
})
