import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Chamada, PageTop } from '../components/Layout'
import { services } from '../config/services'

export default function Services() {
  const { hash } = useLocation()
  const go = useNavigate()
  const box = useRef<HTMLDivElement>(null)
  const i = Math.max(0, services.findIndex((s) => '#' + s.id === hash))
  const s = services[i]
  const pick = (k: number) => go({ hash: services[k].id }, { replace: true, state: { stay: true } })

  // Vindo de um link com âncora, leva direto às abas
  const arrived = useRef(!!hash)
  useEffect(() => {
    if (arrived.current) box.current?.scrollIntoView()
  }, [])

  const keys = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const k = (i + d + services.length) % services.length
    pick(k)
    document.getElementById('aba-' + services[k].id)?.focus()
  }

  return (
    <>
      <PageTop title="Serviços">Contrate uma etapa ou o pacote completo. Em cada serviço, você sabe desde o início o que vai receber.</PageTop>
      <section ref={box} className="wrap band grid scroll-mt-20 gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <label className="block lg:hidden">
          <span className="mb-2 block font-semibold">Escolha o serviço</span>
          <select value={s.id} onChange={(e) => pick(services.findIndex((x) => x.id === e.target.value))} className="min-h-12 w-full border border-navy bg-white px-3 text-base font-medium">
            {services.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
        <div role="tablist" aria-label="Serviços" aria-orientation="vertical" onKeyDown={keys} className="hidden self-start border-t border-line lg:block">
          {services.map((x, k) => (
            <button key={x.id} id={'aba-' + x.id} role="tab" aria-selected={k === i} aria-controls="painel" tabIndex={k === i ? 0 : -1} onClick={() => pick(k)} className="tab">{x.name}</button>
          ))}
        </div>
        <div id="painel" role="tabpanel" aria-labelledby={'aba-' + s.id} key={s.id} className="swap lg:min-h-[36rem]">
          <h2>{s.name}</h2>
          <p className="lead mt-4">{s.intro}</p>
          <h3 className="mt-10">O que você recebe</h3>
          <ul className="rows mt-4">{s.gets.map((g) => <li key={g} className="py-3.5">{g}</li>)}</ul>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[.95rem] text-slate">{s.note}</p>
            <Link to={`/contato?servico=${s.id}`} className="btn btn-full shrink-0">Pedir proposta deste serviço</Link>
          </div>
        </div>
      </section>
      <Chamada />
    </>
  )
}
