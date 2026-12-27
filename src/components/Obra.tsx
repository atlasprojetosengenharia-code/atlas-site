import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const stages = [
  { name: 'Terreno', text: 'Levantamento, sondagem e documentação do lote.', to: 'topografia' },
  { name: 'Arquitetura', text: 'A forma da casa, com medidas e aprovação.', to: 'arquitetura' },
  { name: 'Estrutura', text: 'Sapatas, pilares e vigas dimensionados.', to: 'estrutura' },
  { name: 'Instalações', text: 'Água, esgoto e elétrica sem furar viga na obra.', to: 'complementares' },
  { name: 'Obra pronta', text: 'Orçamento, cronograma e acompanhamento da execução.', to: 'obras' },
]

const T = (p: { d: string; w?: number; c?: string; dash?: boolean }) => (
  <path d={p.d} pathLength={p.dash ? undefined : 1} className={p.dash ? undefined : 't'} strokeDasharray={p.dash ? '6 6' : undefined} strokeWidth={p.w ?? 2} stroke={p.c ?? '#fff'} fill="none" />
)

/** Corte de uma edificação com a silhueta do símbolo da Atlas, montado etapa por etapa. */
export default function Obra() {
  const [n, setN] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAuto(false)
      setN(4)
    }
  }, [])
  useEffect(() => {
    if (!auto || n >= 4) return
    const t = setTimeout(() => setN(n + 1), 1900)
    return () => clearTimeout(t)
  }, [auto, n])

  const g = (k: number, on = n >= k) => ({ 'data-n': k, 'data-on': on ? '1' : '0' })
  const s = stages[n]
  const done = n === 4

  return (
    <div className="flex h-full flex-col">
      <svg viewBox="40 70 700 506" className="obra w-full flex-1" role="img" aria-label="Corte de uma casa sendo montado em cinco etapas: terreno, arquitetura, estrutura, instalações e obra pronta">
        {/* Terreno */}
        <g {...g(0)}>
          <T d="M40 440H740" w={2.5} />
          <g opacity={done ? 0.35 : 1} style={{ transition: 'opacity .7s' }}>
            <T d="M40 505C200 495 330 520 480 508S680 500 740 508" c="#a9b8cd" w={1.2} dash />
            <T d="M40 545C180 538 360 556 520 546S690 540 740 546" c="#a9b8cd" w={1.2} dash />
            <T d="M84 440V545M78 462H90M78 484H90M78 506H90M78 528H90" c="#a9b8cd" w={1.5} />
            <text x="50" y="567" fill="#c9d1dc">Sondagem</text>
          </g>
        </g>
        <g {...g(0, n < 2)}>
          <T d="M150 440V456M590 440V456M150 474H590M144 480L156 468M584 480L596 468" c="#fff" w={1.2} />
          <text x="370" y="492" fill="#fff" textAnchor="middle">Frente do lote</text>
        </g>
        <g {...g(0, n === 0)}>
          <T d="M624 440L640 384L656 440M640 440V384M629 370H651V384H629Z" w={1.8} />
          <text x="640" y="356" fill="#fff" textAnchor="middle">Levantamento</text>
        </g>

        {/* Obra pronta: volumes */}
        <g {...g(4)}>
          <path d="M290 172L345 165L520 250V440H200V238L345 165Z" fill="#a9b8cd" />
          <path d="M150 440V170L290 100V440Z" fill="#f4f4f2" />
          <path d="M184 440V352H232V440Z" fill="#4f555a" />
          <path d="M184 206L256 170V316H184Z" fill="#27406a" />
          <path d="M220 188V316M184 262H256" stroke="#f4f4f2" strokeWidth="3" />
          <path d="M322 330H398V400H322Z M322 222H400V274H322Z" fill="#27406a" />
          <path d="M360 330V400M360 222V274" stroke="#dfe4eb" strokeWidth="3" />
          <path d="M430 350H474V440H430Z" fill="#4f555a" />
          <path d="M520 304H590V440H520Z" fill="#0e1a2d" opacity=".55" />
          <path d="M528 440V304M540 440V304M552 440V304M564 440V304M576 440V304" stroke="#8793a5" strokeWidth="3" />
          <path d="M290 189L345 165L532 256M405 302H592V440" stroke="#f4f4f2" strokeWidth="5" fill="none" />
          <circle cx="632" cy="372" r="7" fill="#e8e8e8" />
          <path d="M624 383H640L643 412H637L636 440H628L627 412H621Z" fill="#e8e8e8" />
          <path d="M696 440V372" stroke="#a9b8cd" strokeWidth="4" />
          <ellipse cx="696" cy="336" rx="32" ry="48" fill="#4a6187" />
        </g>

        {/* Estrutura */}
        <g {...g(2, n === 2 || n === 3)}>
          {[154, 286, 405, 516, 588].map((x) => (
            <g key={x}>
              <T d={`M${x} 440V${x === 154 ? 168 : x === 286 ? 102 : x === 405 ? 194 : x === 516 ? 250 : 304}`} w={9} c="#fff" />
              <path d={`M${x - 7} 440V476L${x - 27} 484V496H${x + 27}V484L${x + 7} 476V440Z`} fill="#fff" />
            </g>
          ))}
          <T d="M150 302H592" w={10} />
          <T d="M150 446H592" w={9} />
          <T d="M154 214H286" w={7} />
        </g>

        {/* Instalações */}
        <g {...g(3, n === 3)}>
          <path d="M178 172H262V210H178Z" fill="#6f93c9" />
          <T d="M262 200H306V400H344M306 262H360" c="#8fb4ea" w={4} />
          <T d="M330 440V462H636V474" c="#8fb4ea" w={4} />
          <path d="M622 474H652V494H622Z" fill="#8fb4ea" />
          <T d="M700 296L588 320H470V356M470 320H215V342" c="#e8e8e8" w={2} dash />
          <path d="M462 356H478V380H462Z" fill="#e8e8e8" />
          <circle cx="215" cy="346" r="6" fill="#e8e8e8" /><circle cx="345" cy="326" r="6" fill="#e8e8e8" />
          <T d="M700 440V280M690 288H710" w={3} c="#e8e8e8" />
          <text x="302" y="138" fill="#fff">Reservatório</text>
        </g>

        {/* Silhueta = símbolo da marca */}
        <g {...g(1, n > 0 && n < 4)}>
          <T d="M150 440V170L290 100V440" w={3.5} />
          <T d="M120 278L345 165L520 250V440" w={3.5} />
          <T d="M200 440V240" w={3.5} />
          <T d="M405 302H592V440" w={3.5} />
        </g>
        <g {...g(1, n === 1)}>
          <T d="M322 330H398V400H322ZM322 226H400V274H322ZM430 440V350H474V440M184 206L256 170V288H184Z" w={1.6} />
          <T d="M632 440V165M624 440H640M624 302H640M624 165H640" w={1.2} c="#a9b8cd" />
          <text x="646" y="376" fill="#c9d1dc">Térreo</text>
          <text x="646" y="240" fill="#c9d1dc">Superior</text>
        </g>
      </svg>

      <div className="mt-4">
        <div role="group" aria-label="Etapas da obra" className="flex flex-wrap gap-x-5">
          {stages.map((st, k) => (
            <button
              key={st.name}
              aria-pressed={k === n}
              onClick={() => { setAuto(false); setN(k) }}
              className={`min-h-11 border-b-2 text-left text-[.9rem] transition-colors ${k === n ? 'border-white font-semibold text-white' : 'border-transparent text-steel hover:text-white'}`}
            >
              {st.name}
            </button>
          ))}
        </div>
        <p className="mt-4 min-h-[3.2rem] text-[.95rem] text-[#c9d1dc]">
          {s.text}{' '}
          <Link to={`/servicos#${s.to}`} className="txt font-semibold text-white">Ver serviço</Link>
        </p>
      </div>
    </div>
  )
}
