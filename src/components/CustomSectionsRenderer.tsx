import React from 'react';
import { ArrowUpRight, Edit3, FileText } from 'lucide-react';
import { CustomSection, PageId } from '../types/cms';
import { resolveDocumentUrl } from '../utils/cmsLogic';

interface CustomSectionsRendererProps {
  sections: CustomSection[];
  currentPage: PageId;
  baseAssetDomain: string;
  onNavigate?: (page: PageId, hash?: string) => void;
  onEditSection?: (sectionId: string) => void;
}

export const CustomSectionsRenderer: React.FC<CustomSectionsRendererProps> = ({
  sections,
  currentPage,
  baseAssetDomain,
  onNavigate,
  onEditSection,
}) => {
  const visibleSections = sections.filter(
    (s) => s.visible && (s.targetPage === currentPage || s.targetPage === 'todas')
  );

  if (visibleSections.length === 0) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url?: string) => {
    if (!url) return;
    if (url.startsWith('#rubro-')) {
      e.preventDefault();
      onNavigate?.('servicios', url.replace('#', ''));
    } else if (url === '#transparencia') {
      e.preventDefault();
      onNavigate?.('transparencia');
    } else if (url === '#servicios') {
      e.preventDefault();
      onNavigate?.('servicios');
    } else if (url === '#apoyos') {
      e.preventDefault();
      onNavigate?.('apoyos');
    } else if (url === '#contacto') {
      e.preventDefault();
      onNavigate?.('contacto');
    }
  };

  return (
    <div className="space-y-12 py-8">
      {visibleSections.map((sec) => (
        <section
          key={sec.id}
          aria-labelledby={`sec-title-${sec.id}`}
          className="border-t border-stone-200 pt-10 dark:border-stone-800"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              {sec.kicker && (
                <p className="text-xs font-medium tracking-widest text-stone-500 uppercase dark:text-stone-400">
                  {sec.kicker}
                </p>
              )}
              <h2
                id={`sec-title-${sec.id}`}
                className="font-display-cms mt-1 text-2xl font-semibold text-stone-900 dark:text-stone-100"
              >
                {sec.title}
              </h2>
              {sec.subtitle && (
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {sec.subtitle}
                </p>
              )}
            </div>
          </div>

          {sec.type === 'tarjetas' && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {sec.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-mono-cms font-semibold">0{idx + 1}.</span>
                      {item.subtitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.subtitle}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display-cms mt-2 text-lg font-semibold text-stone-900 dark:text-stone-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {item.body}
                    </p>
                  </div>
                  {item.linkText && item.linkUrl && (
                    <div className="mt-5 border-t border-stone-100 pt-3 dark:border-stone-800">
                      <a
                        href={resolveDocumentUrl(item.linkUrl, baseAssetDomain)}
                        onClick={(e) => handleLinkClick(e, item.linkUrl)}
                        target={item.linkUrl.startsWith('#') ? undefined : '_blank'}
                        rel={item.linkUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline dark:text-emerald-400"
                      >
                        <span>{item.linkText}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {sec.type === 'comunicado' && (
            <div className="mt-6 space-y-4">
              {sec.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
                >
                  {item.subtitle && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{item.subtitle}</p>
                  )}
                  <h3 className="font-display-cms mt-1 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {item.body}
                  </p>
                  {item.linkText && item.linkUrl && (
                    <a
                      href={resolveDocumentUrl(item.linkUrl, baseAssetDomain)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 underline dark:text-emerald-400"
                    >
                      {item.linkText}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {sec.type === 'tabla' && (
            <div className="mt-6 overflow-x-auto rounded-lg border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600 uppercase dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
                  <tr>
                    <th className="px-4 py-3">Concepto / Rubro</th>
                    <th className="px-4 py-3">Referencia</th>
                    <th className="px-4 py-3">Detalle / Descripción</th>
                    <th className="px-4 py-3 text-right">Enlace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {sec.items.map((item) => (
                    <tr key={item.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                      <td className="px-4 py-3 font-medium text-stone-900 dark:text-stone-100">
                        {item.title}
                      </td>
                      <td className="px-4 py-3 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                        {item.subtitle || '—'}
                      </td>
                      <td className="px-4 py-3 text-stone-600 dark:text-stone-300">{item.body}</td>
                      <td className="px-4 py-3 text-right">
                        {item.linkUrl ? (
                          <a
                            href={resolveDocumentUrl(item.linkUrl, baseAssetDomain)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline dark:text-emerald-400"
                          >
                            {item.linkText || 'Consultar'}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs text-stone-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {sec.type === 'documentos' && (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {sec.items.map((item) => (
                <a
                  key={item.id}
                  href={resolveDocumentUrl(item.linkUrl || '#', baseAssetDomain)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4 transition-colors hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-600"
                >
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                    <div>
                      <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                        {item.subtitle ? `${item.subtitle} · ` : ''}
                        {item.body}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-stone-400" />
                </a>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
};
