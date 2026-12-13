/**
 * Agrupación de las industrias por sector (pedido del cliente).
 * Está aparte de `industrias.ts` para que volver a correr el importador no la borre.
 * Para mover una industria de grupo, basta con cambiar su slug de lista.
 */
import { industries, type Industry } from './industrias';

interface GroupDefinition {
  slug: string;
  name: string;
  description: string;
  /** Industria cuya foto se usa como portada del grupo. */
  cover: string;
  members: string[];
}

const definitions: GroupDefinition[] = [
  {
    slug: 'alimentos-y-bebidas',
    name: 'Alimentos y bebidas',
    description: 'Control de calidad, composición y seguridad en la producción de alimentos y bebidas.',
    cover: 'industria-alimentaria',
    members: [
      'industria-alimentaria',
      'alimento-humano',
      'bebidas',
      'lacteos',
      'carnicos',
      'panificadoras',
      'snack-food',
      'molineria',
      'oleaginosas',
      'azucareras-etanol',
    ],
  },
  {
    slug: 'agroindustria',
    name: 'Agroindustria y agropecuario',
    description: 'Análisis de suelos, cultivos, piensos y productos del campo y del mar.',
    cover: 'agroindustria',
    members: ['agroindustria', 'agropecuario', 'alimento-animal', 'alimento-para-mascotas', 'pesquero'],
  },
  {
    slug: 'farmaceutica',
    name: 'Farmacéutica',
    description: 'Desarrollo, producción y control de calidad de fármacos, cosméticos y bioproductos.',
    cover: 'farmaceuticas',
    members: ['farmaceuticas', 'cosmetico', 'cannabis-medicinal', 'biotecnologia'],
  },
  {
    slug: 'salud',
    name: 'Salud',
    description: 'Equipamiento para laboratorios clínicos, hospitales y medicina legal.',
    cover: 'laboratorio-clinico',
    members: ['salud', 'medicina', 'diagnostico-clinico', 'laboratorio-clinico', 'medicina-forense'],
  },
  {
    slug: 'energia',
    name: 'Energía',
    description: 'Análisis de combustibles, aceites y derivados del petróleo.',
    cover: 'energia',
    members: ['energia', 'hidrocarburos', 'petroquimica'],
  },
  {
    slug: 'mineria',
    name: 'Minería y metalurgia',
    description: 'Preparación y análisis de minerales, metales y aleaciones.',
    cover: 'mineria-geologia',
    members: ['mineria-geologia', 'siderurgicas'],
  },
  {
    slug: 'industria',
    name: 'Química e industria',
    description: 'Control de materias primas y producto terminado en la industria de transformación.',
    cover: 'quimica',
    members: ['quimica', 'plasticos-y-polimeros', 'papel-carton', 'industria-textil', 'madereras', 'manufactura'],
  },
  {
    slug: 'ingenieria',
    name: 'Ingeniería',
    description: 'Automatización, mantenimiento y ensayos para procesos e infraestructura.',
    cover: 'automatizacion',
    members: ['automatizacion', 'mecanica', 'mantenimiento', 'electronica', 'construccion'],
  },
  {
    slug: 'educacion-e-investigacion',
    name: 'Educación e investigación',
    description: 'Laboratorios de enseñanza, investigación científica y servicios de ensayo.',
    cover: 'educacion-superior',
    members: ['educacion-escolar', 'educacion-superior', 'ciencia', 'investigacion-cientifica', 'laboratorio-de-servicio'],
  },
  {
    slug: 'medio-ambiente',
    name: 'Medio ambiente',
    description: 'Monitoreo de aguas, suelos, aire y recursos forestales.',
    cover: 'medio-ambiente',
    members: ['medio-ambiente', 'forestal'],
  },
];

export interface IndustryGroup {
  slug: string;
  name: string;
  description: string;
  image: string;
  members: Industry[];
}

const bySlug = new Map(industries.map((industry) => [industry.slug, industry]));

function find(slug: string, group: string) {
  const industry = bySlug.get(slug);
  if (!industry) throw new Error(`Industria "${slug}" del grupo "${group}" no existe en industrias.ts`);
  return industry;
}

export const industryGroups: IndustryGroup[] = definitions.map((group) => ({
  slug: group.slug,
  name: group.name,
  description: group.description,
  image: find(group.cover, group.slug).image,
  members: group.members.map((slug) => find(slug, group.slug)),
}));

// Avisa al compilar si una industria quedó sin grupo
const grouped = new Set(definitions.flatMap((group) => group.members));
const missing = industries.filter((industry) => !grouped.has(industry.slug));
if (missing.length) {
  throw new Error(`Industrias sin grupo: ${missing.map((industry) => industry.name).join(', ')}`);
}
