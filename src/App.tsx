/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  FileText,
  FolderOpen,
  Mail,
  Menu,
  Phone,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { AdminCmsModal } from './components/AdminCmsModal';
import { ApoyosContactoView } from './components/ApoyosContactoView';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { HomeView } from './components/HomeView';
import { ServiciosView } from './components/ServiciosView';
import { TransparenciaView } from './components/TransparenciaView';
import { INITIAL_CMS_STATE } from './data/initialCmsData';
import {
  AdminSession,
  getActiveAdminSession,
  savePortalConfigToFirestore,
  subscribeToPortalConfig,
} from './firebase';
import { CmsState, DocLink, PageId } from './types/cms';
import {
  getThemeCssVariables,
  globalPortalSearch,
  mergeFraccionesPreservingUserDocs,
  resolveDocumentUrl,
} from './utils/cmsLogic';

const STORAGE_KEY = 'opd_estacionometros_zapotlan_cms_v5';

export function getPageFromPathname(pathname: string): PageId {
  const clean = pathname.toLowerCase().replace(/\/+$/, '');
  if (clean === '/admin' || clean.startsWith('/admin/')) return 'admin';
  if (clean === '/servicios') return 'servicios';
  if (clean === '/transparencia' || clean === '/comite-de-transparencia-2021-2024') {
    return 'transparencia';
  }
  if (clean === '/fotos-de-apoyos' || clean === '/apoyos') return 'apoyos';
  if (clean === '/contacto') return 'contacto';
  return 'inicio';
}

export function getPathFromPage(page: PageId): string {
  switch (page) {
    case 'admin':
      return '/admin';
    case 'servicios':
      return '/servicios';
    case 'transparencia':
      return '/transparencia';
    case 'apoyos':
      return '/fotos-de-apoyos';
    case 'contacto':
      return '/contacto';
    default:
      return '/';
  }
}

