import bairroApothecaryImg from '../assets/images/bairro-apothecary.jpeg';
import victoriaPavilionImg from '../assets/images/victoria-pavilion.jpeg';
import mayfairLimestoneImg from '../assets/images/mayfair-residence.jpeg';

export type Typology = 'Residential' | 'Hospitality' | 'Cultural & Retail';

export type ServiceTierId = 'concept' | 'full' | 'turnkey';

export type PlateType = 'plan-apothecary' | 'elevation-pavilion' | 'sequence-mayfair';

export interface ProjectItem {
  id: string;
  fig: string;
  title: string;
  location: string;
  city: 'London' | 'Lisbon' | 'Comporta' | 'Lagos';
  typology: Typology;
  areaSqm: number;
  year: number;
  keyMaterials: string;
  image?: string;
  imageAlt?: string;
  plateType?: PlateType;
  client: string;
  status: 'Completed' | 'In Progress';
  summary: string;
  spatialBrief: string;
  materialNotes: {
    material: string;
    note: string;
  }[];
  dimensionsNote: string;
  featured?: boolean;
  featuredRole?: 'hero' | 'vertical' | 'wide' | 'balanced';
}

export interface ProcessStage {
  id: string;
  num: string;
  title: string;
  weeksLabel: string;
  summary: string;
  description: string;
  deliverables: string[];
  milestone: string;
  primaryArtifact: string;
}

export interface MaterialSample {
  id: string;
  code: string;
  name: string;
  origin: string;
  finish: string;
  swatchClass: string;
  patina: string;
  application: string;
}

export interface StudioOffice {
  city: string;
  address: string;
  district: string;
  coordinates: string;
  email: string;
  phone: string;
  focus: string;
}

export interface ServiceTier {
  id: ServiceTierId;
  label: string;
  shortLabel: string;
  description: string;
  rateMultiplier: number;
  weekMultiplier: number;
  feeNote: string;
}

export interface ScopeEstimate {
  typology: Typology;
  areaSqm: number;
  tier: ServiceTierId;
  tierLabel: string;
  phases: {
    label: string;
    short: string;
    weeks: number;
  }[];
  totalWeeksMin: number;
  totalWeeksMax: number;
  feeMinGbp: number;
  feeMaxGbp: number;
  feeBenchmarkPct: string;
}

export interface InquiryRouteState {
  source?: 'estimator' | 'case-study';
  typology?: Typology;
  area?: number;
  areaSqm?: number;
  scope?: ServiceTierId;
  tier?: ServiceTierId;
  tierLabel?: string;
  estimatedWeeks?: string;
  estimatedFeeRange?: string;
  referenceProject?: string;
  referenceFig?: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_courtyard_residence_1797985412317.jpg',
  alt: 'Double-height warm limestone living pavilion with monolithic travertine dining table and pale oak portal framing a sunlit courtyard garden',
  fig: 'Fig. 01',
  caption: 'Kensington Courtyard Residence — London · 410 m² · 2025',
};

