import { useState } from 'react'
import { Chamada, PageTop } from '../components/Layout'
import Projeto from '../components/Projeto'
import { categories, projects } from '../config/projectsData'

export default function Projects() {
  const [f, setF] = useState('todos')
  const used = categories.filter((c) => projects.some((p) => p.category === c.id))
  return (
    <>
      <PageTop title="Projetos">Trabalhos com vistas, sistema construtivo e escopo, para você avaliar o nível de detalhe das entregas.</PageTop>
      <section className="wrap band">
        {used.length > 1 && (
          <div className="mb-12 flex flex-wrap gap-x-6" role="group" aria-label="Filtrar projetos">
            {[{ id: 'todos', label: 'Todos' }, ...used].map((c) => (
              <button key={c.id} aria-pressed={f === c.id} onClick={() => setF(c.id)} className={`min-h-11 ${f === c.id ? 'font-semibold underline underline-offset-8' : 'text-slate'}`}>{c.label}</button>
            ))}
          </div>
        )}
        <div className="grid gap-20">
          {projects.filter((p) => f === 'todos' || p.category === f).map((p) => <Projeto key={p.id} p={p} />)}
        </div>
      </section>
      <Chamada />
    </>
  )
}