export default function App() {
  const [cmsState, setCmsState] = useState<CmsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.institution && parsed.services && parsed.transparency) {
          const updatedInstitution =
            !parsed.institution.gobiernosMxUrl ||
            parsed.institution.gobiernosMxUrl.replace(/\/+$/, '') === 'https://gobiernos.mx'
              ? { ...parsed.institution, gobiernosMxUrl: 'https://www.facebook.com/GotkZar/' }
              : parsed.institution;

          if (!parsed.version || parsed.version < INITIAL_CMS_STATE.version) {
            return {
              ...parsed,
              version: INITIAL_CMS_STATE.version,
              institution: updatedInstitution,
              transparency: {
                ...parsed.transparency,
                fracciones: mergeFraccionesPreservingUserDocs(
                  parsed.transparency.fracciones || [],
                  INITIAL_CMS_STATE.transparency.fracciones
                ),
              },
            };
          }
          return {
            ...parsed,
            institution: updatedInstitution,
          };
        }
      }
    } catch {
      // Fallback to initial state
    }
    return INITIAL_CMS_STATE;
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    getPageFromPathname(window.location.pathname)
  );
  const [pageAnchor, setPageAnchor] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Admin Session & Cloud Sync state (estacionometros-web)
  const [adminSession, setAdminSession] = useState<AdminSession | null>(() =>
    getActiveAdminSession()
  );
  const [lastCloudSync, setLastCloudSync] = useState<{
    updatedByUsername?: string;
    updatedAt?: string;
  } | null>(null);
  const isApplyingRemoteRef = useRef(false);

  // Global Instant Search state
  const [globalQuery, setGlobalQuery] = useState('');

  // Document Inspector Modal state
  const [inspectedDoc, setInspectedDoc] = useState<{
    doc: DocLink;
    contextLabel: string;
  } | null>(null);

  // Admin initial tab when navigating inside /admin
  const [adminInitialTab, setAdminInitialTab] = useState<string>('diseno');

  // Subscribe to real-time Firestore configuration (/portal_config/main in estacionometros-web)
  useEffect(() => {
    const unsubscribeFirestore = subscribeToPortalConfig(
      (remoteState, meta) => {
        isApplyingRemoteRef.current = true;
        const normalizedInstitution =
          !remoteState.institution?.gobiernosMxUrl ||
          remoteState.institution.gobiernosMxUrl.replace(/\/+$/, '') === 'https://gobiernos.mx'
            ? {
                ...remoteState.institution,
                gobiernosMxUrl: 'https://www.facebook.com/GotkZar/',
              }
            : remoteState.institution;

        const upgradedState: CmsState =
          !remoteState.version || remoteState.version < INITIAL_CMS_STATE.version
            ? {
                ...remoteState,
                version: INITIAL_CMS_STATE.version,
                institution: normalizedInstitution,
                transparency: {
                  ...remoteState.transparency,
                  fracciones: mergeFraccionesPreservingUserDocs(
                    remoteState.transparency?.fracciones || [],
                    INITIAL_CMS_STATE.transparency.fracciones
                  ),
                },
              }
            : {
                ...remoteState,
                institution: normalizedInstitution,
              };
        setCmsState(upgradedState);
        if (meta) {
          setLastCloudSync(meta);
        }
        setTimeout(() => {
          isApplyingRemoteRef.current = false;
        }, 50);
      },
      () => {
        // Fallback to local state if document does not exist yet
      }
    );
    return () => unsubscribeFirestore();
  }, []);

  // Sync browser back/forward buttons with currentPage
  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Persist CMS changes locally & sync CSS variables and dark mode class
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsState));
    } catch {
      // Ignore storage quota errors
    }

    const root = document.documentElement;
    if (cmsState.theme.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const vars = getThemeCssVariables(cmsState.theme);
    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val);
    }
  }, [cmsState]);

  const handleNavigate = (page: PageId, hash?: string) => {
    setCurrentPage(page);
    setPageAnchor(hash);
    setMobileMenuOpen(false);
    setGlobalQuery('');

    const targetPath = getPathFromPage(page);
    try {
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    } catch {
      // Ignore history API restrictions in sandboxed iframes
    }

    if (hash && page === 'inicio') {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Only navigates to /admin if explicitly invoked; no public buttons trigger this
  const handleOpenAdmin = (initialTab = 'diseno') => {
    setAdminInitialTab(initialTab);
    handleNavigate('admin');
  };

  const handleUpdateCmsState = (updater: (prev: CmsState) => CmsState) => {
    setCmsState((prev) => {
      const next = updater(prev);
      if (adminSession && !isApplyingRemoteRef.current) {
        savePortalConfigToFirestore(next, adminSession.username)
          .then(() => {
            setLastCloudSync({
              updatedByUsername: adminSession.username,
              updatedAt: new Date().toLocaleString('es-MX'),
            });
          })
          .catch(() => {
            // Handled in AdminCmsModal explicit cloud save button as well
          });
      }
      return next;
    });
  };

  const handleResetFactory = () => {
    setCmsState(INITIAL_CMS_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    if (adminSession) {
      savePortalConfigToFirestore(INITIAL_CMS_STATE, adminSession.username)
        .then(() =>
          setLastCloudSync({
            updatedByUsername: adminSession.username,
            updatedAt: new Date().toLocaleString('es-MX'),
          })
        )
        .catch(() => {});
    }
  };

  const navItems: Array<{ id: PageId; label: string; path: string }> = [
    { id: 'inicio', label: 'Inicio', path: '/' },
    { id: 'servicios', label: 'Servicios', path: '/servicios' },
    { id: 'transparencia', label: 'Transparencia', path: '/transparencia' },
    { id: 'apoyos', label: 'Fotos de Apoyos', path: '/fotos-de-apoyos' },
    { id: 'contacto', label: 'Contacto', path: '/contacto' },
  ];

  const globalResults = globalPortalSearch(cmsState, globalQuery);

  return (
    <div
      className="min-h-screen flex flex-col text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100"
      style={{ backgroundColor: cmsState.theme.darkMode ? '#090d16' : cmsState.theme.canvasBg }}
    >
      {/* Top Bar matching the clean white navigation header in user screenshots (hidden on /admin) */}
      {currentPage !== 'admin' && (
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
          {/* Left: Official Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('inicio');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <img
              src="/official/logo-opd.png"
              alt="OPD Estacionómetros Zapotlán"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </a>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-900 dark:text-slate-100"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('inicio');
              }}
              className={`py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C] ${
                currentPage === 'inicio' ? 'text-[#F43F0C]' : ''
              }`}
            >
              Inicio
            </a>

            <a
              href="/servicios"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('servicios');
              }}
              className={`py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C] ${
                currentPage === 'servicios' ? 'text-[#F43F0C]' : ''
              }`}
            >
              Servicios
            </a>

            <a
              href="/transparencia"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('transparencia');
              }}
              className={`py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C] ${
                currentPage === 'transparencia' ? 'text-[#F43F0C]' : ''
              }`}
            >
              Transparencia
            </a>

            <a
              href={cmsState.institution.financialStatementsCloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C]"
            >
              Estados Financieros
            </a>

            <a
              href="/fotos-de-apoyos"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('apoyos');
              }}
              className={`py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C] ${
                currentPage === 'apoyos' ? 'text-[#F43F0C]' : ''
              }`}
            >
              Fotos de Apoyos
            </a>

            <a
              href="/contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('contacto');
              }}
              className={`py-1 transition-colors whitespace-nowrap hover:text-[#F43F0C] ${
                currentPage === 'contacto' ? 'text-[#F43F0C]' : ''
              }`}
            >
              Contacto
            </a>
          </nav>

          {/* Right: Compact Search Input Only (No Admin CMS button on public site) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative hidden sm:block w-44 xl:w-56">
              <input
                type="text"
                aria-label="Buscar en el sitio"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Buscar..."
                className="w-full rounded-md bg-slate-100 py-1.5 pr-8 pl-3 text-xs text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-1 focus:ring-slate-300 focus:outline-none dark:bg-slate-800 dark:text-slate-100"
              />
              {globalQuery ? (
                <button
                  type="button"
                  onClick={() => setGlobalQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1.5 right-2 text-slate-500 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Search className="pointer-events-none absolute top-2 right-2.5 h-3.5 w-3.5 text-slate-500" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
              }
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Instant Search Results Dropdown Panel */}
        {globalQuery.trim().length > 0 && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Resultados encontrados para &ldquo;{globalQuery}&rdquo; ({globalResults.length})
                </p>
                <button
                  type="button"
                  onClick={() => setGlobalQuery('')}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  Cerrar ✕
                </button>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                {globalResults.map((res) => (
                  <div
                    key={res.id}
                    className="flex flex-col justify-between rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F43F0C]">
                        {res.category === 'RUBRO' && <FolderOpen className="h-3.5 w-3.5 shrink-0" />}
                        {res.category === 'ARTICULO_8' && <Scale className="h-3.5 w-3.5 shrink-0" />}
                        {res.category === 'TRAMITE' && <Compass className="h-3.5 w-3.5 shrink-0" />}
                        {res.category === 'PRIVACIDAD' && <FileText className="h-3.5 w-3.5 shrink-0" />}
                        <span className="truncate">{res.categoryLabel}</span>
                      </div>
                      <p className="mt-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                        {res.title}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2 text-xs dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleNavigate(res.page, res.anchor)}
                        className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-[#F43F0C] dark:text-slate-300"
                      >
                        <span>Ir a sección</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      {res.docUrl && (
                        <a
                          href={res.docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-700"
                        >
                          <span>Abrir</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
      )}
      </header>
      )}

      {/* Mobile Navigation Drawer */}
      {currentPage !== 'admin' && mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-900">
          <nav className="flex flex-col space-y-2 text-sm font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-left ${
                  currentPage === item.id
                    ? 'bg-orange-50 font-bold text-[#F43F0C] dark:bg-slate-800'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono-cms text-xs text-slate-400">{item.path}</span>
              </button>
            ))}
            <a
              href={cmsState.institution.financialStatementsCloudUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 font-semibold text-[#F43F0C]"
            >
              <span>Estados Financieros</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'inicio' && (
          <HomeView
            state={cmsState}
            onNavigate={handleNavigate}
            onInspectDoc={(doc, contextLabel) => setInspectedDoc({ doc, contextLabel })}
            onOpenAdmin={handleOpenAdmin}
          />
        )}

        {currentPage === 'servicios' && (
          <ServiciosView
            state={cmsState}
            initialAnchor={pageAnchor}
            onInspectDoc={(doc, contextLabel) => setInspectedDoc({ doc, contextLabel })}
            onOpenAdmin={handleOpenAdmin}
          />
        )}

        {currentPage === 'transparencia' && (
          <TransparenciaView
            state={cmsState}
            initialAnchor={pageAnchor}
            onInspectDoc={(doc, contextLabel) => setInspectedDoc({ doc, contextLabel })}
            onOpenAdmin={handleOpenAdmin}
          />
        )}

        {currentPage === 'apoyos' && (
          <ApoyosContactoView
            state={cmsState}
            mode="apoyos"
            onOpenAdmin={handleOpenAdmin}
          />
        )}

        {currentPage === 'contacto' && (
          <ApoyosContactoView
            state={cmsState}
            mode="contacto"
            onOpenAdmin={handleOpenAdmin}
          />
        )}

        {/* Exclusive /admin Control Panel Route */}
        {currentPage === 'admin' && (
          <AdminCmsModal
            isOpen={true}
            initialTab={adminInitialTab}
            state={cmsState}
            adminSession={adminSession}
            onAdminSessionChange={setAdminSession}
            lastCloudSync={lastCloudSync}
            onUpdateState={handleUpdateCmsState}
            onResetFactory={handleResetFactory}
            onClose={() => handleNavigate('inicio')}
          />
        )}
      </main>

      {/* =====================================================================
          DARK CHARCOAL FOOTER (MATCHING SCREENSHOT 1)
         ===================================================================== */}
      {currentPage !== 'admin' && (
        <footer className="bg-[#18191B] text-white">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Contáctanos */}
              <div className="space-y-4 lg:col-span-4">
                <h3 className="text-lg font-bold text-white">Contáctanos</h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {cmsState.contact.address}, {cmsState.contact.postalCode} Cd Guzman, Jal.
                </p>
                <div className="flex items-center gap-2.5 text-sm text-zinc-200">
                  <Phone className="h-4 w-4 shrink-0 text-white" />
                  <span className="tabular-nums">{cmsState.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <Mail className="h-4 w-4 shrink-0 text-white" />
                  <a
                    href={`mailto:${cmsState.contact.email}`}
                    className="hover:text-white hover:underline"
                  >
                    {cmsState.contact.email}
                  </a>
                </div>
              </div>

              {/* Right Column: The 5 Official Privacy PDF Buttons */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {cmsState.transparency.privacyDocs.map((doc) => (
                  <a
                    key={doc.id}
                    href={resolveDocumentUrl(doc.url, cmsState.theme.baseAssetDomain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 rounded-md bg-[#555658] px-5 py-4 text-center text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#67686b]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0 text-white" />
                    <span>{doc.title}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Bar: Gobiernos MX & PNT / Obligaciones Official Badges */}
            <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
              <a
                href={
                  !cmsState.institution.gobiernosMxUrl ||
                  cmsState.institution.gobiernosMxUrl.replace(/\/+$/, '') === 'https://gobiernos.mx'
                    ? 'https://www.facebook.com/GotkZar/'
                    : cmsState.institution.gobiernosMxUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src="/official/logo-gobiernos.png"
                  alt="Gobiernos MX - Transparencia a tu alcance"
                  className="h-12 w-auto object-contain"
                />
              </a>

              <div className="flex flex-wrap items-center justify-center gap-2 rounded-md bg-white p-1.5 shadow-sm">
                <a
                  href={cmsState.institution.pntUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Plataforma Nacional de Transparencia"
                >
                  <img
                    src="/official/boton-pnt.webp"
                    alt="Plataforma Nacional de Transparencia"
                    className="h-24 w-auto object-contain"
                  />
                </a>
                <a
                  href={cmsState.institution.pntDirectObligationsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Consulta Nuestras Obligaciones de Transparencia (LGT Artículo 64)"
                >
                  <img
                    src="/official/boton-obligaciones.webp"
                    alt="Consulta Nuestras Obligaciones de Transparencia"
                    className="h-24 w-auto object-contain"
                  />
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Document Inspector Modal */}
      <DocumentViewerModal
        doc={inspectedDoc?.doc || null}
        contextLabel={inspectedDoc?.contextLabel}
        baseAssetDomain={cmsState.theme.baseAssetDomain}
        onClose={() => setInspectedDoc(null)}
      />
    </div>
  );
}