export const PRINCIPAL_PORTRAIT = {
  src: '/src/assets/images/principal_architect_portrait_1797985414826.jpg',
  alt: 'Elena Vane standing beside raw limestone and aged bronze samples at a travertine studio table in natural north daylight',
  fig: 'Fig. 09',
  caption: 'Elena Vane, RIBA — Clerkenwell Studio · London',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kensington-courtyard',
    fig: 'Fig. 01',
    title: 'Kensington Courtyard Residence',
    location: 'London, UK',
    city: 'London',
    typology: 'Residential',
    areaSqm: 410,
    year: 2025,
    keyMaterials: 'Honed Travertine, Lime Plaster, Smoked Oak',
    image: '/src/assets/images/hero_courtyard_residence_1797985412317.jpg',
    imageAlt: 'Warm limestone dining pavilion opening via a deep oak portal onto a stone garden courtyard',
    client: 'Private Family Commission',
    status: 'Completed',
    summary:
      'A double-height rear garden pavilion carved behind a Grade II Victorian terrace to gather southern light across a single dining plane.',
    spatialBrief:
      'The brief asked to replace a fragmented conservatory with one calm room capable of hosting family gatherings while reading as a quiet gallery between seasons. By thickening the threshold into a 480 mm pale oak portal, direct glare is tempered into a slow diagonal wash across the travertine floor.',
    materialNotes: [
      {
        material: 'Roman Travertine',
        note: 'Unfilled cross-cut blocks milled into a monolithic 3.2 m dining table and radiant slab paving.',
      },
      {
        material: 'Slaked Lime Plaster',
        note: 'Four coats hand-troweled with marble dust to absorb acoustics and soften late afternoon shadows.',
      },
      {
        material: 'Pale Smoked Oak',
        note: 'Quarter-sawn boards framing the sliding garden aperture and concealed larder joinery.',
      },
    ],
    dimensionsNote: 'Floor-to-soffit height 4.4 m · Courtyard aperture 3.1 × 3.2 m',
    featured: false,
    featuredRole: 'hero',
  },
  {
    id: 'casa-da-ribera',
    fig: 'Fig. 02',
    title: 'Casa da Ribera',
    location: 'Lisbon, PT',
    city: 'Lisbon',
    typology: 'Residential',
    areaSqm: 480,
    year: 2025,
    keyMaterials: 'Lioz Limestone, Lime Wash, Raw Linen',
    image: '/src/assets/images/project_lisbon_villa_1797985413393.jpg',
    imageAlt: 'Sculpted lime-plaster archway opening to a curved limestone staircase lit by tall timber windows in Lisbon',
    client: 'Private Residence',
    status: 'Completed',
    summary:
      'An 18th-century Pombaline townhouse quietly re-ordered around a single sculptural staircase that pulls Atlantic daylight down three storeys.',
    spatialBrief:
      'Rather than dividing narrow heritage floorplates into cellular corridors, we removed two later partition walls and cast a continuous lime-plaster helical stair anchored to existing masonry. Each landing pauses beneath tall recessed timber casements aligned to the terracotta rooftops of Santos.',
    materialNotes: [
      {
        material: 'Portuguese Lioz Limestone',
        note: 'Salvaged threshold slabs paired with newly quarried honed treads featuring subtle shell fossil veining.',
      },
      {
        material: 'Hand-Troweled Lime Wash',
        note: 'Mineral pigment tint matched to the warm limestone aggregate beneath for seamless wall-to-soffit continuity.',
      },
      {
        material: 'Unbleached Flax Linen',
        note: 'Full-height acoustic drapery softening the vertical stairwell reverberation.',
      },
    ],
    dimensionsNote: 'Three-storey vertical light well · Tread width 1.15 m',
    featured: true,
    featuredRole: 'vertical',
  },
  {
    id: 'ikoyi-courtyard-house',
    fig: 'Fig. 03',
    title: 'Ikoyi Courtyard House',
    location: 'Lagos, NG',
    city: 'Lagos',
    typology: 'Residential',
    areaSqm: 640,
    year: 2025,
    keyMaterials: 'Board-Formed Concrete, Fluted Iroko, Terracotta',
    image: '/src/assets/images/project_lagos_house_1797985413469.jpg',
    imageAlt: 'Contemporary West African courtyard pavilion with cantilevered board-formed concrete roof, iroko timber louvers, and reflecting pool',
    client: 'Private Patron',
    status: 'Completed',
    summary:
      'A low-slung tropical residence organized around a still reflecting pool, deep shaded colonnades, and operable fluted iroko screens.',
    spatialBrief:
      'Designed for Lagos humidity and intense zenith sun, the house turns inward toward a planted central court. Deep cantilevered concrete soffits shade the glazed perimeter year-round while passive cross-ventilation passes over the cooling water basin before entering the primary living volume.',
    materialNotes: [
      {
        material: 'Board-Formed Concrete',
        note: 'Cast in rough-sawn local timber formwork leaving tactile horizontal grain across the deep overhang.',
      },
      {
        material: 'Fluted Iroko Timber',
        note: 'Oiled vertical pivot screens modulating privacy, rain deflection, and filtered morning shadow.',
      },
      {
        material: 'Hand-Pressed Terracotta',
        note: 'Unsealed clay floor pavers laid over lime-sand bedding to cool underfoot.',
      },
    ],
    dimensionsNote: 'Cantilever overhang 3.6 m · Reflecting basin 11.4 × 3.8 m',
    featured: true,
    featuredRole: 'wide',
  },
  {
    id: 'st-johns-reading-room',
    fig: 'Fig. 04',
    title: "St John's Reading Room",
    location: 'London, UK',
    city: 'London',
    typology: 'Cultural & Retail',
    areaSqm: 310,
    year: 2024,
    keyMaterials: 'Honed Limestone, Blackened Bronze, Wide Oak',
    image: '/src/assets/images/project_london_gallery_1797985414464.jpg',
    imageAlt: 'Quiet Clerkenwell art gallery and architectural bookshop with deep coffered north skylights and honed limestone plinths',
    client: 'Mercer Editions Trust',
    status: 'Completed',
    summary:
      'A former Victorian printworks converted into an architectural bookshop, archival reading room, and small-scale exhibition gallery.',
    spatialBrief:
      'The client required even, shadow-free illumination for works on paper without sacrificing domestic calm. We inserted a grid of deep plaster coffers beneath renewed north-facing skylights, floating monolithic limestone plinths along the central datum while keeping blackened bronze shelving flush against the perimeter walls.',
    materialNotes: [
      {
        material: 'Jura Limestone Plinths',
        note: 'Mitered stone volumes housing concealed flat-file monograph storage below display surfaces.',
      },
      {
        material: 'Blackened Architectural Bronze',
        note: 'Oil-rubbed 6 mm steel-cored shelving engineered to age gently under constant handling.',
      },
      {
        material: 'Wide-Plank European Oak',
        note: 'Soap-finished floorboards chosen for quiet underfoot acoustics during lectures.',
      },
    ],
    dimensionsNote: 'Grid coffer bay 1.8 × 1.8 m · North skylight ratio 38%',
    featured: true,
    featuredRole: 'balanced',
  },
  {
    id: 'quinta-do-sal-retreat',
    fig: 'Fig. 05',
    title: 'Quinta do Sal Retreat',
    location: 'Comporta, PT',
    city: 'Comporta',
    typology: 'Hospitality',
    areaSqm: 890,
    year: 2024,
    keyMaterials: 'Rammed Earth, Travertine, Woven Reed',
    image: '/src/assets/images/project_comporta_retreat_1797985414203.jpg',
    imageAlt: 'Minimalist hotel sanctuary lounge with thick rammed-earth walls, travertine hearth bench, and woven reed pergola ceiling',
    client: 'Salina Hospitality Group',
    status: 'Completed',
    summary:
      'A ten-suite coastal sanctuary built from compacted site earth, open timber pergolas, and low monastic hearth lounges facing the estuary.',
    spatialBrief:
      'Excavated sandy clay from the site foundations was compacted into 520 mm load-bearing rammed-earth walls providing high thermal inertia between cool Atlantic nights and warm afternoons. Reed ceilings diffuse the midday glare across broad stone benches without mechanical blinds.',
    materialNotes: [
      {
        material: 'Compacted Rammed Earth',
        note: 'Unsealed local strata lifted in 120 mm courses with natural lime stabilization.',
      },
      {
        material: 'Raw Travertine Hearth',
        note: 'Cantilevered seat and fire apron spanning 4.6 m along the sheltered windward wall.',
      },
      {
        material: 'River Reed & Smoked Pine',
        note: 'Hand-lashed shading canopy permitting dappled light and seasonal air exchange.',
      },
    ],
    dimensionsNote: '10 guest suites · Thermal wall thickness 520 mm',
    featured: false,
  },
  {
    id: 'bairro-alto-apothecary',
    fig: 'Fig. 06',
    title: 'Bairro Alto Apothecary',
    location: 'Lisbon, PT',
    city: 'Lisbon',
    typology: 'Cultural & Retail',
    areaSqm: 145,
    year: 2024,
    keyMaterials: 'Marmorino Plaster, Aged Brass, Cedar',
    image: bairroApothecaryImg,
    imageAlt: 'Bairro Alto Apothecary in Lisbon',
    client: 'Botânica do Tejo',
    status: 'Completed',
    summary:
      'A compact corner retail dispensary carved as a quiet procession from bright stone vestibule to a recessed botanical consultation counter.',
    spatialBrief:
      'Working within a vaulted 19th-century footprint, every display fixture was kept below eye level so the historic groin vaults remain uninterrupted. A central monolith basin of honed stone anchors consultation rituals and water testing.',
    materialNotes: [
      {
        material: 'Aged Unlacquered Brass',
        note: 'Bespoke wall-mounted apothecary rails with concealed warm grazing illumination.',
      },
      {
        material: 'Marmorino Lime Plaster',
        note: 'Hand-burnished matte mineral surface resistant to aromatic oils and moisture.',
      },
      {
        material: 'Kiln-Dried Atlantic Cedar',
        note: 'Joinery lining recessed sample drawers for subtle tactile and olfactory warmth.',
      },
    ],
    dimensionsNote: 'Vault crown 3.9 m · Central consultation basin 2.4 m',
    featured: false,
  },
  {
    id: 'victoria-island-pavilion',
    fig: 'Fig. 07',
    title: 'Victoria Island Pavilion',
    location: 'Lagos, NG',
    city: 'Lagos',
    typology: 'Hospitality',
    areaSqm: 520,
    year: 2023,
    keyMaterials: 'Exposed Concrete, Laterite Stone, Bronze',
    image: victoriaPavilionImg,
    imageAlt: 'Victoria Island Pavilion in Lagos',
    client: 'Kora Dining & Arts',
    status: 'Completed',
    summary:
      'An intimate evening dining room and courtyard bar sheltered by perforated laterite masonry screens and deep acoustic timber baffles.',
    spatialBrief:
      'Set back from a dense urban avenue, the pavilion compresses sound and light through an elongated entrance wall before opening to a planted dining court. Perforated stone blocks allow night breezes through while filtering headlights into quiet geometric silhouettes.',
    materialNotes: [
      {
        material: 'Local Laterite Masonry',
        note: 'Hand-dressed iron-rich terracotta blocks laid in custom hit-and-miss acoustic bond.',
      },
      {
        material: 'Cast Acoustic Concrete',
        note: 'Coffered soffit panels engineered to lower evening dining reverberation.',
      },
      {
        material: 'Patinated Bronze Screen',
        note: 'Full-height folding partitions allowing the bar to open fully to the garden terrace.',
      },
    ],
    dimensionsNote: '74 dining covers · Courtyard screen height 3.8 m',
    featured: false,
  },
  {
    id: 'mayfair-limestone-flat',
    fig: 'Fig. 08',
    title: 'Mayfair Limestone Residence',
    location: 'London, UK',
    city: 'London',
    typology: 'Residential',
    areaSqm: 260,
    year: 2023,
    keyMaterials: 'Portland Stone, Limewash, Brushed Oak',
    image: mayfairLimestoneImg,
    imageAlt: 'Mayfair Limestone Residence in London',
    client: 'Private Collector',
    status: 'Completed',
    summary:
      'A lateral apartment reconfigured along a single axial enfilade linking reception salon, study library, and quiet limestone bathing suite.',
    spatialBrief:
      'To bring coherence to an awkwardly altered mansion flat, we established one uninterrupted sightline across three principal rooms framed by aligned stone portals. Pocket doors disappear completely inside thickened masonry walls housing art lighting and concealed climate diffusers.',
    materialNotes: [
      {
        material: 'English Portland Stone',
        note: 'Honed door surrounds, window reveals, and monolithic bathroom vanity slabs.',
      },
      {
        material: 'Mineral Limewash',
        note: 'Layered cool-warm neutral tone calibrated to London overcast sky light.',
      },
      {
        material: 'Brushed European Oak',
        note: 'Continuous herringbone joinery grounding the acoustic warmth of the enfilade.',
      },
    ],
    dimensionsNote: 'Axial enfilade span 18.4 m · Portal reveal depth 360 mm',
    featured: false,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'feasibility',
    num: '01',
    title: 'Feasibility',
    weeksLabel: '3–6 weeks',
    summary: 'Site reading, heritage constraints, daylight studies, and realistic programme alignment.',
    description:
      'Every commission begins on site rather than at a screen. We measure solar angles, listen to structural bones, review local planning or conservation constraints, and align your spatial brief with an honest capital envelope before a single finish is selected.',
    deliverables: [
      'Measured survey & volumetric massing audit',
      'Planning, listed-building, or coastal setback review',
      'Seasonal daylight & orientation diagramming',
      'Preliminary cost plan & phase schedule',
    ],
    milestone: 'Client sign-off on spatial envelope and budget corridor',
    primaryArtifact: 'Feasibility Dossier (24–36 pp)',
  },
  {
    id: 'schematic',
    num: '02',
    title: 'Schematic & Materiality',
    weeksLabel: '6–10 weeks',
    summary: 'Spatial sequence, architectural proportion, tactile stone and timber curation, and physical models.',
    description:
      'We develop plans, sections, and scaled basswood study models alongside physical sample trays pulled directly from quarries, mills, and lime-plaster artisans. Clients experience real stone under natural daylight before committing to technical documentation.',
    deliverables: [
      'General arrangement plans, sections & sightline studies',
      'Physical material sample board (stone, timber, plaster, metal)',
      'Lighting hierarchy & natural aperture choreography',
      'Bespoke furniture, hearth & kitchen massing sketches',
    ],
    milestone: 'Approval of architectural language & full material palette',
    primaryArtifact: 'Schematic Monograph & Sample Box',
  },
  {
    id: 'technical',
    num: '03',
    title: 'Technical & Permitting',
    weeksLabel: '8–16 weeks',
    summary: 'Full statutory submissions, structural coordination, tender drawings, and bespoke joinery packages.',
    description:
      'This stage translates proportion into buildable precision. Working closely with structural, acoustic, and environmental engineers, we draw every shadow gap, stone joint, threshold rebate, and concealed service slot so craftspeople build without improvisation.',
    deliverables: [
      'Statutory planning & building control submission sets',
      '1:5 and 1:10 architectural joinery & stone junction details',
      'Coordinated MEP, radiant floor & concealed lighting drawings',
      'Contractor tender package & line-item bid evaluation',
    ],
    milestone: 'Statutory approval granted & preferred contractor appointed',
    primaryArtifact: 'Construction Tender Package (RIBA 4 equivalent)',
  },
  {
    id: 'supervision',
    num: '04',
    title: 'Site Supervision',
    weeksLabel: '16–40 weeks',
    summary: 'On-site quality stewardship, mock-up inspections, artisan coordination, and final handover.',
    description:
      'Our studio remains actively present through demolition, masonry pours, plaster sample walls, and final stone sealing. We inspect off-site timber and bronze workshops, adjust lighting scenes at dusk, and optionally oversee furniture placement and art hanging.',
    deliverables: [
      'Fortnightly site inspections & architectural instruction notes',
      'Full-scale sample panel reviews (plaster tint, concrete grain)',
      'Workshop inspections for bespoke joinery & metalwork',
      'Snagging schedule, lighting commissioning & maintenance guide',
    ],
    milestone: 'Practical completion & archival handover dossier',
    primaryArtifact: 'As-Built Manual & Material Care Ledger',
  },
];

