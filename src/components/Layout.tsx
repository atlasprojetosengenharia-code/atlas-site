import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, site } from '../config/site'
import { asset, wa } from '../lib'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label={`${site.name}: início`} className="shrink-0">
          <img src={asset('brand/logo-h-navy.png')} alt={site.name} width="1000" height="236" className="h-11 w-auto" />
        </Link>
        <nav id="menu" aria-label="Principal" className={`nav absolute inset-x-0 top-full border-b border-line bg-white px-6 pb-6 pt-2 lg:static lg:flex lg:items-center lg:gap-8 lg:border-0 lg:p-0 ${open ? 'grid' : 'hidden'}`}>
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="justify-self-start">{n.label}</NavLink>
          ))}
          <Link to="/contato" className="btn btn-full mt-4 lg:mt-0 lg:min-h-10">Pedir proposta</Link>
        </nav>
        <button className="-mr-2 flex min-h-11 items-center gap-2 px-2 font-semibold lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Fechar' : 'Menu'} {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="on-navy">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <img src={asset('brand/logo-h-light.png')} alt={site.name} width="1000" height="235" loading="lazy" className="h-12 w-auto" />
          <p className="soft mt-5 max-w-sm text-[.95rem]">Projetos, orçamento e acompanhamento de obras.</p>
        </div>
        <ul className="grid content-start gap-2 text-[.95rem]">
          {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>)}
        </ul>
        <ul className="grid content-start gap-2 text-[.95rem]">
          <li><a className="hover:underline" href={wa()} target="_blank" rel="noopener noreferrer">{site.phone}</a></li>
          <li><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="hover:underline" href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></li>
          <li className="soft">{site.city}</li>
        </ul>
      </div>
      <p className="wrap soft border-t border-white/20 pb-24 pt-5 text-[.85rem] lg:pb-6">
        © {new Date().getFullYear()} {site.legalName}
        {site.cnpj && ` · CNPJ ${site.cnpj}`}
        {site.crea && ` · ${site.crea}`}
        {site.responsible && ` · Resp. técnico: ${site.responsible}`}
      </p>
    </footer>
  )
}

/** Aparece depois da primeira tela; some na página de contato, que já tem o botão. */
export function WhatsAppFixo() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  if (!show || pathname === '/contato') return null
  return <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-full swap fixed bottom-4 right-4 z-30 shadow-lg outline outline-1 outline-white lg:bottom-6 lg:right-6">WhatsApp</a>
}

export const PageTop = ({ title, children }: { title: string; children: string }) => (
  <section className="on-navy">
    <div className="wrap grid gap-6 py-14 lg:grid-cols-2 lg:items-end lg:py-20">
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </div>
  </section>
)

export const Chamada = () => (
  <section className="on-navy">
    <div className="wrap band flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2>Conte em que fase está a sua obra</h2>
        <p className="lead mt-4">Com o serviço, a cidade e o que você já tem em mãos, preparamos a proposta.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to="/contato" className="btn btn-full">Pedir proposta</Link>
        <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-line">Chamar no WhatsApp</a>
      </div>
    </div>
  </section>
)
