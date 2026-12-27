// Serviços exibidos em /servicos e nas opções do formulário.
export interface Service {
  id: string
  name: string
  intro: string
  gets: string[]
  note?: string
}

export const services: Service[] = [
  {
    id: 'topografia',
    name: 'Topografia e regularização',
    intro: 'Para vender, financiar, inventariar, averbar a construção ou retificar a área no cartório.',
    gets: ['Levantamento do imóvel no local', 'Planta com medidas, vértices e confrontantes', 'Memorial descritivo', 'Ortofoto por drone, quando o caso pede', 'ART do profissional responsável'],
    note: 'Taxas de cartório e de prefeitura são pagas à parte',
  },
  {
    id: 'arquitetura',
    name: 'Projeto arquitetônico',
    intro: 'Casas, comércios, reformas e ampliações, do estudo inicial ao projeto executivo.',
    gets: ['Estudo preliminar e anteprojeto', 'Projeto legal para aprovação', 'Projeto executivo com detalhes', 'Levantamento de construção existente (as built)'],
  },
  {
    id: 'estrutura',
    name: 'Projeto estrutural',
    intro: 'Concreto armado, aço e madeira, com fundações dimensionadas para o seu terreno.',
    gets: ['Locação e cargas na fundação', 'Formas e armação, ou perfis e ligações', 'Resumo de materiais', 'Memorial de cálculo', 'ART do profissional responsável'],
    note: 'Referências: NBR 6118, NBR 8800, NBR 7190 e NBR 6122',
  },
  {
    id: 'contencoes',
    name: 'Contenções',
    intro: 'Muros de arrimo, cortinas, estacas-prancha e solo grampeado, a partir da sondagem.',
    gets: ['Leitura da sondagem SPT', 'Verificações de estabilidade', 'Detalhamento da estrutura', 'Indicação de drenagem', 'Memorial de cálculo', 'ART do profissional responsável'],
    note: 'Referência: NBR 11682',
  },
  {
    id: 'complementares',
    name: 'Projetos complementares',
    intro: 'As instalações da edificação, compatibilizadas com a arquitetura e a estrutura.',
    gets: ['Hidrossanitário e águas pluviais', 'Elétrico e cabeamento', 'SPDA e aterramento', 'Prevenção e combate a incêndio', 'Gás e climatização', 'ART do profissional responsável'],
    note: 'Desenvolvidos com profissionais parceiros, conforme a disciplina',
  },
  {
    id: 'laudos',
    name: 'Laudos e reforços',
    intro: 'Fissuras, corrosão, umidade, sobrecarga e mudança de uso.',
    gets: ['Vistoria no local', 'Registro fotográfico', 'Análise das causas prováveis', 'Recomendações por prioridade', 'Laudo técnico', 'ART do profissional responsável'],
  },
  {
    id: 'orcamento',
    name: 'Orçamento de obras',
    intro: 'Para obra particular, financiamento bancário ou licitação.',
    gets: ['Levantamento de quantitativos', 'Planilha orçamentária por etapa', 'Composições de custo unitário e BDI', 'Curva ABC', 'Cronograma físico-financeiro'],
    note: 'Bases oficiais, como SINAPI, e cotações de mercado',
  },
  {
    id: 'obras',
    name: 'Administração de obras',
    intro: 'Acompanhamento técnico da execução, com prazo, qualidade e custo sob controle.',
    gets: ['Planejamento e controle do cronograma', 'Visitas técnicas e relatórios fotográficos', 'Gestão de equipes e fornecedores', 'Medições e prestação de contas'],
  },
]