export const MATERIAL_SAMPLES: MaterialSample[] = [
  {
    id: 'lioz-limestone',
    code: 'MAT. 01',
    name: 'Honed Lioz Limestone',
    origin: 'Sintras & Pero Pinheiro, Portugal',
    finish: 'Water-honed matte with eased arris edges',
    swatchClass: 'swatch-limestone',
    patina: 'Softens subtly around frequent footfall, deepening its fossil warmth.',
    application: 'Floor paving, sculptural stair treads, monolithic basins',
  },
  {
    id: 'lime-plaster',
    code: 'MAT. 02',
    name: 'Slaked Lime Plaster',
    origin: 'Hand-mixed with crushed marble aggregate',
    finish: 'Four-coat trowel texture, zero synthetic sheen',
    swatchClass: 'swatch-plaster',
    patina: 'Breathable mineral surface that regulates humidity and softens acoustics.',
    application: 'Interior walls, deep window reveals, vaulted ceilings',
  },
  {
    id: 'fluted-iroko',
    code: 'MAT. 03',
    name: 'Fluted Iroko Timber',
    origin: 'FSC-certified West African forestry',
    finish: 'Wire-brushed raw oil, vertical architectural flutes',
    swatchClass: 'swatch-iroko',
    patina: 'Maturing from honeyed amber toward warm umber in dappled sun.',
    application: 'Exterior privacy screens, courtyard doors, acoustic baffles',
  },
  {
    id: 'aged-bronze',
    code: 'MAT. 04',
    name: 'Oil-Rubbed Aged Bronze',
    origin: 'Hand-finished in East London foundry',
    finish: 'Unlacquered living patina waxed by hand',
    swatchClass: 'swatch-bronze',
    patina: 'Brightens quietly along touch points, handrails, and shelving edges.',
    application: 'Archival shelving, pivot door hardware, window glazing bars',
  },
  {
    id: 'pressed-terracotta',
    code: 'MAT. 05',
    name: 'Hand-Pressed Terracotta',
    origin: 'Wood-fired kilns, Alentejo & Ogun State',
    finish: 'Unglazed matte earth clay, beeswax sealed',
    swatchClass: 'swatch-terracotta',
    patina: 'Absorbs warm tonal variation across seasons and sunlight exposure.',
    application: 'Loggia terraces, courtyard thresholds, hearth surrounds',
  },
  {
    id: 'board-concrete',
    code: 'MAT. 06',
    name: 'Board-Formed Concrete',
    origin: 'Site-cast using rough-sawn pine formwork',
    finish: 'Natural horizontal grain, un-painted structural face',
    swatchClass: 'swatch-concrete',
    patina: 'Holds crisp timber memory and weathers with quiet monolithic gravity.',
    application: 'Cantilevered soffits, perimeter courtyard walls, structural lintels',
  },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'concept',
    label: 'Concept & Interior Direction',
    shortLabel: 'Concept & Interior',
    description:
      'Feasibility, spatial layout, material palette, bespoke joinery direction, and finish schedules for local executive delivery.',
    rateMultiplier: 0.65,
    weekMultiplier: 0.6,
    feeNote: 'Indicative 6.5% – 8% of build cost',
  },
  {
    id: 'full',
    label: 'Full Architectural Scope',
    shortLabel: 'Full Architectural',
    description:
      'End-to-end architectural and interior service from feasibility and statutory permitting through tender and site supervision.',
    rateMultiplier: 1.0,
    weekMultiplier: 1.0,
    feeNote: 'Indicative 10% – 13% of build cost',
  },
  {
    id: 'turnkey',
    label: 'Turnkey & Furniture Curation',
    shortLabel: 'Turnkey & Curation',
    description:
      'Full architectural scope plus custom furniture commissioning, lighting scenes, antique sourcing, textiles, and final dressing.',
    rateMultiplier: 1.28,
    weekMultiplier: 1.15,
    feeNote: 'Indicative 13% – 16% of build cost',
  },
];

