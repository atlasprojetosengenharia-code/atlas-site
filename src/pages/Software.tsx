import { useState } from 'react'
import { PageTop } from '../components/Layout'
import { software } from '../config/site'
import { asset } from '../lib'

const telas = [
  ['02', 'Sondagem SPT', 'Camadas, NSPT, correlações ajustáveis, nível d’água e perfil do solo.'],
  ['03', 'Muro de gravidade', 'Tombamento, deslizamento e tensões na base, com diagrama de empuxo.'],
  ['04', 'Muro de flexão', 'Verificações da parede e da sapata, com detalhamento da armadura.'],
  ['05', 'Cortina atirantada', 'Tirantes por nível, cargas de trabalho e de ensaio conforme a NBR 5629.'],
  ['06', 'Estaca-prancha', 'Ficha de projeto, momento máximo e módulo resistente do perfil.'],
  ['07', 'Parede de estacas', 'Justapostas, secantes ou espaçadas, com taxa de armadura.'],
  ['08', 'Solo grampeado', 'Cunha crítica, arrancamento e tração dos grampos conforme a NBR 16920-2.'],
]
const passos = [
  ['Abra as versões', 'A página de downloads fica no GitHub. Escolha a mais recente.'],
  ['Baixe o arquivo .zip', 'Está na seção "Assets". Descompacte: não requer instalação (Windows 10/11, 64 bits).'],
  ['Execute', 'Abra o CalculadoraContencoes.exe, importe a sondagem e defina a contenção.'],
]

export default function Software() {
  const [i, setI] = useState(0)
  const [n, t, d] = telas[i]
  return (
    <>
      <PageTop title="Calculadora de Contenções">Programa da Atlas para verificar a estabilidade de contenções a partir de sondagens SPT. Versão pré-alpha, em desenvolvimento e teste.</PageTop>

      <section className="wrap band">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-14">
          <div role="group" aria-label="Telas do programa" className="self-start border-t border-line">
            {telas.map(([k, nome], j) => (
              <button key={k} aria-pressed={j === i} aria-selected={j === i} onClick={() => setI(j)} className="tab !py-3">{nome}</button>
            ))}
          </div>
          <figure className="order-first lg:order-none">
            <img key={n} src={asset(`images/software/tela-${n}.jpg`)} alt={`Tela do programa: ${t}`} width="1600" height="867" className="swap w-full border border-line" />
            <figcaption className="mt-4 text-slate" aria-live="polite">{d}</figcaption>
          </figure>
        </div>
        <p className="mt-10 text-[.95rem] text-slate">Normas consideradas: NBR 11682:2009, NBR 6122:2019, NBR 5629:2018, NBR 16920-2:2021 e NBR 6118:2023.</p>
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <h2>Como baixar</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {passos.map(([a, b]) => <li key={a} className="border-t-2 border-navy pt-5"><h3>{a}</h3><p className="mt-2 text-slate">{b}</p></li>)}
          </ol>
          <a href={software.releases} target="_blank" rel="noopener noreferrer" className="btn btn-full mt-10">Baixar a versão mais recente</a>
        </div>
      </section>

      <section className="on-navy">
        <div className="wrap py-14">
          <h3>Aviso técnico</h3>
          <p className="soft mt-3 max-w-3xl">O programa pode conter erros ou mudar sem aviso. É uma ferramenta de apoio e não substitui a análise, o julgamento e a responsabilidade técnica do engenheiro habilitado. Verifique premissas e resultados antes de usá-los em projeto.</p>
        </div>
      </section>
    </>
  )
}
