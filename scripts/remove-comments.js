const fs = require('fs')
const path = require('path')
const strip = require('strip-comments')

const ROOT = process.cwd()
const BACKUP_DIR = path.join(ROOT, 'backups')
const EXTS = ['.js', '.jsx', '.ts', '.tsx', '.css', '.scss', '.html']

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

function walk(dir, cb) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    const rel = path.relative(ROOT, full)
    if (rel.split(path.sep).includes('node_modules')) continue
    if (rel.split(path.sep).includes('backups')) continue
    if (rel.startsWith('.git')) continue
    if (e.isDirectory()) walk(full, cb)
    else cb(full, rel)
  }
}

function languageForExt(ext) {
  if (ext === '.css' || ext === '.scss') return 'css'
  if (ext === '.html') return 'html'
  return 'js'
}

ensureDir(BACKUP_DIR)
const changed = []

walk(ROOT, (full, rel) => {
  const ext = path.extname(full).toLowerCase()
  if (!EXTS.includes(ext)) return
  try {
    const src = fs.readFileSync(full, 'utf8')
    const stripped = strip(src, { language: languageForExt(ext) })
    if (stripped !== src) {
      const backupPath = path.join(BACKUP_DIR, rel)
      ensureDir(path.dirname(backupPath))
      fs.copyFileSync(full, backupPath)
      fs.writeFileSync(full, stripped, 'utf8')
      changed.push(rel.replace(/\\/g, '/'))
    }
  } catch (err) {
    console.error('Error processing', rel, err && err.message)
  }
})

if (changed.length === 0) {
  console.log('No comments removed — no files changed.')
} else {
  console.log('Removed comments from files:')
  for (const f of changed) console.log(f)
  console.log('\nBackups written to backups/ with the same paths.')
}
