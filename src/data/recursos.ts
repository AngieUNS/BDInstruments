/**
 * Sección Recursos: manuales, certificados y marcas.
 * Generado con `node scripts/importar-recursos.mjs` desde la web antigua (se puede editar a mano).
 */
const UPLOADS = 'https://bdinstruments.com/wp-content/uploads/';

export interface Document {
  title: string;
  image: string;
  /** Enlace al PDF (Google Drive). */
  url: string;
}

export interface BrandInfo {
  name: string;
  /** Logo recortado en public/images/marcas/. */
  logo: string;
  /** Sitio web de la marca (vacío si no tenemos uno confirmado). */
  url: string;
  description: string;
}

export const manuales: Document[] = [
  { title: "Portafolio — Línea de Instrumental Analítico", image: `${UPLOADS}2023/07/instrumental-analitico.png`, url: "https://drive.google.com/file/d/1QwQmXljaXyPEm2bdnvgFXnh2U8bNkqNm/view?usp=drive_link" },
  { title: "Portafolio — Línea de Equipos de Laboratorio", image: `${UPLOADS}2023/08/Mesa-de-trabajo-1-1.png`, url: "https://drive.google.com/file/d/1eT2c1MfqTbSAZkkAo_qJtUD6Lft_X0Tz/view?usp=sharing" },
  { title: "Portafolio — Línea de Equipos de Laboratorio — Balanzas", image: `${UPLOADS}2023/08/Mesa-de-trabajo-1-copia-7.png`, url: "https://drive.google.com/file/d/1hpYklc80vDYbH5nGHirSphdOGCEpw7KY/view?usp=sharing" },
  { title: "Catálogo — Analizador NIR Portátil Visum Palm", image: `${UPLOADS}2023/10/visum.png`, url: "https://drive.google.com/file/d/1Pptm27mj1kvEv2LQqq8fgMgz7pI_lzDF/view?usp=sharing" },
  { title: "Catálogo — Cámara de Atmósfera Controlada", image: `${UPLOADS}2024/04/camara-de-atmosfera-controlada.png`, url: "https://drive.google.com/file/d/1G0vWB0woKTLuXrpwQtw-IKlWZUTeuOFO/view?usp=drive_link" },
];

export const certificados: Document[] = [
  { title: "Certificado de la Cámara de Comercio de Lima", image: `${UPLOADS}2024/12/images.jpg`, url: "https://drive.google.com/file/d/1MSSWXR9xhmsyvZXzvkpGA7YsNaFFGCQ9/view?usp=sharing" },
];

