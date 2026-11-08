import {
  Articulo8Fraccion,
  CmsState,
  InfractionRule,
  ServiceRubro,
  ThemeConfig,
} from '../types/cms';

export interface ThemePresetDefinition {
  id: ThemeConfig['presetId'];
  name: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  canvasBg: string;
  surfaceBg: string;
}

export const THEME_PRESETS: ThemePresetDefinition[] = [
  {
    id: 'esmeralda_jalisco',
    name: 'Cívico Esmeralda y Pizarra Clara',
    description: 'Contraste limpio de alta legibilidad con verde institucional y superficie blanca nítida.',
    primaryColor: '#065f46',
    accentColor: '#0284c7',
    canvasBg: '#f8fafc',
    surfaceBg: '#ffffff',
  },
  {
    id: 'lapis_institucional',
    name: 'Azul Institucional PNT / ITEI',
    description: 'Azul profundo gubernamental con fondos neutros claros para máxima claridad.',
    primaryColor: '#1e3a8a',
    accentColor: '#0d9488',
    canvasBg: '#f8fafc',
    surfaceBg: '#ffffff',
  },
  {
    id: 'terracota_zapotlan',
    name: 'Cantera y Terracota Patrimonial',
    description: 'Inspirado en los portales del Centro Histórico de Ciudad Guzmán.',
    primaryColor: '#9a3412',
    accentColor: '#065f46',
    canvasBg: '#fafaf9',
    surfaceBg: '#ffffff',
  },
  {
    id: 'pizarra_sobria',
    name: 'Pizarra Ejecutiva de Auditoría',
    description: 'Sobriedad ejecutiva de alto contraste para lectura técnica y contable.',
    primaryColor: '#0f172a',
    accentColor: '#0284c7',
    canvasBg: '#f1f5f9',
    surfaceBg: '#ffffff',
  },
];

/**
 * Normalizes document URLs from the legacy Joomla site so relative paths
 * (/media/..., /images/...) resolve cleanly against the configured base domain.
 */