export const STUDIO_OFFICES: StudioOffice[] = [
  {
    city: 'London',
    district: 'Clerkenwell',
    address: '14 St John’s Square, EC1V 4JJ',
    coordinates: '51.5225° N, 0.1029° W',
    email: 'london@ateliervane.studio',
    phone: '+44 20 7946 0418',
    focus: 'Principal studio, European residential & cultural commissions',
  },
  {
    city: 'Lisbon',
    district: 'Santos',
    address: 'Rua da Boavista 84, 1200-068',
    coordinates: '38.7078° N, 9.1528° W',
    email: 'lisbon@ateliervane.studio',
    phone: '+351 21 049 2831',
    focus: 'Iberian heritage restoration, limestone sourcing & hospitality',
  },
  {
    city: 'Lagos',
    district: 'Ikoyi',
    address: '22 Bourdillon Road, Lagos',
    coordinates: '6.4474° N, 3.4359° E',
    email: 'lagos@ateliervane.studio',
    phone: '+234 1 271 8402',
    focus: 'Tropical courtyard architecture & West African patronage',
  },
];

const TYPOLOGY_CONFIG: Record<
  Typology,
  {
    baseBuildCostPerSqm: number;
    baseWeeks: [number, number, number, number];
    feeFactor: number;
    benchmarkPct: [number, number];
  }
