import * as Dialog from '@radix-ui/react-dialog'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { imageUrl, type Project } from '../config/projectsData'
import { asset } from '../lib'

/** Projeto em destaque: vistas trocáveis, ficha técnica e ampliação. */
export default function Projeto({ p }: { p: Project }) {
  const [i, setI] = useState(0)
  const im = p.images[i]
  const src = asset(imageUrl(p, im.file))
  return (
    <article className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <div>
        <Dialog.Root>
          <Dialog.Trigger className="grid aspect-[4/3] w-full cursor-zoom-in place-items-center border border-line bg-white p-6" aria-label={`Ampliar: ${im.label}`}>
            <img key={src} src={src} alt={`${p.title}: ${im.label}`} loading="lazy" className="swap h-full max-h-[24rem] w-full object-contain" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-deep/85" />
            <Dialog.Content aria-describedby={undefined} className="fixed inset-4 z-50 m-auto flex max-h-[44rem] max-w-5xl flex-col bg-white p-5 md:inset-10 md:p-8">
              <div className="flex items-center justify-between gap-6">
                <Dialog.Title>{p.title}: {im.label}</Dialog.Title>
                <Dialog.Close className="txt min-h-11 font-semibold">Fechar</Dialog.Close>
              </div>
              <img src={src} alt="" className="mt-4 min-h-0 w-full flex-1 object-contain" />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <div className="mt-2 flex flex-wrap gap-x-5" role="group" aria-label="Vistas do projeto">
          {p.images.map((v, k) => (
            <button key={v.file} onClick={() => setI(k)} aria-pressed={k === i} className={`min-h-11 text-[.95rem] ${k === i ? 'font-semibold underline underline-offset-8' : 'text-slate hover:text-navy'}`}>{v.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="!text-[1.7rem]">{p.title}</h3>
        <p className="mt-1 text-slate">{p.location}</p>
        <p className="mt-5 text-lg">{p.summary}</p>
        <dl className="rows mt-7">
          {p.facts.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr]"><dt className="text-slate">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <Link to="/contato?servico=estrutura" className="btn btn-line mt-8">Quero um projeto assim</Link>
      </div>
    </article>
  )
}
