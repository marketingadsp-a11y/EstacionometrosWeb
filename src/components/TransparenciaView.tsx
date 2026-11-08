import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Layers,
  Plus,
  Scale,
  Search,
  ShieldCheck,
  Users,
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

type ActiveTransparenciaSection = 'TODAS' | 'COMITE' | 'PRIVACIDAD' | string;

export const TransparenciaView: React.FC<TransparenciaViewProps> = ({
  state,
  initialAnchor,
  onInspectDoc,
  onOpenAdmin,
}) => {
  const { transparency, institution, contact, theme } = state;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<ActiveTransparenciaSection>('TODAS');

  useEffect(() => {
    if (!initialAnchor) return;
    if (initialAnchor === 'comite-transparencia') {
      setSelectedSection('COMITE');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (initialAnchor === 'avisos-privacidad') {
      setSelectedSection('PRIVACIDAD');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (initialAnchor.startsWith('frac-')) {
      setSelectedSection(initialAnchor);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialAnchor]);

  const activeRomanFilter =
    selectedSection.startsWith('frac-')
      ? transparency.fracciones.find((f) => f.id === selectedSection)?.roman || 'TODAS'
      : 'TODAS';

  const filteredFracciones = filterArticulo8Fracciones(
    transparency.fracciones,
    searchQuery,
    activeRomanFilter
  );

  const showFracciones =
    selectedSection === 'TODAS' || selectedSection.startsWith('frac-');
  const showComite = selectedSection === 'TODAS' || selectedSection === 'COMITE';
  const showPrivacidad = selectedSection === 'TODAS' || selectedSection === 'PRIVACIDAD';

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + Quick Verification Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
              <span>OBLIGACIONES DE TRANSPARENCIA · ESTADO DE JALISCO</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">SUJETO OBLIGADO ID {institution.sujetoObligadoId}</span>
            </div>
            <h1 className="font-display-cms mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-slate-100">
              {transparency.articleTitle} y Comité de Transparencia
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Utiliza el índice lateral izquierdo para seleccionar directamente cualquiera de las{' '}
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                14 Fracciones (I a XIV)
              </strong>
              , el <strong className="font-semibold text-slate-900 dark:text-slate-100">Comité de Transparencia</strong>{' '}
              o los <strong className="font-semibold text-slate-900 dark:text-slate-100">Avisos de Privacidad</strong>.
            </p>
          </div>
        </div>

        {/* 3-Column Institutional Verification Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-bold text-emerald-800 uppercase dark:text-emerald-400">
              Unidad de Transparencia
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
              {contact.transparencyUnitHead}
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {contact.address} · Tel. {contact.phone}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Horario: {contact.transparencyUnitHours}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-bold text-emerald-800 uppercase dark:text-emerald-400">
              Consulta Pública PNT / ITEI
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Padrón oficial del Sujeto Obligado {institution.sujetoObligadoId}, Entidad {institution.entidadId}.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <a
                href={institution.pntDirectObligationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                <span>Obligaciones en PNT</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <a
                href={institution.pntUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:underline dark:text-slate-300"
              >
                <span>Portal PNT</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-bold text-emerald-800 uppercase dark:text-emerald-400">
              Estados Financieros y Comité
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Repositorio en la nube de Estados Financieros y Actas de Instalación.
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <a
                href={institution.financialStatementsCloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                <span>Estados Financieros (Nube)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => setSelectedSection('COMITE')}
                className="text-xs font-semibold text-slate-700 hover:underline dark:text-slate-300"
              >
                Ver Comité 2021–2024 →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Master-Detail Layout: Left Fraction Sidebar + Right Content Area */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT SIDEBAR: Fraction & Committee Navigator */}
        <aside
          aria-label="Índice del Artículo 8 y Comité de Transparencia"
          className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-20 lg:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="font-display-cms text-sm font-bold text-slate-900 dark:text-slate-100">
                Índice de Transparencia
              </h2>
              <p className="text-[11px] text-slate-500">
                Selecciona una Fracción o sección
              </p>
            </div>
            {selectedSection !== 'TODAS' && (
              <button
                type="button"
                onClick={() => setSelectedSection('TODAS')}
                className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
              >
                Ver todo
              </button>
            )}
          </div>

          <div className="mt-3 max-h-[560px] space-y-1 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => setSelectedSection('TODAS')}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                selectedSection === 'TODAS'
                  ? 'bg-emerald-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5" />
                <span>Mostrar Todo el Artículo 8</span>
              </span>
              <span className="font-mono-cms text-[11px] opacity-85">I–XIV</span>
            </button>

            <div className="pt-2 pb-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase px-2">
              Fracciones del Artículo 8
            </div>

            {transparency.fracciones.map((frac) => {
              const isSelected = selectedSection === frac.id;
              return (
                <button
                  key={frac.id}
                  type="button"
                  onClick={() => setSelectedSection(frac.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-emerald-900 font-semibold text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="line-clamp-2">
                    <strong className="font-mono-cms mr-1.5">Fracción {frac.roman}.</strong>
                    {frac.title}
                  </span>
                  <span
                    className={`font-mono-cms shrink-0 text-[11px] tabular-nums ${
                      isSelected ? 'text-emerald-100' : 'text-slate-400'
                    }`}
                  >
                    {frac.incisos.length}
                  </span>
                </button>
              );
            })}

            <div className="pt-3 pb-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase px-2">
              Órganos y Privacidad
            </div>

            <button
              type="button"
              onClick={() => setSelectedSection('COMITE')}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                selectedSection === 'COMITE'
                  ? 'bg-emerald-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span>Comité de Transparencia 2021–2024</span>
              <span className="font-mono-cms text-[11px] opacity-80">Actas</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedSection('PRIVACIDAD')}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                selectedSection === 'PRIVACIDAD'
                  ? 'bg-emerald-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span>Avisos de Privacidad y Seguridad</span>
              <span className="font-mono-cms text-[11px] opacity-80">
                {transparency.privacyDocs.length} PDFs
              </span>
            </button>
          </div>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <div className="space-y-6 lg:col-span-8">
          {/* Search Input inside Artículo 8 */}
          {showFracciones && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  aria-label="Buscar en Artículo 8 por inciso o documento"
                  placeholder="Buscar inciso o archivo en Artículo 8 (ej. Pólizas de cheques, Nóminas, Viáticos, Auditorías)..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim()) {
                      setSelectedSection('TODAS');
                    }
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-4 pl-9 text-xs text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              {selectedSection !== 'TODAS' && (
                <button
                  type="button"
                  onClick={() => setSelectedSection('TODAS')}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
                >
                  Ver todas las Fracciones (I–XIV)
                </button>
              )}
            </div>
          )}

          {/* Fracciones I a XIV */}
          {showFracciones && (
            <div className="space-y-6">
              {filteredFracciones.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                  <Scale className="mx-auto h-8 w-8 text-slate-400" />
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    Sin coincidencias para &ldquo;{searchQuery}&rdquo;
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedSection('TODAS');
                    }}
                    className="mt-4 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Mostrar todo el Artículo 8
                  </button>
                </div>
              ) : (
                filteredFracciones.map((frac) => (
                  <section
                    key={frac.id}
                    id={frac.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  >
                    {/* Fraction Header */}
                    <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-cms text-xs font-bold text-emerald-800 dark:text-emerald-400">
                          ARTÍCULO 8 · FRACCIÓN {frac.roman} ({frac.incisos.length} INCISOS)
                        </span>
                        {selectedSection !== frac.id && (
                          <button
                            type="button"
                            onClick={() => setSelectedSection(frac.id)}
                            className="text-xs font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                          >
                            Enfocar solo esta Fracción →
                          </button>
                        )}
                      </div>
                      <h2 className="font-display-cms mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                        Fracción {frac.roman}. {frac.title}
                      </h2>
                      {frac.summary && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          {frac.summary}
                        </p>
                      )}

                      {/* Quick Inciso Letter Jump Bar when a fraction has multiple incisos */}
                      {frac.incisos.length > 3 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
                          <span className="text-[11px] font-semibold text-slate-500 mr-1">
                            Ir al inciso:
                          </span>
                          {frac.incisos.map((inc) => (
                            <a
                              key={inc.id}
                              href={`#${inc.id}`}
                              className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono-cms text-[11px] font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                            >
                              {inc.letter}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Incisos List */}
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {frac.incisos.map((inc) => (
                        <div key={inc.id} id={inc.id} className="p-6 space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                              <span className="font-mono-cms mr-2 rounded bg-emerald-50 px-2 py-0.5 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                                Inciso {inc.letter}
                              </span>
                              {inc.title}
                            </h3>
                            {inc.lastUpdated && (
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                Actualización: {inc.lastUpdated}
                              </span>
                            )}
                          </div>

                          {inc.responseText && (
                            <p className="max-w-4xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {inc.responseText}
                            </p>
                          )}

                          {inc.documents.length > 0 && (
                            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                              {inc.documents.map((doc) => {
                                const primaryUrl = resolveDocumentUrl(
                                  doc.url,
                                  theme.baseAssetDomain
                                );
                                const secondaryUrl = doc.secondaryUrl
                                  ? resolveDocumentUrl(doc.secondaryUrl, theme.baseAssetDomain)
                                  : undefined;

                                return (
                                  <div
                                    key={doc.id}
                                    className="flex flex-col justify-between gap-2.5 rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-emerald-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50"
                                  >
                                    <div className="flex items-start gap-2.5">
                                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" />
                                      <div className="min-w-0 flex-1">
                                        <a
                                          href={primaryUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-xs font-bold text-slate-900 hover:text-emerald-800 hover:underline dark:text-slate-100 dark:hover:text-emerald-400"
                                        >
                                          {doc.title}
                                        </a>
                                        <p className="mt-0.5 text-[11px] text-slate-500">
                                          <span>Formato {doc.format}</span>
                                          {doc.secondaryFormat && (
                                            <span> + {doc.secondaryFormat}</span>
                                          )}
                                          {doc.year && (
                                            <span className="tabular-nums"> · {doc.year}</span>
                                          )}
                                        </p>
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200/70 pt-2 text-[11px] dark:border-slate-800">
                                      <a
                                        href={primaryUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 rounded bg-emerald-900 px-2.5 py-1 font-semibold text-white hover:bg-emerald-800"
                                      >
                                        <span>Abrir {doc.format}</span>
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                      {secondaryUrl && (
                                        <a
                                          href={secondaryUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                                        >
                                          <span>Descargar {doc.secondaryFormat || 'WORD'}</span>
                                          <ExternalLink className="h-3 w-3" />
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
                                        className="px-2 py-1 font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
                                      >
                                        Ficha
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                ))
              )}
            </div>
          )}

          {/* Comité de Transparencia 2021 - 2024 */}
          {showComite && (
            <section
              id="comite-transparencia"
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                  <Users className="h-4 w-4" />
                  <span>ÓRGANO GARANTE INTERNO DEL SUJETO OBLIGADO</span>
                </div>
                <h2 className="font-display-cms mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {transparency.committeeTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Integrantes oficiales y actas de sesiones ordinarias del Comité de Transparencia del OPD.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Integrantes del Comité
                  </h3>
                  <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                    {transparency.committeeMembers.map((member, idx) => (
                      <li key={member.id} className="py-3 first:pt-0 last:pb-0">
                        <p className="font-mono-cms text-xs font-bold text-emerald-800 dark:text-emerald-400">
                          INTEGRANTE 0{idx + 1}
                        </p>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {member.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {member.role}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Sesiones y Actas Oficiales en PDF
                  </h3>
                  <div className="mt-4 space-y-3">
                    {transparency.committeeSessions.map((ses) => {
                      const resolvedPdf = resolveDocumentUrl(ses.pdfUrl, theme.baseAssetDomain);
                      return (
                        <div
                          key={ses.id}
                          className="rounded-lg border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                              {ses.number} · {ses.date} ({ses.time})
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300">
                              Asunto: {ses.subject}
                            </p>
                            <p className="text-[11px] text-slate-500">Lugar: {ses.location}</p>
                          </div>
                          <a
                            href={resolvedPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>Abrir Acta de Instalación (PDF)</span>
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Avisos de Privacidad & Documento de Seguridad */}
          {showPrivacidad && (
            <section
              id="avisos-privacidad"
              className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>DOCUMENTOS DE PRIVACIDAD Y SEGURIDAD DE LA INFORMACIÓN (5 PDFs)</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {transparency.privacyDocs.map((doc) => (
                  <a
                    key={doc.id}
                    href={resolveDocumentUrl(doc.url, theme.baseAssetDomain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-emerald-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-emerald-800 tabular-nums dark:text-emerald-400">
                        {doc.format} · {doc.year || 'Vigente'}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                        {doc.title}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-900 px-3 py-1.5 text-xs font-semibold text-white shrink-0">
                      <span>Abrir PDF</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Custom CMS Sections for Transparencia */}
      <CustomSectionsRenderer
        sections={state.customSections}
        currentPage="transparencia"
        baseAssetDomain={theme.baseAssetDomain}
        onEditSection={() => onOpenAdmin('secciones')}
      />
    </div>
  );
};