> = {
  Residential: {
    baseBuildCostPerSqm: 4400,
    baseWeeks: [4, 7, 10, 22],
    feeFactor: 0.112,
    benchmarkPct: [10, 12.5],
  },
  Hospitality: {
    baseBuildCostPerSqm: 5100,
    baseWeeks: [5, 9, 13, 28],
    feeFactor: 0.105,
    benchmarkPct: [9.5, 12],
  },
  'Cultural & Retail': {
    baseBuildCostPerSqm: 4750,
    baseWeeks: [4, 6, 11, 18],
    feeFactor: 0.108,
    benchmarkPct: [10, 12.5],
  },
};

export function formatCurrencyGbp(value: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(Math.round(value / 1000) * 1000);
}

export function estimateScope(
  typology: Typology,
  areaSqm: number,
  tierId: ServiceTierId
): ScopeEstimate {
  const config = TYPOLOGY_CONFIG[typology];
  const tier = SERVICE_TIERS.find((t) => t.id === tierId) ?? SERVICE_TIERS[1];

  const areaScale = Math.max(0.78, Math.min(1.85, 0.78 + (areaSqm - 120) / 1080));
  const phaseFactors =
    tierId === 'concept'
      ? [0.95, 1.0, 0.45, 0.0]
      : tierId === 'turnkey'
      ? [1.0, 1.15, 1.1, 1.12]
      : [1.0, 1.0, 1.0, 1.0];

  const p1 = Math.max(2, Math.round(config.baseWeeks[0] * (0.85 + (areaScale - 0.78) * 0.45) * phaseFactors[0]));
  const p2 = Math.max(4, Math.round(config.baseWeeks[1] * (0.82 + (areaScale - 0.78) * 0.52) * phaseFactors[1]));
  const p3 = Math.max(3, Math.round(config.baseWeeks[2] * (0.8 + (areaScale - 0.78) * 0.6) * phaseFactors[2]));
  const p4 =
    tierId === 'concept'
      ? 0
      : Math.max(12, Math.round(config.baseWeeks[3] * (0.78 + (areaScale - 0.78) * 0.68) * phaseFactors[3]));

  const sumWeeks = p1 + p2 + p3 + p4;
  const totalWeeksMin = Math.max(8, sumWeeks - 3);
  const totalWeeksMax = sumWeeks + 4;

  // Economy of scale on larger floor plates
  const unitFeeDiscount = 1 - Math.min(0.18, ((areaSqm - 120) / 1080) * 0.18);
  const estimatedBuildCost = areaSqm * config.baseBuildCostPerSqm * unitFeeDiscount;
  const rawFee = estimatedBuildCost * config.feeFactor * tier.rateMultiplier;

  const feeMinGbp = Math.round((rawFee * 0.9) / 1000) * 1000;
  const feeMaxGbp = Math.round((rawFee * 1.12) / 1000) * 1000;

  const pctLow = (config.benchmarkPct[0] * tier.rateMultiplier).toFixed(1).replace(/\.0$/, '');
  const pctHigh = (config.benchmarkPct[1] * tier.rateMultiplier).toFixed(1).replace(/\.0$/, '');

  return {
    typology,
    areaSqm,
    tier: tierId,
    tierLabel: tier.label,
    phases: [
      { label: 'Feasibility', short: '01 Feasibility', weeks: p1 },
      { label: 'Schematic & Materiality', short: '02 Schematic', weeks: p2 },
      { label: 'Technical & Permitting', short: '03 Technical', weeks: p3 },
      { label: 'Site Supervision', short: '04 Supervision', weeks: p4 },
    ],
    totalWeeksMin,
    totalWeeksMax,
    feeMinGbp,
    feeMaxGbp,
    feeBenchmarkPct: `${pctLow}%–${pctHigh}%`,
  };
}