export function resolveDocumentUrl(rawUrl: string, baseAssetDomain = 'https://estacionometroszapotlan.org.mx'): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('#') || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return trimmed;
  }
  const cleanBase = (baseAssetDomain || 'https://estacionometroszapotlan.org.mx').replace(/\/+$/, '');
  if (trimmed.startsWith('http://estacionometroszapotlan.org.mx')) {
    return trimmed
      .replace(/^http:\/\/estacionometroszapotlan\.org\.mx\/+/, `${cleanBase}/`)
      .replace(/([^:]\/)\/+/g, '$1');
  }
  if (trimmed.startsWith('https://estacionometroszapotlan.org.mx')) {
    return trimmed
      .replace(/^https:\/\/estacionometroszapotlan\.org\.mx\/+/, `${cleanBase}/`)
      .replace(/([^:]\/)\/+/g, '$1');
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${cleanBase}${normalizedPath}`;
}

/**
 * Calculates parking time in minutes and formatted string from coin counts.
 */
export function calculateParkingTime(
  coins: Record<number, number>,
  hourlyRateMx = 10
): { totalMx: number; totalMinutes: number; formattedTime: string } {
  const safeRate = hourlyRateMx > 0 ? hourlyRateMx : 10;
  let totalMx = 0;
  for (const [denomStr, count] of Object.entries(coins)) {
    const denom = Number(denomStr);
    const qty = Math.max(0, Math.floor(Number(count) || 0));
    if ([1, 2, 5, 10].includes(denom)) {
      totalMx += denom * qty;
    }
  }
  const totalMinutes = Math.round((totalMx / safeRate) * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  let formattedTime = '0 minutos';
  if (hours > 0 && mins > 0) {
    formattedTime = `${hours} ${hours === 1 ? 'hora' : 'horas'} ${mins} min`;
  } else if (hours > 0) {
    formattedTime = `${hours} ${hours === 1 ? 'hora' : 'horas'} (${totalMinutes} min)`;
  } else if (mins > 0) {
    formattedTime = `${mins} minutos`;
  }
  return { totalMx, totalMinutes, formattedTime };
}

/**
 * Calculates infraction fine in MXN based on UMA count and business days elapsed.
 */
export function calculateInfractionPayment(
  rule: InfractionRule,
  umaValueMx: number,
  businessDaysElapsed: number
): {
  baseAmountMx: number;
  discountPercent: number;
  discountAmountMx: number;
  finalAmountMx: number;
  discountTierLabel: string;
} {
  const safeUma = umaValueMx > 0 ? umaValueMx : 113.14;
  const days = Math.max(1, Math.floor(businessDaysElapsed || 1));
  const baseAmountMx = Number((rule.umaCount * safeUma).toFixed(2));

  let discountPercent = 0;
  let discountTierLabel = 'Sin descuento aplicable';

  if (rule.hasDiscount) {
    if (days >= 1 && days <= 5) {
      discountPercent = 70;
      discountTierLabel = '70% de descuento (1º al 5º día hábil)';
    } else if (days >= 6 && days <= 10) {
      discountPercent = 50;
      discountTierLabel = '50% de descuento (6º al 10º día hábil)';
    } else {
      discountPercent = 0;
      discountTierLabel = 'Plazo de descuento vencido (más de 10 días hábiles)';
    }
  }

  const discountAmountMx = Number(((baseAmountMx * discountPercent) / 100).toFixed(2));
  const finalAmountMx = Number((baseAmountMx - discountAmountMx).toFixed(2));

  return {
    baseAmountMx,
    discountPercent,
    discountAmountMx,
    finalAmountMx,
    discountTierLabel,
  };
}

function normalizeSearchText(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Filters the 26 institutional service rubros by search text, year, and document format.
 */
export function filterServiceRubros(
  rubros: ServiceRubro[],
  query: string,
  yearFilter = 'TODOS',
  formatFilter = 'TODOS'
): ServiceRubro[] {
  const q = normalizeSearchText(query);
  const yr = (yearFilter || 'TODOS').trim().toUpperCase();
  const fmt = (formatFilter || 'TODOS').trim().toUpperCase();

  return rubros
    .map((rubro) => {
      const rubroMatchesQuery =
        !q ||
        normalizeSearchText(rubro.title).includes(q) ||
        normalizeSearchText(rubro.description || '').includes(q) ||
        `${rubro.number}`.includes(q);

      const filteredDocs = rubro.documents.filter((doc) => {
        const matchesYear = yr === 'TODOS' || doc.year === yr || doc.title.includes(yr);
        const matchesFormat = fmt === 'TODOS' || doc.format === fmt || doc.secondaryFormat === fmt;
        const matchesDocQuery =
          !q ||
          rubroMatchesQuery ||
          normalizeSearchText(doc.title).includes(q) ||
          normalizeSearchText(doc.year || '').includes(q);
        return matchesYear && matchesFormat && matchesDocQuery;
      });

      return {
        ...rubro,
        documents: filteredDocs,
      };
    })
    .filter((r) => r.documents.length > 0);
}

/**
 * Filters Articulo 8 fractions and incisos by search query and fraction Roman numeral.
 */
export function filterArticulo8Fracciones(
  fracciones: Articulo8Fraccion[],
  query: string,
  romanFilter = 'TODAS'
): Articulo8Fraccion[] {
  const q = normalizeSearchText(query);
  const rf = (romanFilter || 'TODAS').trim();

  return fracciones
    .filter((f) => rf === 'TODAS' || f.roman === rf)
    .map((f) => {
      if (!q) return f;
      const fracHeaderMatches =
        normalizeSearchText(f.title).includes(q) ||
        normalizeSearchText(f.roman).includes(q) ||
        normalizeSearchText(f.summary || '').includes(q);

      if (fracHeaderMatches) return f;

      const matchingIncisos = f.incisos.filter((inc) => {
        const incMatch =
          normalizeSearchText(inc.letter).includes(q) ||
          normalizeSearchText(inc.title).includes(q) ||
          normalizeSearchText(inc.responseText || '').includes(q);
        const docMatch = inc.documents.some((d) => normalizeSearchText(d.title).includes(q));
        return incMatch || docMatch;
      });

      return {
        ...f,
        incisos: matchingIncisos,
      };
    })
    .filter((f) => f.incisos.length > 0);
}

/**
 * Aggregates real document and obligation metrics across the CMS state.
 */
export function getTransparencyStats(state: CmsState) {
  const totalRubros = state.services.rubros.length;
  const totalRubroDocs = state.services.rubros.reduce((acc, r) => acc + r.documents.length, 0);
  const totalArt8Fracciones = state.transparency.fracciones.length;
  const totalArt8Incisos = state.transparency.fracciones.reduce((acc, f) => acc + f.incisos.length, 0);
  const totalArt8Docs = state.transparency.fracciones.reduce(
    (acc, f) => acc + f.incisos.reduce((sum, i) => sum + i.documents.length, 0),
    0
  );
  const totalPrivacyDocs = state.transparency.privacyDocs.length;
  const totalSupportPhotos = state.supportGallery.albums.reduce((acc, a) => acc + a.photoCount, 0);

  return {
    totalRubros,
    totalRubroDocs,
    totalArt8Fracciones,
    totalArt8Incisos,
    totalArt8Docs,
    totalPrivacyDocs,
    totalSupportPhotos,
    totalDocumentsAll: totalRubroDocs + totalArt8Docs + totalPrivacyDocs + state.transparency.committeeSessions.length,
  };
}

export interface GlobalSearchResultItem {
  id: string;
  category: 'TRAMITE' | 'RUBRO' | 'ARTICULO_8' | 'PRIVACIDAD';
  categoryLabel: string;
  title: string;
  subtitle: string;
  page: 'inicio' | 'servicios' | 'transparencia' | 'apoyos' | 'contacto';
  anchor?: string;
  docUrl?: string;
  docFormat?: string;
}

/**
 * Performs an instant unified search across all 26 Rubros, Articulo 8 Fracciones I-XIV,
 * Privacy documents, and Citizen Services (Tariffs, Permits, Infractions).
 */
export function globalPortalSearch(state: CmsState, rawQuery: string): GlobalSearchResultItem[] {
  const q = normalizeSearchText(rawQuery);
  if (!q) return [];

  const results: GlobalSearchResultItem[] = [];

  // 1. Check Citizen Services keywords (Tariffs, Permits, Infractions, Banks)
  if (
    'tarifa parquimetro moneda horario costo hora permiso mensual trimestral semestral'.includes(q) ||
    q.includes('tarifa') ||
    q.includes('parqu') ||
    q.includes('horario') ||
    q.includes('permiso') ||
    q.includes('moneda')
  ) {
    results.push({
      id: 'srv-tarifas-horarios',
      category: 'TRAMITE',
      categoryLabel: 'Parquímetros y Tarifas',
      title: `Horarios, Tarifa ($${state.services.hourlyRateMx.toFixed(2)}/hr) y Permisos Anticipados`,
      subtitle: `${state.services.weekdayHours} · ${state.services.saturdayHours} · 6 planes de permiso anticipado`,
      page: 'servicios',
      anchor: 'horarios-tarifas',
    });
  }

  if (
    q.includes('multa') ||
    q.includes('infracc') ||
    q.includes('descuento') ||
    q.includes('clave') ||
    q.includes('uma') ||
    q.includes('banorte') ||
    q.includes('banbajio') ||
    q.includes('banco') ||
    q.includes('pago')
  ) {
    results.push({
      id: 'srv-infracciones',
      category: 'TRAMITE',
      categoryLabel: 'Multas y Descuentos',
      title: 'Tabulador de Claves de Infracción (I a VII), Descuentos (70% / 50%) y Pago Bancario',
      subtitle: `Banorte CEP ${state.contact.banorteCep} · BanBajío Servicio ${state.contact.banbajioService} · Calculadora UMA`,
      page: 'servicios',
      anchor: 'tabulador-infracciones',
    });
  }

  // 2. Search across all 26 Rubros and their documents
  for (const rubro of state.services.rubros) {
    const rubroMatch =
      normalizeSearchText(rubro.title).includes(q) ||
      normalizeSearchText(rubro.description || '').includes(q) ||
      `rubro ${rubro.number}` === q ||
      `${rubro.number}` === q;

    if (rubroMatch) {
      results.push({
        id: `rubro-folder-${rubro.id}`,
        category: 'RUBRO',
        categoryLabel: `Rubro ${rubro.number} (Carpeta)`,
        title: `${rubro.number}.- ${rubro.title}`,
        subtitle: `${rubro.documents.length} archivos disponibles · ${rubro.description || 'Expediente oficial'}`,
        page: 'servicios',
        anchor: rubro.id,
      });
    }

    for (const doc of rubro.documents) {
      if (
        normalizeSearchText(doc.title).includes(q) ||
        normalizeSearchText(doc.year || '').includes(q) ||
        rubroMatch
      ) {
        results.push({
          id: `rubro-doc-${doc.id}`,
          category: 'RUBRO',
          categoryLabel: `Rubro ${rubro.number} · ${rubro.title}`,
          title: doc.title,
          subtitle: `Formato ${doc.format}${doc.year ? ` · Año ${doc.year}` : ''}`,
          page: 'servicios',
          anchor: rubro.id,
          docUrl: resolveDocumentUrl(doc.url, state.theme.baseAssetDomain),
          docFormat: doc.format,
        });
      }
    }
  }

  // 3. Search across Articulo 8 Fracciones and Incisos
  for (const frac of state.transparency.fracciones) {
    for (const inc of frac.incisos) {
      const incMatches =
        normalizeSearchText(inc.title).includes(q) ||
        normalizeSearchText(inc.responseText || '').includes(q) ||
        normalizeSearchText(frac.title).includes(q);

      if (incMatches && inc.documents.length === 0) {
        results.push({
          id: `art8-inc-${inc.id}`,
          category: 'ARTICULO_8',
          categoryLabel: `Art. 8 Fracción ${frac.roman} · Inciso ${inc.letter}`,
          title: `${inc.letter} ${inc.title}`,
          subtitle: inc.responseText ? inc.responseText.slice(0, 110) + '...' : frac.title,
          page: 'transparencia',
          anchor: frac.id,
        });
      }

      for (const doc of inc.documents) {
        if (incMatches || normalizeSearchText(doc.title).includes(q)) {
          results.push({
            id: `art8-doc-${doc.id}`,
            category: 'ARTICULO_8',
            categoryLabel: `Art. 8 Fracción ${frac.roman} (${inc.letter})`,
            title: doc.title,
            subtitle: `${inc.letter} ${inc.title}`,
            page: 'transparencia',
            anchor: frac.id,
            docUrl: resolveDocumentUrl(doc.url, state.theme.baseAssetDomain),
            docFormat: doc.format,
          });
        }
      }
    }
  }

  // 4. Privacy Docs
  for (const pdoc of state.transparency.privacyDocs) {
    if (normalizeSearchText(pdoc.title).includes(q) || q.includes('privacidad') || q.includes('seguridad')) {
      results.push({
        id: `priv-${pdoc.id}`,
        category: 'PRIVACIDAD',
        categoryLabel: 'Aviso de Privacidad / Seguridad',
        title: pdoc.title,
        subtitle: `Documento oficial en formato ${pdoc.format}`,
        page: 'transparencia',
        anchor: 'avisos-privacidad',
        docUrl: resolveDocumentUrl(pdoc.url, state.theme.baseAssetDomain),
        docFormat: pdoc.format,
      });
    }
  }

  return results.slice(0, 24);
}

/**
 * Computes CSS custom properties for the selected theme configuration.
 */
export function getThemeCssVariables(theme: ThemeConfig): Record<string, string> {
  let fontDisplay = "'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif";
  let fontBody = "'Plus Jakarta Sans', system-ui, sans-serif";

  if (theme.fontPairing === 'fraunces_jakarta') {
    fontDisplay = "'Fraunces', Georgia, serif";
    fontBody = "'Plus Jakarta Sans', system-ui, sans-serif";
  } else if (theme.fontPairing === 'playfair_public') {
    fontDisplay = "'Playfair Display', Georgia, serif";
    fontBody = "'Public Sans', system-ui, sans-serif";
  }

  return {
    '--cms-primary': theme.primaryColor,
    '--cms-accent': theme.accentColor,
    '--cms-bg': theme.darkMode ? '#090d16' : theme.canvasBg,
    '--cms-surface': theme.darkMode ? '#111827' : theme.surfaceBg,
    '--cms-font-display': fontDisplay,
    '--cms-font-body': fontBody,
    '--cms-radius': theme.borderStyle === 'suave' ? '0.75rem' : '0.375rem',
  };
}

/**
 * Merges remote Articulo 8 Fracciones (from an earlier schema version) with the latest
 * statutory base Fracciones (which include all individual incisos a)-z) and descriptions),
 * while strictly preserving any user-linked or user-edited documents in every inciso.
 */
export function mergeFraccionesPreservingUserDocs(
  remoteFracciones: Articulo8Fraccion[],
  baseFracciones: Articulo8Fraccion[]
): Articulo8Fraccion[] {
  if (!Array.isArray(remoteFracciones) || remoteFracciones.length === 0) {
    return baseFracciones;
  }

  const splitLegacyIncisoIds = new Set(['f5-g', 'f5-j', 'f6-i']);

  return baseFracciones.map((baseFrac) => {
    const remoteFrac = remoteFracciones.find(
      (rf) => rf.id === baseFrac.id || rf.roman === baseFrac.roman
    );
    if (!remoteFrac || !Array.isArray(remoteFrac.incisos)) {
      return baseFrac;
    }

    const baseFracDocUrls = new Set<string>();
    for (const bInc of baseFrac.incisos) {
      for (const bDoc of bInc.documents) {
        if (bDoc.url) baseFracDocUrls.add(bDoc.url.trim());
      }
    }

    const mergedIncisos = baseFrac.incisos.map((baseInc) => {
      const remoteInc = remoteFrac.incisos.find(
        (ri) =>
          ri.id === baseInc.id ||
          ri.letter.trim().toLowerCase() === baseInc.letter.trim().toLowerCase()
      );
      if (!remoteInc || !Array.isArray(remoteInc.documents)) {
        return baseInc;
      }

      const isSplitLegacy = splitLegacyIncisoIds.has(baseInc.id);

      // Update any base documents if edited by user (for non-split incisos)
      const updatedBaseDocs = baseInc.documents.map((bDoc) => {
        if (isSplitLegacy) return bDoc;
        const remoteMatch = remoteInc.documents.find((rd) => rd.id === bDoc.id);
        return remoteMatch ? { ...bDoc, ...remoteMatch } : bDoc;
      });

      const existingIds = new Set(updatedBaseDocs.map((d) => d.id));
      const existingUrls = new Set(updatedBaseDocs.map((d) => d.url.trim()));

      // Preserve any custom/user-added documents in remoteInc
      const extraUserDocs = remoteInc.documents.filter((rd) => {
        if (!rd || !rd.url) return false;
        if (existingIds.has(rd.id) || existingUrls.has(rd.url.trim())) {
          return false;
        }
        if (isSplitLegacy) {
          // For legacy bundled incisos (f5-g, f5-j, f6-i), only keep user-created docs
          // or docs whose URL wasn't already redistributed to another inciso in baseFrac
          return rd.id.startsWith('doc-') || !baseFracDocUrls.has(rd.url.trim());
        }
        return true;
      });

      return {
        ...baseInc,
        documents: [...updatedBaseDocs, ...extraUserDocs],
      };
    });

    return {
      ...baseFrac,
      incisos: mergedIncisos,
    };
  });
}


