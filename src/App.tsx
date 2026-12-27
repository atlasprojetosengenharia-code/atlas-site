import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Navbar, WhatsAppFixo } from './components/Layout'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Software from './pages/Software'

const titles: Record<string, string> = {
  '/': 'Atlas Projetos e Engenharia | Projetos, orçamento e obras',
  '/servicos': 'Serviços | Atlas Projetos e Engenharia',
  '/software': 'Calculadora de Contenções | Atlas Projetos e Engenharia',
  '/projetos': 'Projetos | Atlas Projetos e Engenharia',
  '/contato': 'Contato | Atlas Projetos e Engenharia',
}

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = titles[pathname] ?? titles['/']
    if (!hash) window.scrollTo(0, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <>
      <a href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-navy focus:p-3 focus:text-white">Ir para o conteúdo</a>
      <Navbar />
      <main id="conteudo" tabIndex={-1} key={pathname} className="outline-none">
        <Routes>
          <Route path="/servicos" element={<Services />} />
          <Route path="/software" element={<Software />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFixo />
    </>
  )
}
