import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { projects } from './src/data/projects.js'

const canonical = 'https://sameer-ahmed-g-portfolio.vercel.app/'
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function searchablePortfolio() {
  return {
    name: 'searchable-portfolio',
    transformIndexHtml() {
      const works = projects.map(project => ({
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        url: canonical + '#project/' + project.id,
        ...(project.github ? { sameAs: project.github } : {}),
        creator: { '@type': 'Person', name: 'Sameer Ahmed G.' },
      }))
      const list = projects.map(p => `<article><h2>${escape(p.title)}</h2><p>${escape(p.description)}</p>${p.github ? `<a href="${escape(p.github)}">Source repository</a>` : ''}</article>`).join('')
      return [
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify({ '@context': 'https://schema.org', '@graph': works }).replaceAll('<', '\\u003c'), injectTo: 'head' },
        { tag: 'noscript', children: `<main><h1>Sameer Ahmed G.</h1><p>Information Technology student and developer in Chennai, India.</p><a href="/Sameer_Ahmed_G_Resume.pdf">Résumé</a> · <a href="mailto:sameerahmedg666@gmail.com">Email</a>${list}</main>`, injectTo: 'body' },
      ]
    },
  }
}

// The renderer is requested only after the HTML experience mounts.
export default defineConfig({
  plugins: [react(), searchablePortfolio()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'vendor-three'
        },
      },
    },
  },
})
