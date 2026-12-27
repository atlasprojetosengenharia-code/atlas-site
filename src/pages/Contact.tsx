import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageTop } from '../components/Layout'
import { services } from '../config/services'
import { site } from '../config/site'
import { wa } from '../lib'

const fases = ['Ainda é uma ideia', 'Tenho o terreno', 'Tenho projeto de arquitetura', 'Obra em andamento', 'Imóvel já construído']

export default function Contact() {
  const [q] = useSearchParams()
  const [sent, setSent] = useState<{ via: 'email' | 'whatsapp'; href: string } | null>(null)
  const inicial = services.find((s) => s.id === q.get('servico'))?.name ?? ''

  // Sem backend: abre o WhatsApp (ou o e-mail) com a mensagem pronta.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const mail = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'email'
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const body = `Nome: ${d.nome}\nCidade: ${d.cidade}\nServiço: ${d.servico}\nFase: ${d.fase}\n\n${d.mensagem}`
    const href = mail ? `mailto:${site.email}?subject=${encodeURIComponent('Pedido pelo site: ' + d.servico)}&body=${encodeURIComponent(body)}` : wa(`Olá! Vim pelo site da Atlas.\n\n${body}`)
    if (mail) window.location.href = href
    else window.open(href, '_blank', 'noopener')
    setSent({ via: mail ? 'email' : 'whatsapp', href })
  }

  return (
    <>
      <PageTop title="Peça uma proposta">Diga o serviço, a cidade e a fase em que a obra ou o imóvel está. Arquivos podem ser enviados depois, na conversa.</PageTop>
      <section className="wrap band grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <dl className="grid content-start gap-7">
          <div><dt className="text-slate">WhatsApp</dt><dd className="mt-1 text-xl font-semibold"><a className="txt" href={wa()} target="_blank" rel="noopener noreferrer">{site.phone}</a></dd></div>
          <div><dt className="text-slate">E-mail</dt><dd className="mt-1 font-semibold"><a className="txt" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt className="text-slate">Instagram</dt><dd className="mt-1 font-semibold"><a className="txt" href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></dd></div>
          <div><dt className="text-slate">Escritório</dt><dd className="mt-1 font-semibold">{site.city}</dd></div>
        </dl>

        <form onSubmit={submit}>
          <div className="grid border-l border-t border-line sm:grid-cols-2">
            <label className="cell"><span>Nome</span><input id="nome" name="nome" required autoComplete="name" maxLength={100} /></label>
            <label className="cell"><span>Cidade da obra ou do imóvel</span><input id="cidade" name="cidade" required maxLength={100} /></label>
            <label className="cell"><span>Serviço</span>
              <select id="servico" name="servico" required defaultValue={inicial}>
                <option value="">Selecione</option>
                {services.map((s) => <option key={s.id}>{s.name}</option>)}
                <option>Mais de um serviço</option>
                <option>Ainda não sei</option>
              </select>
            </label>
            <label className="cell"><span>Fase</span>
              <select id="fase" name="fase" required defaultValue=""><option value="">Selecione</option>{fases.map((f) => <option key={f}>{f}</option>)}</select>
            </label>
            <label className="cell sm:col-span-2"><span>O que você precisa</span><textarea id="mensagem" name="mensagem" required rows={5} maxLength={1500} /></label>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <button type="submit" className="btn btn-full">Enviar pelo WhatsApp</button>
            <button type="submit" value="email" className="txt min-h-11 font-semibold">Prefiro enviar por e-mail</button>
          </div>
          {sent && (
            <p role="status" className="mt-6 border-l-4 border-navy pl-4">
              {sent.via === 'email' ? 'Seu aplicativo de e-mail deve abrir com o pedido pronto.' : 'O WhatsApp deve abrir com o pedido pronto. Falta só enviar.'}{' '}
              <a className="txt font-semibold" href={sent.href} target="_blank" rel="noopener noreferrer">Não abriu? Toque aqui.</a>
            </p>
          )}
          <p className="mt-6 text-[.85rem] text-slate">Seus dados são usados apenas para responder a este contato.</p>
        </form>
      </section>
    </>
  )
}
