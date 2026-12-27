/**
 * PROJETOS
 * 1) Copie as imagens para public/images/projects/{categoria}/{id}/ (JPG ou WebP, cerca de 1600 px, até 400 KB).
 * 2) Acrescente um item na lista abaixo. A primeira imagem é a capa.
 * Os filtros da página aparecem sozinhos quando houver mais de uma categoria.
 */
export type CategoryId = 'estrutural' | 'geotecnico' | 'contencao' | 'comercial'

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'estrutural', label: 'Estruturas' },
  { id: 'geotecnico', label: 'Geotecnia' },
  { id: 'contencao', label: 'Contenções' },
  { id: 'comercial', label: 'Comercial' },
]

export interface Project {
  id: string
  category: CategoryId
  title: string
  location: string
  summary: string
  /** Ficha técnica: [rótulo, valor] */
  facts: [string, string][]
  images: { file: string; label: string }[]
}

export const imageUrl = (p: Project, file: string) => `images/projects/${p.category}/${p.id}/${file}`

export const projects: Project[] = [
  {
    id: 'pergolado-aco-madeira',
    category: 'estrutural',
    title: 'Pergolado em aço e madeira',
    location: 'Jiquiriçá – BA',
    summary: 'Pórticos metálicos com fechamento e cobertura em ripas de madeira.',
    facts: [
      ['Escopo', 'Projeto estrutural completo, com detalhamento e memorial de cálculo'],
      ['Sistema', 'Pilares e vigas em perfil metálico, ripas de madeira'],
      ['Geometria', 'Dois vãos de 2,75 m, topo a 2,85 m do piso'],
    ],
    images: [
      { file: 'perg-1.png', label: 'Vista 3D' },
      { file: 'perg-2.png', label: 'Cobertura' },
      { file: 'perg-3.png', label: 'Lateral' },
      { file: 'perg-4.png', label: 'Frontal' },
      { file: 'perg-5.png', label: 'Central' },
    ],
  },
]
