import React, { useState } from 'react';
import {
  Check,
  CloudUpload,
  Database,
  Download,
  ExternalLink,
  FilePlus,
  FolderPlus,
  Layers,
  LogIn,
  LogOut,
  Palette,
  Plus,
  RotateCcw,
  Settings,
  Sliders,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  User,
  savePortalConfigToFirestore,
  signInAdminWithGoogle,
  signOutAdmin,
} from '../firebase';
import {
  CmsState,
  CustomSection,
  DocLink,
  PageId,
  ThemeConfig,
} from '../types/cms';
import { THEME_PRESETS } from '../utils/cmsLogic';

interface AdminCmsModalProps {
  isOpen: boolean;
  initialTab?: string;
  state: CmsState;
  currentUser: User | null;
  lastCloudSync?: { updatedByEmail?: string; updatedAt?: string } | null;
  onUpdateState: (updater: (prev: CmsState) => CmsState) => void;
  onResetFactory: () => void;
  onClose: () => void;
}

export const AdminCmsModal: React.FC<AdminCmsModalProps> = ({
  isOpen,
  initialTab = 'diseno',
  state,
  currentUser,
  lastCloudSync,
  onUpdateState,
  onResetFactory,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab || 'diseno');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  // Document Manager state
  const [docTargetKind, setDocTargetKind] = useState<'rubro' | 'art8' | 'privacidad'>('rubro');
  const [selectedRubroId, setSelectedRubroId] = useState<string>(
    state.services.rubros[3]?.id || state.services.rubros[0]?.id || 'rubro-4'
  );
  const [selectedFracId, setSelectedFracId] = useState<string>(
    state.transparency.fracciones[0]?.id || 'frac-1'
  );
  const [selectedIncisoId, setSelectedIncisoId] = useState<string>(
    state.transparency.fracciones[0]?.incisos[0]?.id || 'f1-a'
  );
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocUrl, setNewDocUrl] = useState('');
  const [newDocYear, setNewDocYear] = useState('2026');
  const [newDocFormat, setNewDocFormat] = useState<DocLink['format']>('PDF');

  // New Rubro state
  const [newRubroTitle, setNewRubroTitle] = useState('');
  const [newRubroDesc, setNewRubroDesc] = useState('');

  // Custom Section Builder state
  const [newSecTitle, setNewSecTitle] = useState('');
  const [newSecKicker, setNewSecKicker] = useState('COMUNICADO OFICIAL · OPD');
  const [newSecSubtitle, setNewSecSubtitle] = useState('');
  const [newSecPage, setNewSecPage] = useState<PageId | 'todas'>('inicio');
  const [newSecType, setNewSecType] = useState<CustomSection['type']>('tarjetas');
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemSubtitle, setNewItemSubtitle] = useState('');
  const [newItemBody, setNewItemBody] = useState('');
  const [newItemLinkText, setNewItemLinkText] = useState('');
  const [newItemLinkUrl, setNewItemLinkUrl] = useState('');
  const [selectedCustomSecId, setSelectedCustomSecId] = useState<string>(
    state.customSections[0]?.id || ''
  );

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(null), 4000);
  };

  const handleGoogleLogin = async () => {
    setCloudError(null);
    try {
      const user = await signInAdminWithGoogle();
      notify(`Sesión iniciada como ${user.email || 'Administrador'}`);
    } catch (err) {
      setCloudError(
        err instanceof Error
          ? err.message
          : 'No fue posible iniciar sesión con Google.'
      );
    }
  };

  const handleSaveToCloud = async () => {
    setCloudError(null);
    setIsSavingCloud(true);
    try {
      await savePortalConfigToFirestore(state);
      notify('¡Cambios guardados y publicados en Firebase (estacionometros-web)!');
    } catch (err) {
      setCloudError(
        err instanceof Error
          ? err.message
          : 'Error al guardar en Firestore.'
      );
    } finally {
      setIsSavingCloud(false);
    }
  };

  const applyPreset = (presetId: ThemeConfig['presetId']) => {
    const found = THEME_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    onUpdateState((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        presetId: found.id,
        primaryColor: found.primaryColor,
        accentColor: found.accentColor,
        canvasBg: found.canvasBg,
        surfaceBg: found.surfaceBg,
      },
    }));
    notify(`Paleta "${found.name}" aplicada en todo el sitio.`);
  };

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim() || !newDocUrl.trim()) {
      notify('Completa el título y el enlace/ruta del documento.');
      return;
    }

    const createdDoc: DocLink = {
      id: `doc-${Date.now()}`,
      title: newDocTitle.trim(),
      url: newDocUrl.trim(),
      year: newDocYear.trim() || undefined,
      format: newDocFormat,
    };

    if (docTargetKind === 'rubro') {
      onUpdateState((prev) => ({
        ...prev,
        services: {
          ...prev.services,
          rubros: prev.services.rubros.map((r) =>
            r.id === selectedRubroId
              ? { ...r, documents: [...r.documents, createdDoc] }
              : r
          ),
        },
      }));
      notify(`Documento "${createdDoc.title}" agregado al Rubro seleccionado.`);
    } else if (docTargetKind === 'art8') {
      onUpdateState((prev) => ({
        ...prev,
        transparency: {
          ...prev.transparency,
          fracciones: prev.transparency.fracciones.map((f) =>
            f.id === selectedFracId
              ? {
                  ...f,
                  incisos: f.incisos.map((inc) =>
                    inc.id === selectedIncisoId
                      ? { ...inc, documents: [...inc.documents, createdDoc] }
                      : inc
                  ),
                }
              : f
          ),
        },
      }));
      notify(`Documento "${createdDoc.title}" agregado al Artículo 8.`);
    } else {
      onUpdateState((prev) => ({
        ...prev,
        transparency: {
          ...prev.transparency,
          privacyDocs: [...prev.transparency.privacyDocs, createdDoc],
        },
      }));
      notify(`Documento "${createdDoc.title}" agregado a Avisos de Privacidad.`);
    }

    setNewDocTitle('');
    setNewDocUrl('');
  };

  const handleDeleteRubroDoc = (rubroId: string, docId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        rubros: prev.services.rubros.map((r) =>
          r.id === rubroId
            ? { ...r, documents: r.documents.filter((d) => d.id !== docId) }
            : r
        ),
      },
    }));
    notify('Documento eliminado del rubro.');
  };

  const handleCreateRubro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRubroTitle.trim()) return;
    const nextNumber =
      Math.max(0, ...state.services.rubros.map((r) => r.number)) + 1;
    const newId = `rubro-${nextNumber}-${Date.now()}`;
    onUpdateState((prev) => ({
      ...prev,
      services: {
        ...prev.services,
        rubros: [
          ...prev.services.rubros,
          {
            id: newId,
            number: nextNumber,
            title: newRubroTitle.trim(),
            description: newRubroDesc.trim() || 'Nuevo rubro documental del OPD.',
            documents: [],
          },
        ],
      },
    }));
    setSelectedRubroId(newId);
    setNewRubroTitle('');
    setNewRubroDesc('');
    notify(`Rubro ${nextNumber}.- ${newRubroTitle.trim()} creado exitosamente.`);
  };

  const handleCreateCustomSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSecTitle.trim()) {
      notify('Ingresa un título para la nueva sección.');
      return;
    }
    const secId = `sec-${Date.now()}`;
    const newSection: CustomSection = {
      id: secId,
      targetPage: newSecPage,
      type: newSecType,
      kicker: newSecKicker.trim() || 'INFORMACIÓN OFICIAL',
      title: newSecTitle.trim(),
      subtitle: newSecSubtitle.trim(),
      visible: true,
      items: [
        {
          id: `item-${Date.now()}`,
          title: 'Nuevo Bloque Informativo',
          subtitle: 'Actualización 2026',
          body: 'Edita o agrega más tarjetas, filas o documentos a esta sección desde el panel CMS.',
          linkText: 'Consultar Transparencia',
          linkUrl: '#transparencia',
        },
      ],
    };
    onUpdateState((prev) => ({
      ...prev,
      customSections: [...prev.customSections, newSection],
    }));
    setSelectedCustomSecId(secId);
    setNewSecTitle('');
    setNewSecSubtitle('');
    notify(`Sección "${newSection.title}" creada y publicada en "${newSecPage}".`);
  };

  const handleAddItemToSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomSecId || !newItemTitle.trim()) return;
    onUpdateState((prev) => ({
      ...prev,
      customSections: prev.customSections.map((sec) =>
        sec.id === selectedCustomSecId
          ? {
              ...sec,
              items: [
                ...sec.items,
                {
                  id: `item-${Date.now()}`,
                  title: newItemTitle.trim(),
                  subtitle: newItemSubtitle.trim() || undefined,
                  body: newItemBody.trim(),
                  linkText: newItemLinkText.trim() || undefined,
                  linkUrl: newItemLinkUrl.trim() || undefined,
                },
              ],
            }
          : sec
      ),
    }));
    setNewItemTitle('');
    setNewItemSubtitle('');
    setNewItemBody('');
    setNewItemLinkText('');
    setNewItemLinkUrl('');
    notify('Elemento agregado a la sección personalizada.');
  };

  const handleExportJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `cms-estacionometros-zapotlan-${new Date().toISOString().slice(0, 10)}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    notify('Respaldo JSON descargado.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(String(event.target?.result || '{}'));
        if (parsed && parsed.institution && parsed.services && parsed.transparency) {
          onUpdateState(() => parsed);
          notify('Respaldo JSON importado correctamente.');
        } else {
          notify('El archivo JSON no tiene el formato válido del CMS.');
        }
      } catch {
        notify('Error al leer el archivo JSON.');
      }
    };
    reader.readAsText(file);
  };

  const activeRubro =
    state.services.rubros.find((r) => r.id === selectedRubroId) ||
    state.services.rubros[0];

  const activeFrac =
    state.transparency.fracciones.find((f) => f.id === selectedFracId) ||
    state.transparency.fracciones[0];

  const activeCustomSec =
    state.customSections.find((s) => s.id === selectedCustomSecId) ||
    state.customSections[0];

  return (
    <div
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      aria-labelledby="cms-admin-title"
    >
      <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
        {/* Top Bar (/admin exclusive header) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0B2447] px-6 py-5 text-white">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-orange-300 uppercase">
              <Sliders className="h-3.5 w-3.5" />
              <span>RUTA EXCLUSIVA /ADMIN · PROYECTO FIREBASE: ESTACIONOMETROS-WEB</span>
            </div>
            <h1 id="cms-admin-title" className="font-display-cms mt-1 text-xl font-bold sm:text-2xl">
              Panel de Control Administrativo, Diseño y Transparencia
            </h1>
            <p className="mt-0.5 text-xs text-slate-300">
              Esta sección es privada para administración (`/admin`). En el sitio público (`/`, `/servicios`, `/transparencia`) no aparece ningún botón de edición.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {statusBanner && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs"
              >
                <Check className="h-3.5 w-3.5" />
                {statusBanner}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Ver Sitio Público (/)</span>
            </button>
          </div>
        </div>

        {/* Firebase Firestore Real-Time Connection & Publish Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              <Database className="h-3.5 w-3.5" />
              <span>Firebase: estacionometros-web</span>
            </span>

            {lastCloudSync?.updatedAt && (
              <span className="text-slate-600 dark:text-slate-400">
                Última sincronización en la nube:{' '}
                <strong className="font-mono-cms text-slate-900 dark:text-white">
                  {lastCloudSync.updatedAt}
                </strong>
                {lastCloudSync.updatedByEmail ? ` (${lastCloudSync.updatedByEmail})` : ''}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentUser ? (
              <>
                <span className="text-xs text-slate-600 dark:text-slate-300">
                  Admin: <strong className="font-bold text-slate-900 dark:text-white">{currentUser.email}</strong>
                </span>

                <button
                  type="button"
                  onClick={handleSaveToCloud}
                  disabled={isSavingCloud}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F43F0C] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#d93507] disabled:opacity-50"
                >
                  <CloudUpload className="h-4 w-4" />
                  <span>
                    {isSavingCloud
                      ? 'Guardando en Firebase...'
                      : 'Guardar y Publicar en Firebase'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => signOutAdmin()}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Cerrar sesión</span>
                </button>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  Inicia sesión con tu cuenta de Google autorizada para guardar cambios en Firestore:
                </span>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2447] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#163a6c]"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Iniciar sesión con Google</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {cloudError && (
          <div className="border-b border-red-200 bg-red-50 px-6 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
            {cloudError}
          </div>
        )}

        {/* Workspace Layout: Sidebar Tabs + Main Viewport */}
        <div className="flex flex-1 flex-col md:flex-row">
          {/* Sidebar Navigation */}
          <aside className="w-full shrink-0 border-b border-slate-200 bg-slate-50/70 p-4 md:w-64 md:border-r md:border-b-0 dark:border-slate-800 dark:bg-slate-950/50">
            <nav className="flex gap-1.5 overflow-x-auto md:flex-col" aria-label="Secciones del CMS">
              {[
                { id: 'diseno', label: '1. Diseño y Apariencia', icon: Palette },
                { id: 'secciones', label: '2. Secciones Completas', icon: Layers },
                { id: 'documentos', label: '3. Gestor Documental PDF', icon: FilePlus },
                { id: 'servicios', label: '4. Tarifas e Infracciones', icon: Sliders },
                { id: 'institucion', label: '5. Institución y Respaldo', icon: Settings },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0B2447] text-white'
                        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 hidden border-t border-slate-200 pt-4 text-[11px] leading-relaxed text-slate-500 md:block dark:border-slate-800 dark:text-slate-400">
              <p className="font-semibold text-slate-700 dark:text-slate-300">
                Base de Datos Real Activa
              </p>
              <p className="mt-1">
                Conectado al proyecto <strong>estacionometros-web</strong> en Firebase Firestore. Haz clic en <strong>&ldquo;Guardar y Publicar en Firebase&rdquo;</strong> para publicar tus cambios a todos los visitantes.
              </p>
            </div>
          </aside>

          {/* Main Tab Content */}
          <div className="flex-1 p-6">
            {/* TAB 1: DISEÑO Y APARIENCIA */}
            {activeTab === 'diseno' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display-cms text-lg font-semibold">
                    Personalización Visual, Paleta de Colores y Tipografías
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Modifica el aspecto visual del portal institucional con un clic o elige colores personalizados.
                  </p>
                </div>

                {/* Preset Palettes */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold tracking-wider text-stone-500 uppercase">
                    Paletas Institucionales Preconfiguradas
                  </label>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {THEME_PRESETS.map((preset) => {
                      const isSelected = state.theme.presetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => applyPreset(preset.id)}
                          className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-all ${
                            isSelected
                              ? 'border-emerald-800 bg-emerald-50/40 dark:border-emerald-400 dark:bg-emerald-950/30'
                              : 'border-stone-200 bg-white hover:border-stone-400 dark:border-stone-800 dark:bg-stone-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold">{preset.name}</span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="h-4 w-4 rounded-full border border-black/10"
                                style={{ backgroundColor: preset.primaryColor }}
                              />
                              <span
                                className="h-4 w-4 rounded-full border border-black/10"
                                style={{ backgroundColor: preset.accentColor }}
                              />
                              <span
                                className="h-4 w-4 rounded-full border border-black/10"
                                style={{ backgroundColor: preset.canvasBg }}
                              />
                            </div>
                          </div>
                          <p className="mt-1.5 text-xs text-stone-500">{preset.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Hex Pickers & Dark Mode */}
                <div className="grid grid-cols-1 gap-4 rounded-lg border border-stone-200 bg-stone-50/60 p-5 sm:grid-cols-3 dark:border-stone-800 dark:bg-stone-950/50">
                  <div>
                    <label
                      htmlFor="cms-primary-color"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Color Institucional Primario
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="cms-primary-color"
                        type="color"
                        value={state.theme.primaryColor}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              presetId: 'personalizado',
                              primaryColor: e.target.value,
                            },
                          }))
                        }
                        className="h-9 w-12 cursor-pointer rounded border border-stone-300"
                      />
                      <span className="font-mono-cms text-xs">{state.theme.primaryColor}</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cms-accent-color"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Color Acento Secundario
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="cms-accent-color"
                        type="color"
                        value={state.theme.accentColor}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              presetId: 'personalizado',
                              accentColor: e.target.value,
                            },
                          }))
                        }
                        className="h-9 w-12 cursor-pointer rounded border border-stone-300"
                      />
                      <span className="font-mono-cms text-xs">{state.theme.accentColor}</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cms-canvas-bg"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Color de Fondo (Modo Claro)
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="cms-canvas-bg"
                        type="color"
                        value={state.theme.canvasBg}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              presetId: 'personalizado',
                              canvasBg: e.target.value,
                            },
                          }))
                        }
                        className="h-9 w-12 cursor-pointer rounded border border-stone-300"
                      />
                      <span className="font-mono-cms text-xs">{state.theme.canvasBg}</span>
                    </div>
                  </div>
                </div>

                {/* Font Pairing & Theme Toggles */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cms-font-pairing"
                      className="block text-xs font-semibold text-stone-700 dark:text-stone-300"
                    >
                      Combinación Tipográfica Editorial
                    </label>
                    <select
                      id="cms-font-pairing"
                      value={state.theme.fontPairing}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          theme: {
                            ...prev.theme,
                            fontPairing: e.target.value as ThemeConfig['fontPairing'],
                          },
                        }))
                      }
                      className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-950"
                    >
                      <option value="fraunces_jakarta">
                        Fraunces Serif + Plus Jakarta Sans (Institucional Contemporáneo)
                      </option>
                      <option value="playfair_public">
                        Playfair Display + Public Sans (Editorial Gubernamental Clásico)
                      </option>
                      <option value="outfit_dmsans">
                        Outfit + Plus Jakarta Sans (Geométrico Moderno)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cms-base-domain"
                      className="block text-xs font-semibold text-stone-700 dark:text-stone-300"
                    >
                      Dominio Base para Archivos PDF Relativos
                    </label>
                    <input
                      id="cms-base-domain"
                      type="url"
                      value={state.theme.baseAssetDomain}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, baseAssetDomain: e.target.value },
                        }))
                      }
                      className="mt-1.5 w-full rounded-md border border-stone-300 bg-white px-3 py-2 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                </div>

                {/* Checkboxes for Layout Modules */}
                <div className="space-y-3 rounded-lg border border-stone-200 p-4 dark:border-stone-800">
                  <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
                    Módulos Visibles y Tema Oscuro
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <label className="flex items-center gap-2 text-xs font-medium">
                      <input
                        type="checkbox"
                        checked={state.theme.darkMode}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, darkMode: e.target.checked },
                          }))
                        }
                      />
                      <span>Activar Modo Oscuro</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-medium">
                      <input
                        type="checkbox"
                        checked={state.theme.showUtilityRibbon}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, showUtilityRibbon: e.target.checked },
                          }))
                        }
                      />
                      <span>Mostrar Cinta Superior de Utilidad</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-medium">
                      <input
                        type="checkbox"
                        checked={state.theme.showTariffCalculator}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, showTariffCalculator: e.target.checked },
                          }))
                        }
                      />
                      <span>Mostrar Simuladores de Monedas y UMA</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SECCIONES COMPLETAS */}
            {activeTab === 'secciones' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display-cms text-lg font-semibold">
                    Constructor de Secciones Completas Personalizadas
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Crea nuevas secciones completas (comunicados, cuadrículas de tarjetas, tablas de indicadores o bloques de descarga) y publícalas en cualquier página del sitio.
                  </p>
                </div>

                {/* Form to Create a New Custom Section */}
                <form
                  onSubmit={handleCreateCustomSection}
                  className="space-y-4 rounded-lg border border-stone-200 bg-stone-50/70 p-5 dark:border-stone-800 dark:bg-stone-950/60"
                >
                  <h4 className="text-xs font-semibold tracking-wider text-emerald-900 uppercase dark:text-emerald-400">
                    + Crear Nueva Sección Completa
                  </h4>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="new-sec-title" className="block text-xs font-medium">
                        Título de la Sección *
                      </label>
                      <input
                        id="new-sec-title"
                        type="text"
                        value={newSecTitle}
                        onChange={(e) => setNewSecTitle(e.target.value)}
                        placeholder="Ej. Convocatoria o Informe Trimestral 2026"
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-sec-page" className="block text-xs font-medium">
                        Página donde se mostrará
                      </label>
                      <select
                        id="new-sec-page"
                        value={newSecPage}
                        onChange={(e) => setNewSecPage(e.target.value as PageId | 'todas')}
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      >
                        <option value="inicio">Inicio (Portada)</option>
                        <option value="servicios">Servicios y Tarifas</option>
                        <option value="transparencia">Transparencia Art. 8</option>
                        <option value="apoyos">Fotos de Apoyos</option>
                        <option value="contacto">Contacto</option>
                        <option value="todas">Todas las páginas</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="new-sec-type" className="block text-xs font-medium">
                        Diseño de la Sección
                      </label>
                      <select
                        id="new-sec-type"
                        value={newSecType}
                        onChange={(e) => setNewSecType(e.target.value as CustomSection['type'])}
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      >
                        <option value="tarjetas">Cuadrícula de 3 Tarjetas</option>
                        <option value="comunicado">Comunicado / Aviso Editorial</option>
                        <option value="tabla">Tabla de Datos e Indicadores</option>
                        <option value="documentos">Lista de Documentos / Enlaces</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="new-sec-kicker" className="block text-xs font-medium">
                        Antetítulo (Kicker)
                      </label>
                      <input
                        id="new-sec-kicker"
                        type="text"
                        value={newSecKicker}
                        onChange={(e) => setNewSecKicker(e.target.value)}
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-sec-subtitle" className="block text-xs font-medium">
                        Descripción o Subtítulo
                      </label>
                      <input
                        id="new-sec-subtitle"
                        type="text"
                        value={newSecSubtitle}
                        onChange={(e) => setNewSecSubtitle(e.target.value)}
                        placeholder="Breve explicación del bloque..."
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Publicar Nueva Sección</span>
                  </button>
                </form>

                {/* Existing Custom Sections List & Item Editor */}
                <div className="space-y-4">
                  <h4 className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
                    Secciones Activas ({state.customSections.length})
                  </h4>
                  {state.customSections.map((sec) => (
                    <div
                      key={sec.id}
                      className="rounded-lg border border-stone-200 bg-white p-4 space-y-3 dark:border-stone-800 dark:bg-stone-900"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono-cms text-emerald-900 uppercase dark:text-emerald-400">
                            Página: {sec.targetPage} · Tipo: {sec.type}
                          </span>
                          <h5 className="text-sm font-semibold">{sec.title}</h5>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-1.5 text-xs">
                            <input
                              type="checkbox"
                              checked={sec.visible}
                              onChange={(e) =>
                                onUpdateState((prev) => ({
                                  ...prev,
                                  customSections: prev.customSections.map((s) =>
                                    s.id === sec.id ? { ...s, visible: e.target.checked } : s
                                  ),
                                }))
                              }
                            />
                            <span>Visible</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => setSelectedCustomSecId(sec.id)}
                            className="rounded border border-stone-300 px-2.5 py-1 text-xs font-medium hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800"
                          >
                            Editar Elementos ({sec.items.length})
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateState((prev) => ({
                                ...prev,
                                customSections: prev.customSections.filter((s) => s.id !== sec.id),
                              }))
                            }
                            aria-label={`Eliminar sección ${sec.title}`}
                            className="rounded p-1.5 text-red-700 hover:bg-red-50 dark:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add & Edit Items in Selected Section */}
                {activeCustomSec && (
                  <div className="space-y-4 rounded-lg border border-stone-200 p-4 dark:border-stone-800">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase text-stone-500">
                        Elementos actuales en &ldquo;{activeCustomSec.title}&rdquo; ({activeCustomSec.items.length})
                      </h4>
                      <div className="divide-y divide-stone-200 rounded border border-stone-200 bg-stone-50/60 dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-950/60">
                        {activeCustomSec.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <input
                                type="text"
                                aria-label={`Editar título de ${item.title}`}
                                value={item.title}
                                onChange={(e) =>
                                  onUpdateState((prev) => ({
                                    ...prev,
                                    customSections: prev.customSections.map((s) =>
                                      s.id === activeCustomSec.id
                                        ? {
                                            ...s,
                                            items: s.items.map((it) =>
                                              it.id === item.id ? { ...it, title: e.target.value } : it
                                            ),
                                          }
                                        : s
                                    ),
                                  }))
                                }
                                className="w-full rounded border border-stone-200 bg-white px-2 py-1 font-semibold dark:border-stone-700 dark:bg-stone-900"
                              />
                              <input
                                type="text"
                                aria-label={`Editar texto de ${item.title}`}
                                value={item.body}
                                onChange={(e) =>
                                  onUpdateState((prev) => ({
                                    ...prev,
                                    customSections: prev.customSections.map((s) =>
                                      s.id === activeCustomSec.id
                                        ? {
                                            ...s,
                                            items: s.items.map((it) =>
                                              it.id === item.id ? { ...it, body: e.target.value } : it
                                            ),
                                          }
                                        : s
                                    ),
                                  }))
                                }
                                className="mt-1 w-full rounded border border-stone-200 bg-white px-2 py-1 text-stone-600 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateState((prev) => ({
                                  ...prev,
                                  customSections: prev.customSections.map((s) =>
                                    s.id === activeCustomSec.id
                                      ? { ...s, items: s.items.filter((it) => it.id !== item.id) }
                                      : s
                                  ),
                                }))
                              }
                              aria-label={`Eliminar elemento ${item.title}`}
                              className="rounded p-1.5 text-red-700 hover:bg-red-50 dark:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <form onSubmit={handleAddItemToSection} className="space-y-3 pt-2">
                      <h4 className="text-xs font-semibold uppercase text-stone-500">
                        + Agregar Nueva Tarjeta / Elemento a &ldquo;{activeCustomSec.title}&rdquo;
                      </h4>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Título del elemento *"
                          value={newItemTitle}
                          onChange={(e) => setNewItemTitle(e.target.value)}
                          className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                        <input
                          type="text"
                          placeholder="Subtítulo o fecha (ej. Ejercicio 2026)"
                          value={newItemSubtitle}
                          onChange={(e) => setNewItemSubtitle(e.target.value)}
                          className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Contenido o descripción..."
                        value={newItemBody}
                        onChange={(e) => setNewItemBody(e.target.value)}
                        className="w-full rounded border border-stone-300 p-2.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Texto del botón/enlace (opcional)"
                          value={newItemLinkText}
                          onChange={(e) => setNewItemLinkText(e.target.value)}
                          className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                        <input
                          type="text"
                          placeholder="URL del documento o enlace (opcional)"
                          value={newItemLinkUrl}
                          onChange={(e) => setNewItemLinkUrl(e.target.value)}
                          className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-md bg-stone-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900"
                      >
                        Añadir Elemento a la Sección
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: GESTOR DOCUMENTAL (26 RUBROS & ARTÍCULO 8) */}
            {activeTab === 'documentos' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display-cms text-lg font-semibold">
                    Gestor Documental de Transparencia (26 Rubros, Artículo 8 y Privacidad)
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Publica nuevos archivos PDF, documentos Word o enlaces de nube en cualquiera de los 26 rubros o fracciones del Artículo 8.
                  </p>
                </div>

                {/* Add Document Form */}
                <form
                  onSubmit={handleAddDocument}
                  className="space-y-4 rounded-lg border border-stone-200 bg-stone-50/70 p-5 dark:border-stone-800 dark:bg-stone-950/60"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold uppercase text-emerald-900 dark:text-emerald-400">
                      Destino del Documento:
                    </span>
                    {(['rubro', 'art8', 'privacidad'] as const).map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => setDocTargetKind(kind)}
                        className={`rounded-md px-3 py-1 text-xs font-medium ${
                          docTargetKind === kind
                            ? 'bg-emerald-900 text-white'
                            : 'bg-white text-stone-700 border border-stone-300 dark:bg-stone-900 dark:text-stone-300 dark:border-stone-700'
                        }`}
                      >
                        {kind === 'rubro'
                          ? '26 Rubros de Servicios/Finanzas'
                          : kind === 'art8'
                          ? 'Artículo 8 (Fracciones I–XIV)'
                          : 'Avisos de Privacidad'}
                      </button>
                    ))}
                  </div>

                  {docTargetKind === 'rubro' && (
                    <div>
                      <label htmlFor="select-target-rubro" className="block text-xs font-medium">
                        Seleccionar Rubro (1 al {state.services.rubros.length})
                      </label>
                      <select
                        id="select-target-rubro"
                        value={selectedRubroId}
                        onChange={(e) => setSelectedRubroId(e.target.value)}
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                      >
                        {state.services.rubros.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.number}.- {r.title} ({r.documents.length} archivos)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {docTargetKind === 'art8' && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="select-target-frac" className="block text-xs font-medium">
                          Fracción del Artículo 8
                        </label>
                        <select
                          id="select-target-frac"
                          value={selectedFracId}
                          onChange={(e) => {
                            const fId = e.target.value;
                            setSelectedFracId(fId);
                            const found = state.transparency.fracciones.find((f) => f.id === fId);
                            if (found?.incisos[0]) setSelectedIncisoId(found.incisos[0].id);
                          }}
                          className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                        >
                          {state.transparency.fracciones.map((f) => (
                            <option key={f.id} value={f.id}>
                              Fracción {f.roman} — {f.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="select-target-inciso" className="block text-xs font-medium">
                          Inciso
                        </label>
                        <select
                          id="select-target-inciso"
                          value={selectedIncisoId}
                          onChange={(e) => setSelectedIncisoId(e.target.value)}
                          className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs dark:border-stone-700 dark:bg-stone-900"
                        >
                          {activeFrac?.incisos.map((inc) => (
                            <option key={inc.id} value={inc.id}>
                              {inc.letter} {inc.title.slice(0, 65)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="new-doc-title" className="block text-xs font-medium">
                        Título Oficial del Documento *
                      </label>
                      <input
                        id="new-doc-title"
                        type="text"
                        value={newDocTitle}
                        onChange={(e) => setNewDocTitle(e.target.value)}
                        placeholder="Ej. INGRESOS Y EGRESOS POR CAPÍTULO 2026"
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-doc-year" className="block text-xs font-medium">
                        Año / Ejercicio
                      </label>
                      <input
                        id="new-doc-year"
                        type="text"
                        value={newDocYear}
                        onChange={(e) => setNewDocYear(e.target.value)}
                        placeholder="2026"
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-doc-format" className="block text-xs font-medium">
                        Formato
                      </label>
                      <select
                        id="new-doc-format"
                        value={newDocFormat}
                        onChange={(e) => setNewDocFormat(e.target.value as DocLink['format'])}
                        className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                      >
                        <option value="PDF">PDF</option>
                        <option value="WORD">WORD</option>
                        <option value="NUBE">NUBE (Gobiernos.info)</option>
                        <option value="ENLACE">ENLACE WEB</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="new-doc-url" className="block text-xs font-medium">
                      URL Completa o Ruta Relativa del Archivo PDF / Nube *
                    </label>
                    <input
                      id="new-doc-url"
                      type="text"
                      value={newDocUrl}
                      onChange={(e) => setNewDocUrl(e.target.value)}
                      placeholder="/media/attachments/2026/10/archivo-nuevo.pdf o https://gobiernos.info/..."
                      className="mt-1 w-full rounded border border-stone-300 bg-white px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                  >
                    <FilePlus className="h-3.5 w-3.5" />
                    <span>Agregar Documento al Portal</span>
                  </button>
                </form>

                {/* List of Documents in Active Rubro */}
                {docTargetKind === 'rubro' && activeRubro && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase text-stone-500">
                      Archivos en {activeRubro.number}.- {activeRubro.title} ({activeRubro.documents.length})
                    </h4>
                    <div className="max-h-60 divide-y divide-stone-200 overflow-y-auto rounded-lg border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
                      {activeRubro.documents.map((d) => (
                        <div
                          key={d.id}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold truncate">{d.title}</p>
                            <p className="font-mono-cms text-[11px] text-stone-500 truncate">
                              {d.format} {d.year ? `· ${d.year}` : ''} · {d.url}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteRubroDoc(activeRubro.id, d.id)}
                            aria-label={`Eliminar documento ${d.title}`}
                            className="rounded p-1 text-red-700 hover:bg-red-50 dark:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Create a Brand New Rubro */}
                <form
                  onSubmit={handleCreateRubro}
                  className="space-y-3 rounded-lg border border-stone-200 p-4 dark:border-stone-800"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase text-stone-500">
                    <FolderPlus className="h-4 w-4" />
                    <span>Crear Nuevo Rubro Documental (Rubro {state.services.rubros.length + 1})</span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Nombre del nuevo Rubro (ej. LICITACIONES Y ADQUISICIONES)"
                      value={newRubroTitle}
                      onChange={(e) => setNewRubroTitle(e.target.value)}
                      className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                    <input
                      type="text"
                      placeholder="Descripción breve"
                      value={newRubroDesc}
                      onChange={(e) => setNewRubroDesc(e.target.value)}
                      className="rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-md bg-stone-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-stone-100 dark:text-stone-900"
                  >
                    Crear Rubro {state.services.rubros.length + 1}
                  </button>
                </form>
              </div>
            )}

            {/* TAB 4: SERVICIOS, TARIFAS E INFRACCIONES */}
            {activeTab === 'servicios' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display-cms text-lg font-semibold">
                    Configuración de Parquímetros, Tarifas, Permisos y Claves UMA
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Actualiza las tarifas anuales conforme a la Ley de Ingresos del Municipio de Zapotlán el Grande.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                  <div>
                    <label htmlFor="cms-total-meters" className="block text-xs font-medium">
                      Total de Parquímetros
                    </label>
                    <input
                      id="cms-total-meters"
                      type="number"
                      value={state.services.totalMeters}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: {
                            ...prev.services,
                            totalMeters: parseInt(e.target.value || '550', 10),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-hourly-rate" className="block text-xs font-medium">
                      Tarifa por Hora ($ MXN)
                    </label>
                    <input
                      id="cms-hourly-rate"
                      type="number"
                      step="0.5"
                      value={state.services.hourlyRateMx}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: {
                            ...prev.services,
                            hourlyRateMx: parseFloat(e.target.value || '10'),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-tariff-year" className="block text-xs font-medium">
                      Año Fiscal Vigente
                    </label>
                    <input
                      id="cms-tariff-year"
                      type="number"
                      value={state.services.tariffYear}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: {
                            ...prev.services,
                            tariffYear: parseInt(e.target.value || '2026', 10),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-uma-val" className="block text-xs font-medium">
                      Valor UMA Vigente ($)
                    </label>
                    <input
                      id="cms-uma-val"
                      type="number"
                      step="0.01"
                      value={state.services.umaValueMx}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: {
                            ...prev.services,
                            umaValueMx: parseFloat(e.target.value || '113.14'),
                          },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                </div>

                {/* Permit Plans Editor */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase text-stone-500">
                    Tarifas de Permisos por Anticipado
                  </h4>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {state.services.permitPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className="rounded-lg border border-stone-200 p-3 dark:border-stone-800"
                      >
                        <label
                          htmlFor={`permit-${plan.id}`}
                          className="block text-xs font-semibold"
                        >
                          {plan.name}
                        </label>
                        <div className="mt-1.5 flex items-center gap-1.5">
                          <span className="text-xs text-stone-500">$</span>
                          <input
                            id={`permit-${plan.id}`}
                            type="number"
                            value={plan.priceMx}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                services: {
                                  ...prev.services,
                                  permitPlans: prev.services.permitPlans.map((p) =>
                                    p.id === plan.id
                                      ? { ...p, priceMx: parseFloat(e.target.value || '0') }
                                      : p
                                  ),
                                },
                              }))
                            }
                            className="w-full rounded border border-stone-300 px-2.5 py-1 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bank References */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cms-banorte" className="block text-xs font-medium">
                      Referencia Bancaria BANORTE (CEP)
                    </label>
                    <input
                      id="cms-banorte"
                      type="text"
                      value={state.contact.banorteCep}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, banorteCep: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-banbajio" className="block text-xs font-medium">
                      Número de Servicio BANBAJÍO
                    </label>
                    <input
                      id="cms-banbajio"
                      type="text"
                      value={state.contact.banbajioService}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, banbajioService: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: INSTITUCIÓN, CONTACTO Y RESPALDO JSON */}
            {activeTab === 'institucion' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display-cms text-lg font-semibold">
                    Datos Institucionales, Misión, Visión y Respaldo del Sistema
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Edita la identidad del OPD o exporta/importa toda la base de datos del sitio en formato JSON.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="cms-inst-fullname" className="block text-xs font-medium">
                      Denominación Oficial del Organismo
                    </label>
                    <input
                      id="cms-inst-fullname"
                      type="text"
                      value={state.institution.fullName}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          institution: { ...prev.institution, fullName: e.target.value },
                        }))
                      }
                      className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cms-mission" className="block text-xs font-medium">
                        Nuestra Misión
                      </label>
                      <textarea
                        id="cms-mission"
                        rows={4}
                        value={state.institution.mission}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            institution: { ...prev.institution, mission: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded border border-stone-300 p-2.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-vision" className="block text-xs font-medium">
                        Nuestra Visión
                      </label>
                      <textarea
                        id="cms-vision"
                        rows={4}
                        value={state.institution.vision}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            institution: { ...prev.institution, vision: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded border border-stone-300 p-2.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="cms-contact-phone" className="block text-xs font-medium">
                        Teléfono Oficial
                      </label>
                      <input
                        id="cms-contact-phone"
                        type="text"
                        value={state.contact.phone}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, phone: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-contact-email" className="block text-xs font-medium">
                        Correo Electrónico Oficial
                      </label>
                      <input
                        id="cms-contact-email"
                        type="email"
                        value={state.contact.email}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, email: e.target.value },
                          }))
                        }
                        className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-unit-head" className="block text-xs font-medium">
                        Titular Unidad de Transparencia
                      </label>
                      <input
                        id="cms-unit-head"
                        type="text"
                        value={state.contact.transparencyUnitHead}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              transparencyUnitHead: e.target.value,
                            },
                          }))
                        }
                        className="mt-1 w-full rounded border border-stone-300 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                      />
                    </div>
                  </div>
                </div>

                {/* Backup & Restore Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-950">
                  <div>
                    <h4 className="text-sm font-semibold">
                      Respaldo Completo e Importación del CMS
                    </h4>
                    <p className="text-xs text-stone-500">
                      Descarga un archivo JSON con todos los documentos, secciones y estilos o restaura los datos originales migrados.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Exportar JSON</span>
                    </button>

                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Importar JSON</span>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleImportJson}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        onResetFactory();
                        notify('Sitio restaurado a los datos originales migrados.');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50 dark:border-red-800 dark:bg-stone-900 dark:text-red-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Restaurar Original</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