export const marcas: BrandInfo[] = [
  { name: "Skalar Analytical", logo: "/images/marcas/skalar-analytical.webp", url: "https://www.skalar.com/", description: "Empresa holandesa fundada en 1965 que fabrica analizadores químicos automatizados." },
  { name: "Teledyne CETAC", logo: "/images/marcas/teledyne-cetac.webp", url: "https://www.teledynecetac.com/", description: "Empresa estadounidense fundada en 1974 que desarrolla sistemas de detección y monitoreo para aplicaciones marinas y ambientales." },
  { name: "IRIS Technologies", logo: "/images/logos/aliados-iris-technologies.webp", url: "https://www.iris-eng.com/es/nir-y-espectroscopia-raman/", description: "Empresa española fundada en 2012 que desarrolla y comercializa analizadores NIR portátiles." },
  { name: "CONCOA", logo: "/images/marcas/concoa.webp", url: "https://www.concoa.com/", description: "Empresa estadounidense fundada en 1998 que diseña, controles de gas de precisión para una amplia gama de aplicaciones." },
  { name: "Teledyne Tekmar", logo: "/images/marcas/teledyne-tekmar.webp", url: "https://www.teledynetekmar.com/", description: "Empresa estadounidense fundada en 1960 que diseña instrumentos analíticos para el análisis de aguas y suelos." },
  { name: "Bürkle", logo: "/images/marcas/burkle.webp", url: "https://www.buerkle.de/es", description: "Empresa de capital privado estadounidense fundada en 1980 por Henry Burkle." },
  { name: "Young In Chromass", logo: "/images/marcas/young-in-chromass.webp", url: "https://eng.youngincm.com/", description: "Durante más de 30 años dedicando la investigación y desarrollo a tecnologías cromatográficas en Corea." },
  { name: "Young In ACE", logo: "/images/logos/aliados-young-in-ace.webp", url: "", description: "Fabricante coreano especializado en espectrometría de masas, con equipos como el ICP-MS y el IMR-MS." },
  { name: "HySpex NEO", logo: "/images/marcas/hyspex-neo.webp", url: "https://www.hyspex.com/", description: "Empresa noruega que diseña, fabrica y distribuye cámaras hiperespectrales para una amplia gama de aplicaciones," },
  { name: "Teledyne Leeman Labs", logo: "/images/marcas/teledyne-leeman-labs.webp", url: "https://www.teledyneleemanlabs.com/", description: "Empresa estadounidense que diseña y fabrica instrumentos analíticos para la medición de elementos" },
  { name: "Lamy Rheology", logo: "/images/marcas/lamy-rheology.webp", url: "https://www.lamyrheology.com/EN/", description: "Empresa francesa que diseña, fabrica y distribuye instrumentos de reología para una amplia gama de aplicaciones" },
  { name: "Rephile Bioscience", logo: "/images/marcas/rephile-bioscience.webp", url: "https://rephile.com/", description: "RephiLe Bioscience, Ltd. diseña y fabrica productos de purificación innovadores y de alta calidad para laboratorios ." },
  { name: "LAN Scientific", logo: "/images/marcas/lan-scientific.webp", url: "https://en.lanscientific.com/", description: "Empresa china fundada en 2019 que se dedica al desarrollo y fabricación de equipos de análisis de rayos X." },
  { name: "Nabertherm", logo: "/images/marcas/nabertherm.webp", url: "https://nabertherm.com/en", description: "Empresa alemana fundada en 1947 que se dedica al diseño, fabricación y distribución de hornos industriales para una amplia gama de aplicaciones." },
  { name: "Hanon Instruments", logo: "/images/marcas/hanon-instruments.webp", url: "https://www.hanonlab.com/", description: "Empresa taiwanesa que se dedica al diseño, fabricación y distribución de instrumentos de laboratorio para una amplia gama de aplicaciones." },
  { name: "Green Scientific", logo: "/images/marcas/green-scientific.webp", url: "https://www.greenscientific.com.au/", description: "Green Scientific es reconocido por su enfoque eficiente y centrado en el cliente." },
  { name: "Menlo Systems", logo: "/images/marcas/menlo-systems.webp", url: "https://www.menlosystems.com/", description: "Empresa alemana que se dedica al desarrollo y fabricación de sistemas de generación de luz láser de alta precisión" },
  { name: "Bastak Instruments", logo: "/images/marcas/bastak-instruments.webp", url: "https://www.bastak.com/es", description: "Empresa española que se dedica al desarrollo y fabricación de equipos de análisis químico para una amplia gama de aplicaciones." },
  { name: "Apera Instruments", logo: "/images/marcas/apera-instruments.webp", url: "https://aperainst.com/", description: "Empresa estadounidense que se dedica al desarrollo y fabricación de instrumentos de análisis de agua y líquidos." },
  { name: "Makswell Makine", logo: "/images/marcas/makswell-makine.webp", url: "https://www.makswell.com.tr/", description: "Empresa turca que se dedica al desarrollo y fabricación de instrumentos de análisis de cereales y granos." },
  { name: "Amerlab", logo: "/images/marcas/amerlab.webp", url: "https://amerlab.com/", description: "Empresa estadounidense que se dedica al desarrollo y fabricación de equipos de limpieza y purificación de ácidos." },
  { name: "W.S. Tyler", logo: "/images/marcas/w-s-tyler.webp", url: "https://wstyler.com/", description: "Empresa estadounidense que se dedica al diseño, ingeniería y fabricación de materiales de malla y filtros." },
  { name: "Lab Tech", logo: "/images/marcas/lab-tech.webp", url: "https://labtechsrl.com/en/", description: "Empresa española que se dedica al desarrollo y fabricación de equipos de análisis químico para una amplia gama de aplicaciones." },
  { name: "Christy & Turner", logo: "/images/marcas/christy-turner.webp", url: "https://www.christy-turner.com/", description: "Empresa con experiencia y capacidad técnica que les a permitido diseñar e instalar maquinaria de procesamiento rentable." },
  { name: "Scilogex", logo: "/images/marcas/scilogex.webp", url: "https://www.scilogex.com/", description: "Empresa estadounidense que se dedica al desarrollo y fabricación de equipos de laboratorio para una amplia gama de aplicaciones." },
  { name: "Kern & Sohn", logo: "/images/marcas/kern-sohn.webp", url: "https://www.kern-sohn.com/shop/es/productos/", description: "Empresa alemana que se dedica al desarrollo y fabricación de instrumentos de medición de precisión" },
  { name: "Velab", logo: "/images/marcas/velab.webp", url: "https://www.velab.net/", description: "Fundada en 1997, VELAB es un fabricante de equipos industriales y de laboratorio de nueva generación." },
  { name: "Radwag", logo: "/images/marcas/radwag.webp", url: "https://radwag.com/es/", description: "Empresa polaca fundada en 1988 que se dedica al desarrollo y fabricación de balanzas y sistemas de pesaje." },
  { name: "Powteq Instruments", logo: "/images/marcas/powteq-instruments.webp", url: "http://www.powteq.net/", description: "Empresa fabricante profesional de laboratorio, que se centra en la producción de instrumentos de preparación de muestras de laboratorio" },
  { name: "Persee Analytics", logo: "/images/marcas/persee-analytics.webp", url: "http://www.perseena.com/", description: "Líder mundial de instrumentación analítica. Desarrollamos y fabricamos instrumentos analíticos químicos innovadores ." },
  { name: "IUL Instruments", logo: "/images/marcas/iul-instruments.webp", url: "https://iul-instruments.com/", description: "Desde 1987, IUL diseña, produce y comercializa soluciones de automatización para laboratorios de microbiología." },
  { name: "Infaimon", logo: "/images/marcas/infaimon.webp", url: "https://infaimon.com/", description: "Compañía dedicada en exclusiva a la visión artificial y a la tecnología de análisis de imagen desde hace más de 25 años." },
  { name: "Tekran", logo: "/images/marcas/tekran.webp", url: "https://www.tekran.com/", description: "Fundada en Toronto, Canadá, en 1989 para desarrollar instrumentación analítica personalizada para análisis ambientales." },
  { name: "LorisQ", logo: "/images/marcas/lorisq.webp", url: "https://lorisq.com/", description: "Gestión digital total de sus instrumentos y equipos de medida." },
  { name: "ADANI", logo: "/images/marcas/adani.webp", url: "", description: "Fabricantes de sistemas de inspección por rayos X para seguridad y de vehículos para aeropuertos, aduanas y centros penitenciarios." },
  { name: "Kirsch Medical", logo: "/images/marcas/kirsch-medical.webp", url: "https://kirsch-medical.com/", description: "Desde su fundación en 1865, a adquirido experiencia en soluciones de refrigeración." },
  { name: "Smeg Instruments", logo: "/images/marcas/smeg-instruments.webp", url: "https://country.smeg-instruments.com/es/", description: "Fundada en el 1948 , es la empresa italiana que ha sabido evolucionar simples electrodomésticos en acreditados intérpretes del diseño Made in Italy." },
  { name: "PalmSens", logo: "/images/marcas/palmsens.webp", url: "https://www.palmsens.com/", description: "PalmSens BV fue fundada en 2001 por el Dr. Kees van Velzen, una de las fuerzas impulsoras en el campo de la digitalización de potenciostatos a finales de los años 80 y 90." },
  { name: "Surglasses Asclepius", logo: "/images/marcas/surglasses-asclepius.webp", url: "https://surglasses.com/en/", description: "Para romper con la evolución médica, Taiwan Main Orthopaedic Biotechnology ha estado desarrollando gafas quirúrgicas inteligentes AR" },
  { name: "Climet", logo: "/images/marcas/climet.webp", url: "https://www.climet.com/", description: "Empresa que se dedica a la fabricación de equipos de validación y monitoreo ambiental para salas limpias." },
  { name: "Gerber Instruments", logo: "/images/marcas/gerber-instruments.webp", url: "https://www.gerber-instruments.com/es/", description: "Empresa que continúa desde hace 120 años manteniendo su sello de calidad en la determinación de la calidad de la leche y productos lácteos." },
  { name: "Randox", logo: "/images/marcas/randox.webp", url: "https://www.randoxfood.com/", description: "Empresa irlandesa fundada en 1984 que se dedica al desarrollo y fabricación de sistemas de análisis de alimentos." },
  { name: "EST Analytical", logo: "/images/marcas/est-analytical.webp", url: "https://estanalytical.com/", description: "EST Analytical es un líder en la fabricación de equipos analíticos y de preparación de muestras para GC de alta calidad." },
  { name: "Schaller Humimeter", logo: "/images/marcas/schaller-humimeter.webp", url: "https://www.humimeter.com/es/", description: "Empresa innovadora con el más alto nivel de experiencia en la medición de la humedad del aire y de los materiales." },
  { name: "Bioer Technology", logo: "/images/marcas/bioer-technology.webp", url: "https://www.bioer.com.cn/en/", description: "Proveedor líder de productos de diagnóstico médico y ciencias biológicas en China." },
  { name: "Peak Instruments", logo: "/images/marcas/peak-instruments.webp", url: "http://www.peakii.com/", description: "Empresa de alta tecnología integrada con investigación y desarrollo, producción, venta y servicio de espectrofotómetros, medidores de pH, entre otros." },
  { name: "Bettersize", logo: "/images/marcas/bettersize.webp", url: "https://www.bettersizeinstruments.com/", description: "Fundada en 1995, Bettersize Instruments es el actor número uno de China en el negocio del tamaño de partículas." },
  { name: "Turner Designs", logo: "/images/marcas/turner-designs.webp", url: "https://www.turnerdesigns.com/", description: "Desde 1972 nos hemos especializado en proporcionar fluorómetros sensibles, confiables y fáciles de usar para usos ambientales e industriales." },
  { name: "Milkotronic Lactoscan", logo: "/images/marcas/milkotronic-lactoscan.webp", url: "https://www.milkotronic.com/", description: "Empresa se dedica al desarrollo y fabricación de equipos de análisis de leche." },
  { name: "Shine", logo: "/images/marcas/shine.webp", url: "https://en.sheng-han.com/", description: "Se especializa en I+D, producción, ventas y servicio posventa de cromatógrafos iónicos y piezas relevantes." },
  { name: "EnviroLogix", logo: "/images/marcas/envirologix.webp", url: "https://www.envirologix.com/", description: "EnviroLogix es líder mundial en el desarrollo de tecnología de detección rápida de OGM y micotoxinas." },
  { name: "Supercritical Fluid Technologies", logo: "/images/marcas/supercritical-fluid-technologies.webp", url: "https://supercriticalfluids.lat/", description: "Supercritical Fluid Technologies, Inc. desarrolla soluciones innovadoras para las exigentes necesidades de separación y procesamiento de materiales." },
  { name: "Nu Instruments", logo: "/images/marcas/nu-instruments.webp", url: "https://www.nu-ins.com/", description: "Líder del mercado en espectrometría de masas con plasma acoplado inductivamente (ICP-MS), (GD-MS), (IRMS) y(TIMS). y Gases Nobles." },
  { name: "Krüss", logo: "/images/marcas/kruss.webp", url: "https://www.kruess.com/en/", description: "Fabricante líder de instrumentos de análisis y laboratorio de alta precisión, desde hace más de 200 años" },
  { name: "Junyi", logo: "/images/marcas/junyi.webp", url: "http://en.bjjunyi.com/#", description: "Fabricante profesional, JUNYI se dedica a I+D, produciendo y vendiendo instrumentos de electroforesis." },
  { name: "Koehler Instruments", logo: "/images/marcas/koehler-instruments.webp", url: "https://koehlerinstrument.com/", description: "Koehler Instrument Company es un productor y proveedor líder de petróleo, combustibles sintéticos y petroquímicos. instrumentación a nivel mundial." },
  { name: "Waterlab Steroglass", logo: "/images/marcas/waterlab-steroglass.webp", url: "https://waterlab.steroglass.it/en#Waterlab", description: "Waterlab representa el «estado del arte» en la medición de la actividad del agua (aW)" },
  { name: "Echo", logo: "/images/marcas/echo.webp", url: "https://discover-echo.com/", description: "Diseñamos y construimos los primeros y únicos microscopios híbridos del mundo. Cambia tu forma de ver la ciencia." },
  { name: "Kinematica", logo: "/images/marcas/kinematica.webp", url: "https://www.kinematica.ch/en", description: "Nuestra misión es perfeccionar el proceso de homogeneización para la mayor cantidad de aplicaciones e industrias." },
  { name: "Nüve", logo: "/images/marcas/nuve.webp", url: "https://nuve.com.tr/en", description: "Fundada en 1968, NÜVE es uno de los fabricantes de instrumentos de laboratorio y de esterilización de más rápido crecimiento en el mundo, con una capacidad cada vez mayor." },
  { name: "Rodwell Autoclave", logo: "/images/marcas/rodwell-autoclave.webp", url: "https://www.rodwell-autoclave.com/", description: "Empresa que ha logrado el éxito durante los últimos 50 años simplemente haciendo todo lo posible para garantizar la satisfacción total del cliente." },
  { name: "LabMaster", logo: "/images/marcas/labmaster.webp", url: "https://www.burdinola.com/es/", description: "En LabMaster trabajamos con marcas reconocidas internacionalmente en equipamiento de laboratorio, ofreciendo productos confiables, innovadores y con altos estándares de calidad." },
  { name: "Starna", logo: "/images/marcas/starna.webp", url: "https://www.starna.com/", description: "Starna disfruta de una posición única como socio y proveedor valioso para fabricantes, distribuidores y usuarios finales de instrumentos en todo el mundo." },
  { name: "Zirbus", logo: "/images/marcas/zirbus.webp", url: "https://www.zirbus.de/", description: "Desde su fundación, ZIRBUS technology GmbH lleva más de 30 años ganando una excelente reputación como fabricante alemán en el mercado mundial." },
  { name: "Premier Lab Supply", logo: "/images/marcas/premier-lab-supply.webp", url: "https://www.premierlabsupply.com/", description: "PREMIER ofrece una amplia gama de entregables para satisfacer las necesidades de nuestros clientes." },
  { name: "Daihan Scientific", logo: "/images/marcas/daihan-scientific.webp", url: "http://www.daihan-sci.com/?lang=en", description: "Empresa surcoreana fundada en 1972 que se dedica al desarrollo y fabricación de equipos de laboratorio." },
  { name: "Tews", logo: "/images/marcas/tews.webp", url: "https://www.tewsworks.com/en", description: "La Empresa es propiedad de André Tews, que es la segunda generación de liderazgo, y está dirigida por él." },
  { name: "E+E Elektronik", logo: "/images/marcas/e-e-elektronik.webp", url: "https://www.epluse.com/", description: "E+E opera un laboratorio de calibración acreditado a nivel nacional y está designado para mantener el Estándar Nacional de Humedad y Velocidad del Flujo de Aire en Austria." },
  { name: "Aybakar", logo: "/images/marcas/aybakar.webp", url: "http://www.aybakar.com.tr/", description: "Somos una empresa que ve a todos con los que cooperamos; tanto nuestros socios comerciales como nuestros empleados" },
  { name: "Weiss Technik", logo: "/images/marcas/weiss-technik.webp", url: "https://www.weiss-technik.com/de", description: "Líderes del mercado mundial de sistemas de simulación ambiental y líderes en tecnología de calor, tecnología climática y sistemas farmacéuticos." },
  { name: "Darwin Chambers", logo: "/images/marcas/darwin-chambers.webp", url: "https://www.darwinchambers.com/", description: "Fundada en 2003, Darwin Chambers Company ha estado fabricando, diseñando e instalando cámaras ambientales controladas durante dos décadas." },
  { name: "BMG Labtech", logo: "/images/marcas/bmg-labtech.webp", url: "https://www.ckicgroup.com/", description: "BMG LABTECH es un fabricante líder de lectores de microplacas para aplicaciones de detección de alto rendimiento y ciencias biológicas." },
  { name: "Teledyne Hanson", logo: "/images/marcas/teledyne-hanson.webp", url: "https://www.weiss-technik.com/de", description: "Fabricantes de instrumentos de precisión para pruebas de disolución y difusión farmacéutica, presentes en más de 90 países." },
  { name: "Solaris", logo: "/images/marcas/solaris.webp", url: "https://www.ckicgroup.com/", description: "SOLARIS BIOTECH es un fabricantes de biorreactores, fermentadores y sistemas de filtración para las industrias farmacéutica, biotecnológica y de alimentos." },
  { name: "Mantech", logo: "/images/marcas/mantech.webp", url: "https://www.ckicgroup.com/", description: "MANTECH fabrica analizadores de alta precisión para agua, suelo y alimentos en más de 52 países." },
  { name: "Chromalytic", logo: "/images/marcas/chromalytic.webp", url: "https://www.weiss-technik.com/de", description: "Fabricantes de generadores de gases de laboratorio (nitrógeno, hidrógeno y aire cero) para aplicaciones de LC-MS y GC, parte del grupo Dürr Technik." },
  { name: "QLA", logo: "/images/marcas/qla.webp", url: "https://www.ckicgroup.com/", description: "QLA es un fabricantes de accesorios y consumibles para pruebas de disolución farmacéutica." },
  { name: "Dürr Technik", logo: "/images/marcas/durr-technik.webp", url: "https://www.ckicgroup.com/", description: "Fabricantes alemanes de compresores y bombas de vacío libres de aceite para laboratorio, medicina y transporte ferroviario, con más de 40 años de experiencia" },
];
