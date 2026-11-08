import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Cloud,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Search,
  Users,
  X,
} from 'lucide-react';
import { CmsState, DocLink } from '../types/cms';
import { filterArticulo8Fracciones, resolveDocumentUrl } from '../utils/cmsLogic';
import { CustomSectionsRenderer } from './CustomSectionsRenderer';

interface TransparenciaViewProps {
  state: CmsState;
  initialAnchor?: string;
  onInspectDoc: (doc: DocLink, contextLabel: string) => void;
  onOpenAdmin: (initialTab?: string) => void;
}

export const TransparenciaView: React.FC<TransparenciaViewProps> = ({
  state,
  initialAnchor,
  onInspectDoc,
  onOpenAdmin,
}) => {
  const { transparency, institution, contact, theme } = state;
  const [searchQuery, setSearchQuery] = useState('');
  const [openFracciones, setOpenFracciones] = useState<Record<string, boolean>>({});
  const [comiteOpen, setComiteOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!initialAnchor) return;
    if (initialAnchor === 'comite-transparencia') {
      setComiteOpen(true);
      setTimeout(() => {
        const el = document.getElementById('comite-transparencia');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (initialAnchor.startsWith('frac-')) {
      setOpenFracciones((prev) => ({ ...prev, [initialAnchor]: true }));
      setTimeout(() => {
        const el = document.getElementById(initialAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [initialAnchor]);

  const filteredFracciones = filterArticulo8Fracciones(
    transparency.fracciones,
    searchQuery,
    'TODAS'
  );

  const isSearching = searchQuery.trim().length > 0;

  const toggleFraccion = (id: string) => {
    setOpenFracciones((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const f of transparency.fracciones) {
      next[f.id] = true;
    }
    setOpenFracciones(next);
    setComiteOpen(true);
  };

  const collapseAll = () => {
    setOpenFracciones({});
    setComiteOpen(false);
  };

  return (
    <div className="bg-[#F2F3F5] pb-16 dark:bg-slate-950">
      {/* =====================================================================
          HERO BANNER — MATCHING SCREENSHOT 2 ("Artículo 8 / Información Fundamental - General")
         ===================================================================== */}
      <section className="relative w-full overflow-hidden bg-slate-900">
        <img
          src="/official/servicio-parquimetro.jpeg"
          alt="Artículo 8 — Información Fundamental General"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative mx-auto flex min-h-[240px] max-w-5xl flex-col items-center justify-center px-6 py-12 text-center text-white sm:min-h-[270px]">
          <h1 className="font-display-cms text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl">
            Artículo 8
          </h1>
          <p className="mt-2.5 text-lg font-bold text-white/95 sm:text-2xl">
            Información Fundamental - General
          </p>
          <p className="mt-1.5 max-w-2xl text-sm font-medium text-white/90 sm:text-base">
            Es Información fundamental, obligatoria para todos los sujetos obligados:
          </p>
        </div>
      </section>

      {/* =====================================================================
          MAIN CENTERED ACCORDION LIST (FRACCIONES I A XIV + COMITÉ)
         ===================================================================== */}
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Statutory Section Lead Heading */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-lg font-extrabold leading-snug text-slate-900 sm:text-xl dark:text-slate-100">
            1. Es información fundamental, obligatoria para todos los sujetos obligados, la siguiente:
          </h2>

          <div className="flex items-center gap-2 text-xs font-semibold shrink-0">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Expandir todo
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Contraer todo
            </button>
          </div>
        </div>

        {/* Clean Filter Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="pointer-events-none absolute top-3 left-4 h-4 w-4 text-slate-400" />
            <input
              type="text"
              aria-label="Filtrar fracciones, incisos o documentos del Artículo 8"
              placeholder="Buscar en el Artículo 8 (ej. Pólizas de cheques, Nóminas, Presupuesto, Reglamentos, Viáticos)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-white py-2.5 pr-10 pl-11 text-xs font-medium text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-[#0B2447] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar filtro"
                className="absolute top-2.5 right-3.5 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Vertical Stack of Rounded White Cards (Fracciones I to XIV) */}
        <div className="space-y-3.5">
          {filteredFracciones.length === 0 ? (
            <div className="rounded-2xl border border-slate-300 bg-white p-10 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                No se encontraron resultados para &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 rounded-lg bg-[#0B2447] px-4 py-2 text-xs font-bold text-white hover:bg-[#163a6c]"
              >
                Mostrar todas las fracciones (I a XIV)
              </button>
            </div>
          ) : (
            filteredFracciones.map((frac) => {
              const isOpen = isSearching || !!openFracciones[frac.id];
              const totalDocs = frac.incisos.reduce(
                (acc, inc) => acc + inc.documents.length,
                0
              );

              return (
                <article
                  key={frac.id}
                  id={frac.id}
                  className={`overflow-hidden rounded-[18px] border bg-white transition-all dark:bg-slate-900 ${
                    isOpen
                      ? 'border-slate-400 shadow-md dark:border-slate-700'
                      : 'border-slate-300/90 shadow-2xs hover:border-slate-400 dark:border-slate-800'
                  }`}
                >
                  {/* Accordion Card Trigger matching screenshots */}
                  <button
                    type="button"
                    onClick={() => toggleFraccion(frac.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                  >
                    <span className="text-[13.5px] font-bold leading-relaxed text-slate-950 sm:text-sm dark:text-slate-100">
                      {frac.roman}. {frac.title}
                    </span>

                    <span className="flex items-center gap-2 shrink-0">
                      {totalDocs > 0 && (
                        <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 font-mono-cms text-[11px] font-semibold text-slate-600 tabular-nums sm:inline-block dark:bg-slate-800 dark:text-slate-300">
                          {totalDocs} {totalDocs === 1 ? 'enlace' : 'enlaces'}
                        </span>
                      )}
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-[#F43F0C]" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      )}
                    </span>
                  </button>

                  {/* Expanded Content: Incisos + Responses + All Official Document Links */}
                  {isOpen && (
                    <div className="border-t border-slate-200 bg-slate-50/60 px-6 py-5 dark:border-slate-800 dark:bg-slate-950/50">
                      {/* Quick Inciso Jump Pills when > 3 incisos */}
                      {frac.incisos.length > 3 && (
                        <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
                          <span className="mr-1 text-[11px] font-bold text-slate-500">
                            Incisos:
                          </span>
                          {frac.incisos.map((inc) => (
                            <a
                              key={inc.id}
                              href={`#${inc.id}`}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono-cms text-[11px] font-bold text-slate-700 transition-colors hover:border-[#F43F0C] hover:text-[#F43F0C] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              {inc.letter}
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                        {frac.incisos.map((inc) => {
                          const isSingleDirectBlock =
                            frac.incisos.length === 1 &&
                            (inc.letter === frac.roman || inc.letter === 'Único');

                          return (
                            <div
                              key={inc.id}
                              id={inc.id}
                              className="py-4 first:pt-0 last:pb-0 space-y-3"
                            >
                              {!isSingleDirectBlock && (
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="text-xs font-bold leading-relaxed text-slate-900 sm:text-[13px] dark:text-slate-100">
                                    <span className="mr-2 inline-block rounded bg-[#0B2447] px-2 py-0.5 font-mono-cms text-[11px] font-bold text-white">
                                      {inc.letter}
                                    </span>
                                    {inc.title}
                                  </h3>

                                  {inc.lastUpdated && (
                                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                      {inc.lastUpdated}
                                    </span>
                                  )}
                                </div>
                              )}

                              {inc.responseText && (
                                <div className="whitespace-pre-line rounded-lg border border-slate-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                                  {inc.responseText}
                                </div>
                              )}

                            {inc.documents.length > 0 && (
                              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                                {inc.documents.map((doc) => {
                                  const primaryUrl = resolveDocumentUrl(
                                    doc.url,
                                    theme.baseAssetDomain
                                  );
                                  const secondaryUrl = doc.secondaryUrl
                                    ? resolveDocumentUrl(
                                        doc.secondaryUrl,
                                        theme.baseAssetDomain
                                      )
                                    : undefined;

                                  const isCloud = doc.format === 'NUBE';

                                  return (
                                    <div
                                      key={doc.id}
                                      className="flex flex-col justify-between gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900"
                                    >
                                      <div className="flex items-start gap-2.5">
                                        {isCloud ? (
                                          <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                                        ) : (
                                          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F0C]" />
                                        )}
                                        <div className="min-w-0 flex-1">
                                          <a
                                            href={primaryUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs font-bold leading-snug text-slate-900 hover:text-[#F43F0C] hover:underline dark:text-slate-100"
                                          >
                                            {doc.title}
                                          </a>
                                          {(doc.format !== 'NUBE' || doc.secondaryFormat || doc.year) && (
                                            <p className="mt-0.5 text-[11px] text-slate-500">
                                              {doc.format !== 'NUBE' && <span>{doc.format}</span>}
                                              {doc.secondaryFormat && (
                                                <span>
                                                  {doc.format !== 'NUBE' ? ' + ' : ''}
                                                  {doc.secondaryFormat}
                                                </span>
                                              )}
                                              {doc.year && (
                                                <span className="tabular-nums">
                                                  {doc.format !== 'NUBE' || doc.secondaryFormat
                                                    ? ` · ${doc.year}`
                                                    : doc.year}
                                                </span>
                                              )}
                                            </p>
                                          )}
                                        </div>
                                      </div>

                                      <div className="flex flex-wrap items-center justify-end gap-1.5 border-t border-slate-100 pt-2 text-[11px] dark:border-slate-800">
                                        <a
                                          href={primaryUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 rounded-md bg-[#0B2447] px-2.5 py-1 font-bold text-white transition-colors hover:bg-[#163a6c]"
                                        >
                                          <span>Abrir</span>
                                          <ExternalLink className="h-3 w-3" />
                                        </a>

                                        {secondaryUrl && (
                                          <a
                                            href={secondaryUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                          >
                                            <Download className="h-3 w-3" />
                                            <span>{doc.secondaryFormat || 'WORD'}</span>
                                          </a>
                                        )}

                                        <button
                                          type="button"
                                          onClick={() =>
                                            onInspectDoc(
                                              doc,
                                              `Art. 8 Fracción ${frac.roman} (${inc.letter})`
                                            )
                                          }
                                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                                          title="Ver ficha y vista previa del documento"
                                        >
                                          <Eye className="h-3 w-3" />
                                          <span>Ficha</span>
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}

          {/* =====================================================================
              COMITÉ DE TRANSPARENCIA & UNIDAD DE TRANSPARENCIA ACCORDION CARD
             ===================================================================== */}
          <article
            id="comite-transparencia"
            className={`overflow-hidden rounded-[18px] border bg-white transition-all dark:bg-slate-900 ${
              comiteOpen
                ? 'border-slate-400 shadow-md dark:border-slate-700'
                : 'border-slate-300/90 shadow-2xs hover:border-slate-400 dark:border-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => setComiteOpen((prev) => !prev)}
              aria-expanded={comiteOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
            >
              <span className="flex items-center gap-2.5 text-[13.5px] font-bold leading-relaxed text-slate-950 sm:text-sm dark:text-slate-100">
                <Users className="h-4 w-4 shrink-0 text-[#0B2447] dark:text-slate-300" />
                <span>
                  {transparency.committeeTitle} — Integrantes, Actas de Sesión y Unidad de Transparencia
                </span>
              </span>

              <span className="flex items-center gap-2 shrink-0">
                <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 font-mono-cms text-[11px] font-semibold text-slate-600 sm:inline-block dark:bg-slate-800 dark:text-slate-300">
                  {transparency.committeeSessions.length} Actas PDF
                </span>
                {comiteOpen ? (
                  <ChevronDown className="h-4 w-4 text-[#F43F0C]" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </span>
            </button>

            {comiteOpen && (
              <div className="border-t border-slate-200 bg-slate-50/60 px-6 py-5 space-y-5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Committee Members */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Integrantes Oficiales del Comité
                    </h3>
                    <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                      {transparency.committeeMembers.map((member) => (
                        <li key={member.id} className="py-2.5 first:pt-0 last:pb-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            {member.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                            {member.role}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 border-t border-slate-100 pt-3 text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      <p>
                        <strong>Unidad de Transparencia:</strong> {contact.address} · Tel.{' '}
                        {contact.phone} · {contact.transparencyUnitHours}
                      </p>
                    </div>
                  </div>

                  {/* Committee Sessions PDFs */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                      Actas de Sesiones Ordinarias (PDF)
                    </h3>
                    <div className="mt-3 space-y-2.5">
                      {transparency.committeeSessions.map((ses) => {
                        const resolvedPdf = resolveDocumentUrl(
                          ses.pdfUrl,
                          theme.baseAssetDomain
                        );
                        return (
                          <div
                            key={ses.id}
                            className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                          >
                            <div>
                              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                {ses.number} · {ses.date} ({ses.time})
                              </p>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                                {ses.subject} — {ses.location}
                              </p>
                            </div>
                            <div>
                              <a
                                href={resolvedPdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-md bg-[#0B2447] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#163a6c]"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                <span>Abrir Acta PDF</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>

        {/* Custom CMS Sections for Transparencia */}
        <div className="mt-8">
          <CustomSectionsRenderer
            sections={state.customSections}
            currentPage="transparencia"
            baseAssetDomain={theme.baseAssetDomain}
            onEditSection={() => onOpenAdmin('secciones')}
          />
        </div>
      </div>
    </div>
  );
};
