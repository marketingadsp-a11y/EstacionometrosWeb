export type PageId = 'inicio' | 'servicios' | 'transparencia' | 'apoyos' | 'contacto' | 'admin';

export interface DocLink {
  id: string;
  title: string;
  url: string;
  year?: string;
  format: 'PDF' | 'WORD' | 'NUBE' | 'ENLACE';
  secondaryUrl?: string;
  secondaryFormat?: 'WORD' | 'PDF';
}

export interface ServiceRubro {
  id: string;
  number: number;
  title: string;
  description?: string;
  documents: DocLink[];
}

export interface Articulo8Inciso {
  id: string;
  letter: string;
  title: string;
  responseText?: string;
  lastUpdated?: string;
  documents: DocLink[];
}

export interface Articulo8Fraccion {
  id: string;
  roman: string;
  title: string;
  summary?: string;
  incisos: Articulo8Inciso[];
}

export interface InfractionRule {
  id: string;
  clave: string;
  description: string;
  umaCount: number;
  hasDiscount: boolean;
  discountNote?: string;
}

export interface PermitPlan {
  id: string;
  name: string;
  modality: 'Medio Tiempo' | 'Tiempo Completo';
  period: 'Mensual' | 'Trimestral' | 'Semestral';
  priceMx: number;
}

export interface CoinRate {
  coinMx: number;
  minutes: number;
  label: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
}

export interface CommitteeSession {
  id: string;
  number: string;
  date: string;
  time: string;
  location: string;
  subject: string;
  pdfUrl: string;
}

export interface SupportAlbum {
  id: string;
  year: string;
  title: string;
  photoCount: number;
  thumbUrl: string;
  externalUrl: string;
  summary: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  linkText?: string;
  linkUrl?: string;
}

export interface CustomSection {
  id: string;
  targetPage: PageId | 'todas';
  type: 'comunicado' | 'tarjetas' | 'tabla' | 'documentos';
  kicker: string;
  title: string;
  subtitle: string;
  visible: boolean;
  items: CustomSectionItem[];
}

export interface ThemeConfig {
  presetId: 'esmeralda_jalisco' | 'lapis_institucional' | 'terracota_zapotlan' | 'pizarra_sobria' | 'personalizado';
  primaryColor: string;
  accentColor: string;
  canvasBg: string;
  surfaceBg: string;
  darkMode: boolean;
  fontPairing: 'fraunces_jakarta' | 'playfair_public' | 'outfit_dmsans';
  density: 'compacta' | 'estandar' | 'amplia';
  borderStyle: 'institucional' | 'suave';
  baseAssetDomain: string;
  showUtilityRibbon: boolean;
  showTariffCalculator: boolean;
  showSocialMandateBanner: boolean;
}

export interface CmsState {
  version: string;
  institution: {
    shortName: string;
    fullName: string;
    municipality: string;
    state: string;
    createdDate: string;
    reformDate: string;
    mission: string;
    vision: string;
    socialDistributionLaw: string;
    socialPercentageInstitutions: number;
    socialPercentageMunicipality: number;
    videoUrl: string;
    pntUrl: string;
    pntDirectObligationsUrl: string;
    sujetoObligadoId: string;
    entidadId: string;
    financialStatementsCloudUrl: string;
    gobiernosMxUrl: string;
  };
  contact: {
    address: string;
    portalName: string;
    postalCode: string;
    city: string;
    phone: string;
    email: string;
    officeHours: string;
    infractionPaymentHours: string;
    transparencyUnitHead: string;
    transparencyUnitHours: string;
    banorteCep: string;
    banbajioService: string;
  };
  services: {
    totalMeters: number;
    zoneDescription: string;
    weekdayHours: string;
    saturdayHours: string;
    holidayNote: string;
    hourlyRateMx: number;
    tariffYear: number;
    umaValueMx: number;
    acceptedCoinsNote: string;
    coinRates: CoinRate[];
    permitPlans: PermitPlan[];
    infractions: InfractionRule[];
    rubros: ServiceRubro[];
  };
  transparency: {
    articleTitle: string;
    articleSubtitle: string;
    fracciones: Articulo8Fraccion[];
    committeeTitle: string;
    committeeMembers: CommitteeMember[];
    committeeSessions: CommitteeSession[];
    privacyDocs: DocLink[];
  };
  supportGallery: {
    title: string;
    subtitle: string;
    albums: SupportAlbum[];
  };
  customSections: CustomSection[];
  theme: ThemeConfig;
}
