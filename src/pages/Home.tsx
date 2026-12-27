import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Chamada } from '../components/Layout'
import Obra from '../components/Obra'
import Projeto from '../components/Projeto'
import { projects } from '../config/projectsData'
import { asset, wa } from '../lib'

const situacoes = [
  ['Vou construir ou ampliar', 'Arquitetura, estrutura e instalações compatibilizadas antes de a obra começar.', 'arquitetura'],
  ['Preciso regularizar um imóvel', 'Levantamento, planta e memorial descritivo para a prefeitura e o cartório.', 'topografia'],
  ['Quero saber quanto a obra custa', 'Quantitativos, planilha por etapa e cronograma físico-financeiro.', 'orcamento'],
  ['Apareceu fissura, umidade ou ferrugem', 'Vistoria, causa provável e o que fazer primeiro, em laudo técnico.', 'laudos'],
  ['Tenho um talude ou desnível', 'Contenção calculada a partir da sondagem, com drenagem prevista.', 'contencoes'],
]

const etapas = [
  ['Conversa', 'Você conta o que precisa e envia o que já tem.'],
  ['Proposta', 'Escopo, prazo, entregas e valor por escrito.'],
  ['Projeto', 'Desenvolvimento com revisões combinadas.'],
  ['Entrega', 'Pranchas, memoriais e ART do profissional responsável.'],
]

const duvidas = [
  ['O que preciso enviar para receber uma proposta?', 'A cidade, o serviço e a fase da obra já bastam para começar. Se tiver arquitetura, sondagem, matrícula ou fotos, envie na conversa: a proposta fica mais precisa.'],
  ['Preciso de sondagem do terreno?', 'Para dimensionar fundações e contenções, a investigação do solo é o ponto de partida. Se você ainda não tem, orientamos sobre o que contratar.'],
  ['Posso contratar só uma etapa?', 'Sim. Dá para contratar apenas o estrutural, o orçamento ou a regularização, por exemplo.'],
  ['Quem desenvolve cada projeto?', 'A Atlas coordena o conjunto. Algumas disciplinas são feitas por profissionais parceiros, e cada serviço técnico tem ART do profissional habilitado que responde por ele. A proposta informa quem é.'],
  ['Já tenho o projeto de arquitetura. Vocês continuam dele?', 'Sim. Conferimos o arquivo recebido e desenvolvemos a estrutura e as instalações a partir dele.'],
]

export default function Home() {
  return (
    <>
      <section className="lg:grid lg:min-h-[min(46rem,calc(100svh-5rem))] lg:grid-cols-2">
        <div className="flex items-center px-[clamp(1.25rem,4vw,2.5rem)] py-14 lg:py-16 lg:pl-[calc(max(0px,(100vw-80rem)/2)+clamp(1.25rem,4vw,2.5rem))]">
          <div>
            <h1>Do terreno à obra pronta, com tudo calculado.</h1>
            <p className="lead mt-6">Levantamento, arquitetura, estrutura, instalações, orçamento e acompanhamento. As disciplinas se resolvem no projeto, não no canteiro.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contato" className="btn btn-full">Pedir proposta</Link>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-line">Chamar no WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="on-navy px-[clamp(1.25rem,3vw,3rem)] py-8"><Obra /></div>
      </section>

      <section className="wrap band">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="lg:sticky lg:top-32 lg:self-start">Por onde você está começando?</h2>
          <ul className="rows rise">
            {situacoes.map(([t, d, id]) => (
              <li key={id}>
                <Link to={`/servicos#${id}`} className="group flex items-center justify-between gap-6 py-6">
                  <span><strong className="block text-xl font-semibold tracking-tight md:text-2xl">{t}</strong><span className="mt-1.5 block text-slate">{d}</span></span>
                  <ArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <h2>Um processo sem surpresa</h2>
          <ol className="rise mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {etapas.map(([t, d]) => (
              <li key={t} className="border-t-2 border-navy pt-5"><h3>{t}</h3><p className="mt-2 text-slate">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap band">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2>Projeto em destaque</h2>
          {projects.length > 1 && <Link to="/projetos" className="txt font-semibold">Ver todos os projetos</Link>}
        </div>
        <Projeto p={projects[0]} />
      </section>

      <section className="on-navy overflow-hidden">
        <div className="wrap band grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2>Desenvolvemos nossa própria ferramenta de cálculo</h2>
            <p className="lead mt-6">A Calculadora de Contenções lê a sondagem SPT e verifica seis tipos de contenção. Está em fase de testes e pode ser baixada para avaliação.</p>
            <Link to="/software" className="btn btn-line mt-8">Conhecer o software</Link>
          </div>
          <img src={asset('images/software/tela-03.jpg')} alt="Tela da Calculadora de Contenções com um muro de gravidade" width="1600" height="868" loading="lazy" className="rise w-full" />
        </div>
      </section>

      <section className="wrap band grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2>Dúvidas comuns</h2>
        <div className="rows">
          {duvidas.map(([q, a], k) => (
            <details key={q} open={k === 0} className="group py-5">
              <summary className="flex list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 max-w-2xl text-slate">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Chamada />
    </>
  )
}
