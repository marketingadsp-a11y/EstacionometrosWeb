import React from 'react';
import { ExternalLink, FileText, Globe, ShieldCheck, X } from 'lucide-react';
import { DocLink } from '../types/cms';
import { resolveDocumentUrl } from '../utils/cmsLogic';

interface DocumentViewerModalProps {
  doc: DocLink | null;
  contextLabel?: string;
  baseAssetDomain: string;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  doc,
  contextLabel,
  baseAssetDomain,
  onClose,
}) => {
  if (!doc) return null;

  const fullUrl = resolveDocumentUrl(doc.url, baseAssetDomain);
  const secondaryFullUrl = doc.secondaryUrl
    ? resolveDocumentUrl(doc.secondaryUrl, baseAssetDomain)
    : undefined;
  const isPdf = doc.format === 'PDF' || fullUrl.toLowerCase().endsWith('.pdf');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-stone-200 bg-white text-stone-900 shadow-xl dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-6 py-4 dark:border-stone-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>EXPEDIENTE PÚBLICO OFICIAL</span>
              {contextLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{contextLabel}</span>
                </>
              )}
              {doc.year && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Ejercicio {doc.year}</span>
                </>
              )}
              {doc.format !== 'NUBE' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Formato {doc.format}</span>
                </>
              )}
            </div>
            <h2
              id="doc-modal-title"
              className="font-display-cms mt-1 text-lg font-semibold text-stone-900 dark:text-stone-100"
            >
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de documento"
            className="rounded-md p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Metadata & Direct Links Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 bg-stone-50 px-6 py-3 text-xs dark:border-stone-800 dark:bg-stone-950/60">
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-400">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" />
            <span className="truncate max-w-md" title={fullUrl}>
              Fuente oficial: {fullUrl}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={fullUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Abrir
            </a>
            {secondaryFullUrl && (
              <a
                href={secondaryFullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" />
                Descargar versión {doc.secondaryFormat || 'Alternativa'}
              </a>
            )}
          </div>
        </div>

        {/* Body / Preview Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-1">
              <div className="rounded-lg border border-stone-200 p-4 dark:border-stone-800">
                <h3 className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                  Ficha Técnica de Transparencia
                </h3>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="border-b border-stone-100 pb-2 dark:border-stone-800">
                    <dt className="text-stone-500 dark:text-stone-400">Sujeto Obligado</dt>
                    <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100">
                      OPD Administración de Estacionómetros de Zapotlán el Grande (ID 13021)
                    </dd>
                  </div>
                  <div className="border-b border-stone-100 pb-2 dark:border-stone-800">
                    <dt className="text-stone-500 dark:text-stone-400">Clasificación</dt>
                    <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100">
                      Información Pública Fundamental — Art. 8 LTAIPEJM
                    </dd>
                  </div>
                  {doc.format !== 'NUBE' && (
                    <div className="border-b border-stone-100 pb-2 dark:border-stone-800">
                      <dt className="text-stone-500 dark:text-stone-400">Formato de Entrega</dt>
                      <dd className="mt-0.5 font-medium text-stone-900 dark:text-stone-100">
                        {doc.format} {doc.secondaryFormat ? `/ ${doc.secondaryFormat}` : ''}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-stone-500 dark:text-stone-400">URL Permanente</dt>
                    <dd className="mt-0.5 break-all font-mono text-[11px] text-stone-600 dark:text-stone-300">
                      {fullUrl}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-stone-200 bg-stone-50 p-6 dark:border-stone-800 dark:bg-stone-950/50 lg:col-span-2">
              {isPdf ? (
                <div className="flex h-full flex-col justify-between space-y-4">
                  <div className="flex items-start gap-3">
                    <FileText className="h-8 w-8 shrink-0 text-emerald-800 dark:text-emerald-400" />
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        Documento PDF Oficial Vinculado
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        Este archivo se conserva íntegro en su ruta institucional para garantizar la validez de los hipervínculos auditados por el ITEI y la Plataforma Nacional de Transparencia.
                      </p>
                    </div>
                  </div>
                  <iframe
                    title={`Vista previa de ${doc.title}`}
                    src={fullUrl}
                    className="h-64 w-full rounded border border-stone-200 bg-white dark:border-stone-800"
                  />
                  <div className="flex items-center justify-between pt-2 text-xs text-stone-500">
                    <span>Si tu navegador bloquea vistas previas externas, abre el PDF directamente.</span>
                    <a
                      href={fullUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-800 underline hover:text-emerald-700 dark:text-emerald-400"
                    >
                      Abrir en pestaña nueva →
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-start justify-center space-y-4 py-8">
                  <Globe className="h-10 w-10 text-emerald-800 dark:text-emerald-400" />
                  <div>
                    <h4 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                      Repositorio Oficial de Documentos
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      Este expediente enlaza directamente a la plataforma oficial de archivos públicos o carpetas compartidas del Sujeto Obligado (gobiernos.info / ciudadguzman.gob.mx).
                    </p>
                  </div>
                  <a
                    href={fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-emerald-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-emerald-800"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Acceder al Repositorio Oficial Ahora
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
