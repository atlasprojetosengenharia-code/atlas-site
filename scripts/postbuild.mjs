// GitHub Pages não tem fallback de SPA. Para cada rota geramos um HTML próprio (servicos.html atende /servicos
// com status 200 e título/descrição corretos). 404.html cobre endereços desconhecidos.
// Ao criar uma página nova em src/App.tsx, inclua a rota aqui também.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'

const base = 'https://www.atlasprojetos.eng.br/'
const home = readFileSync('dist/index.html', 'utf8')

const routes = {
  servicos: ['Serviços | Atlas Projetos e Engenharia', 'Cálculo estrutural, projetos arquitetônicos e complementares, orçamentação e administração de obras em Santa Inês – BA e região.'],
  software: ['Calculadora de Contenções | Atlas Projetos e Engenharia', 'Software da Atlas para verificar a estabilidade de contenções a partir de sondagens SPT. Versão pré-alpha para download.'],
  projetos: ['Projetos | Atlas Projetos e Engenharia', 'Conheça projetos de engenharia desenvolvidos pela Atlas Projetos e Engenharia.'],
  contato: ['Contato | Atlas Projetos e Engenharia', 'Solicite um orçamento à Atlas Projetos e Engenharia por WhatsApp, telefone ou e-mail.'],
}

const swap = (html, re, value) => {
  if (!re.test(html)) throw new Error(`postbuild: não encontrei ${re} em index.html`)
  return html.replace(re, (_, a, b) => a + value + b)
}

for (const [route, [title, description]] of Object.entries(routes)) {
  let html = home
  html = swap(html, /(<title>)[^<]*(<\/title>)/, title)
  html = swap(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, description)
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, base + route)
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, base + route)
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title)
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description)
  writeFileSync(`dist/${route}.html`, html)
}

copyFileSync('dist/index.html', 'dist/404.html')

const urls = ['', ...Object.keys(routes)].map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`)
console.log('postbuild: rotas, 404.html, sitemap.xml e robots.txt criados')
