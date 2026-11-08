import React, { useEffect, useState } from 'react';
import {
  Check,
  CloudUpload,
  Download,
  ExternalLink,
  FilePlus,
  FolderPlus,
  Layers,
  LogOut,
  Palette,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Sliders,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  AdminSession,
  checkAdminAccountExists,
  loginAdminWithCredentials,
  logoutAdminSession,
  registerFirstAdmin,
  savePortalConfigToFirestore,
} from '../firebase';
import {
  Articulo8Inciso,
  CmsState,
  CustomSection,
  DocLink,
  PageId,
  ThemeConfig,
} from '../types/cms';
import { resolveDocumentUrl, THEME_PRESETS } from '../utils/cmsLogic';

interface AdminCmsModalProps {
  isOpen: boolean;
  initialTab?: string;
  state: CmsState;
  adminSession: AdminSession | null;
  onAdminSessionChange: (session: AdminSession | null) => void;
  lastCloudSync?: { updatedByUsername?: string; updatedAt?: string } | null;
  onUpdateState: (updater: (prev: CmsState) => CmsState) => void;
  onResetFactory: () => void;
  onClose: () => void;
}

export const AdminCmsModal: React.FC<AdminCmsModalProps> = ({
  isOpen,
  initialTab = 'diseno',
  state,
  adminSession,
  onAdminSessionChange,
  lastCloudSync,
  onUpdateState,
  onResetFactory,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab || 'diseno');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  // Auth / One-time Registration state
  const [checkingAccount, setCheckingAccount] = useState<boolean>(true);
  const [adminAccountExists, setAdminAccountExists] = useState<boolean>(true);
  const [usernameInput, setUsernameInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [authSubmitting, setAuthSubmitting] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setCheckingAccount(true);
    checkAdminAccountExists()
      .then((exists) => {
        if (mounted) {
          setAdminAccountExists(exists);
          setCheckingAccount(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setCheckingAccount(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Document Manager state
  const [docTargetKind, setDocTargetKind] = useState<'rubro' | 'art8' | 'privacidad'>('art8');
  const [selectedRubroId, setSelectedRubroId] = useState<string>(
    state.services.rubros[3]?.id || state.services.rubros[0]?.id || 'rubro-4'
  );
  const [selectedFracId, setSelectedFracId] = useState<string>(
    state.transparency.fracciones.find((f) => f.roman === 'V')?.id ||
      state.transparency.fracciones[0]?.id ||
      'frac-5'
  );
  const [selectedIncisoId, setSelectedIncisoId] = useState<string>(
    state.transparency.fracciones.find((f) => f.roman === 'V')?.incisos[0]?.id ||
      state.transparency.fracciones[0]?.incisos[0]?.id ||
      'f5-a'
  );
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocUrl, setNewDocUrl] = useState('');
  const [newDocYear, setNewDocYear] = useState('2026');
  const [newDocFormat, setNewDocFormat] = useState<DocLink['format']>('PDF');

  // Inline Document Editing state
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [editDocTitle, setEditDocTitle] = useState('');
  const [editDocUrl, setEditDocUrl] = useState('');
  const [editDocYear, setEditDocYear] = useState('');
  const [editDocFormat, setEditDocFormat] = useState<DocLink['format']>('PDF');
  const [editDocSecondaryUrl, setEditDocSecondaryUrl] = useState('');
  const [editDocSecondaryFormat, setEditDocSecondaryFormat] = useState<'PDF' | 'WORD' | ''>('');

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

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      if (!adminAccountExists) {
        const session = await registerFirstAdmin(usernameInput, passwordInput);
        setAdminAccountExists(true);
        onAdminSessionChange(session);
        setPasswordInput('');
      } else {
        const session = await loginAdminWithCredentials(usernameInput, passwordInput);
        onAdminSessionChange(session);
        setPasswordInput('');
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Error de autenticación.'
      );
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = () => {
    logoutAdminSession();
    onAdminSessionChange(null);
    setUsernameInput('');
    setPasswordInput('');
  };

  const handleSaveToCloud = async () => {
    if (!adminSession) return;
    setCloudError(null);
    setIsSavingCloud(true);
    try {
      await savePortalConfigToFirestore(state, adminSession.username);
      notify('Cambios guardados.');
    } catch (err) {
      setCloudError(
        err instanceof Error
          ? err.message
          : 'Error al guardar cambios.'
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
      const targetFracId = activeFrac?.id || selectedFracId;
      const targetIncId = activeInciso?.id || selectedIncisoId;
      onUpdateState((prev) => ({
        ...prev,
        transparency: {
          ...prev.transparency,
          fracciones: prev.transparency.fracciones.map((f) =>
            f.id === targetFracId
              ? {
                  ...f,
                  incisos: f.incisos.map((inc) =>
                    inc.id === targetIncId
                      ? { ...inc, documents: [...inc.documents, createdDoc] }
                      : inc
                  ),
                }
              : f
          ),
        },
      }));
      notify(
        `Documento "${createdDoc.title}" vinculado a Fracción ${activeFrac?.roman || ''} Inciso ${activeInciso?.letter || ''}.`
      );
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

  const startEditingDoc = (doc: DocLink) => {
    setEditingDocId(doc.id);
    setEditDocTitle(doc.title);
    setEditDocUrl(doc.url);
    setEditDocYear(doc.year || '');
    setEditDocFormat(doc.format);
    setEditDocSecondaryUrl(doc.secondaryUrl || '');
    setEditDocSecondaryFormat(doc.secondaryFormat || '');
  };

  const cancelEditingDoc = () => {
    setEditingDocId(null);
    setEditDocTitle('');
    setEditDocUrl('');
    setEditDocYear('');
    setEditDocSecondaryUrl('');
    setEditDocSecondaryFormat('');
  };

  const handleSaveEditDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDocId || !editDocTitle.trim() || !editDocUrl.trim()) {
      notify('El título y la URL del archivo son obligatorios.');
      return;
    }

    const applyDocPatch = (d: DocLink): DocLink =>
      d.id === editingDocId
        ? {
            ...d,
            title: editDocTitle.trim(),
            url: editDocUrl.trim(),
            year: editDocYear.trim() || undefined,
            format: editDocFormat,
            secondaryUrl: editDocSecondaryUrl.trim() || undefined,
            secondaryFormat: editDocSecondaryUrl.trim()
              ? (editDocSecondaryFormat || 'WORD')
              : undefined,
          }
        : d;

    if (docTargetKind === 'art8') {
      const targetFracId = activeFrac?.id || selectedFracId;
      const targetIncId = activeInciso?.id || selectedIncisoId;
      onUpdateState((prev) => ({
        ...prev,
        transparency: {
          ...prev.transparency,
          fracciones: prev.transparency.fracciones.map((f) =>
            f.id === targetFracId
              ? {
                  ...f,
                  incisos: f.incisos.map((inc) =>
                    inc.id === targetIncId
                      ? { ...inc, documents: inc.documents.map(applyDocPatch) }
                      : inc
                  ),
                }
              : f
          ),
        },
      }));
    } else if (docTargetKind === 'rubro') {
      const targetRubroId = activeRubro?.id || selectedRubroId;
      onUpdateState((prev) => ({
        ...prev,
        services: {
          ...prev.services,
          rubros: prev.services.rubros.map((r) =>
            r.id === targetRubroId
              ? { ...r, documents: r.documents.map(applyDocPatch) }
              : r
          ),
        },
      }));
    } else {
      onUpdateState((prev) => ({
        ...prev,
        transparency: {
          ...prev.transparency,
          privacyDocs: prev.transparency.privacyDocs.map(applyDocPatch),
        },
      }));
    }

    setEditingDocId(null);
    notify('Archivo actualizado correctamente.');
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
    if (editingDocId === docId) setEditingDocId(null);
    notify('Archivo eliminado del rubro.');
  };

  const handleDeleteArt8Doc = (fracId: string, incisoId: string, docId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      transparency: {
        ...prev.transparency,
        fracciones: prev.transparency.fracciones.map((f) =>
          f.id === fracId
            ? {
                ...f,
                incisos: f.incisos.map((inc) =>
                  inc.id === incisoId
                    ? { ...inc, documents: inc.documents.filter((d) => d.id !== docId) }
                    : inc
                ),
              }
            : f
        ),
      },
    }));
    if (editingDocId === docId) setEditingDocId(null);
    notify('Archivo eliminado del inciso.');
  };

  const handleDeletePrivacyDoc = (docId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      transparency: {
        ...prev.transparency,
        privacyDocs: prev.transparency.privacyDocs.filter((d) => d.id !== docId),
      },
    }));
    if (editingDocId === docId) setEditingDocId(null);
    notify('Documento eliminado de Avisos de Privacidad.');
  };

  const handleUpdateIncisoField = (
    fracId: string,
    incisoId: string,
    patch: Partial<Pick<Articulo8Inciso, 'letter' | 'title' | 'responseText' | 'lastUpdated'>>
  ) => {
    onUpdateState((prev) => ({
      ...prev,
      transparency: {
        ...prev.transparency,
        fracciones: prev.transparency.fracciones.map((f) =>
          f.id === fracId
            ? {
                ...f,
                incisos: f.incisos.map((inc) =>
                  inc.id === incisoId ? { ...inc, ...patch } : inc
                ),
              }
            : f
        ),
      },
    }));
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

  const activeInciso =
    activeFrac?.incisos.find((inc) => inc.id === selectedIncisoId) ||
    activeFrac?.incisos[0];

  const activeCustomSec =
    state.customSections.find((s) => s.id === selectedCustomSecId) ||
    state.customSections[0];

  if (!adminSession) {
    if (checkingAccount) {
      return (
        <div className="flex min-h-[80vh] items-center justify-center px-4">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Cargando...
          </p>
        </div>
      );
    }

    return (
      <div className="flex min-h-[85vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6 flex flex-col items-center text-center">
            <img
              src="/official/logo-opd.png"
              alt="OPD Estacionómetros Zapotlán"
              className="mb-4 h-10 w-auto object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <h1
              id="cms-admin-title"
              className="text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              {adminAccountExists ? 'Iniciar Sesión' : 'Registrar Administrador'}
            </h1>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Usuario
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoFocus
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2447] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete={adminAccountExists ? 'current-password' : 'new-password'}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2447] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full rounded-lg bg-[#0B2447] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#163a6c] disabled:opacity-50"
            >
              {authSubmitting
                ? 'Procesando...'
                : adminAccountExists
                  ? 'Iniciar Sesión'
                  : 'Registrar'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
      aria-labelledby="cms-admin-title"
    >
      <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
        {/* Top Bar (/admin authenticated header) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0B2447] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <h1 id="cms-admin-title" className="font-display-cms text-lg font-bold sm:text-xl">
              Panel de Administración
            </h1>
            <span className="rounded bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white">
              {adminSession.username}
            </span>
            {lastCloudSync?.updatedAt && (
              <span className="hidden text-xs text-slate-300 sm:inline">
                ({lastCloudSync.updatedAt})
              </span>
            )}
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
              onClick={handleSaveToCloud}
              disabled={isSavingCloud}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F43F0C] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#d93507] disabled:opacity-50"
            >
              <CloudUpload className="h-4 w-4" />
              <span>{isSavingCloud ? 'Guardando...' : 'Guardar Cambios'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Ver Sitio</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Cerrar Sesión</span>
            </button>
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
                    Gestor Documental de Transparencia (Artículo 8, 26 Rubros y Privacidad)
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Consulta, abre, edita, elimina o vincula nuevos archivos PDF, documentos Word y enlaces en cualquier inciso del Artículo 8, rubro de servicios o aviso de privacidad.
                  </p>
                </div>

                {/* Category Selector Tabs */}
                <div className="flex flex-wrap items-center gap-2.5 border-b border-stone-200 pb-4 dark:border-stone-800">
                  <span className="text-xs font-semibold uppercase text-emerald-900 dark:text-emerald-400">
                    Sección a gestionar:
                  </span>
                  {(['art8', 'rubro', 'privacidad'] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        setDocTargetKind(kind);
                        cancelEditingDoc();
                      }}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                        docTargetKind === kind
                          ? 'bg-[#0B2447] text-white shadow-xs'
                          : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {kind === 'art8'
                        ? 'Artículo 8 (Fracciones I–XIV e Incisos)'
                        : kind === 'rubro'
                        ? '26 Rubros de Servicios/Finanzas'
                        : 'Avisos de Privacidad'}
                    </button>
                  ))}
                </div>

                {/* =========================================================
                    1. GESTIÓN DE ARTÍCULO 8 (FRACCIONES E INCISOS)
                   ========================================================= */}
                {docTargetKind === 'art8' && activeFrac && activeInciso && (
                  <div className="space-y-6">
                    {/* Selectors for Fracción & Inciso */}
                    <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-5 space-y-4 dark:border-stone-800 dark:bg-stone-950/60">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="select-target-frac" className="block text-xs font-bold text-stone-800 dark:text-stone-200">
                            1. Seleccionar Fracción del Artículo 8
                          </label>
                          <select
                            id="select-target-frac"
                            value={activeFrac.id}
                            onChange={(e) => {
                              const fId = e.target.value;
                              setSelectedFracId(fId);
                              cancelEditingDoc();
                              const found = state.transparency.fracciones.find((f) => f.id === fId);
                              if (found?.incisos[0]) setSelectedIncisoId(found.incisos[0].id);
                            }}
                            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs font-medium dark:border-stone-700 dark:bg-stone-900"
                          >
                            {state.transparency.fracciones.map((f) => {
                              const fracDocsCount = f.incisos.reduce((sum, i) => sum + i.documents.length, 0);
                              return (
                                <option key={f.id} value={f.id}>
                                  Fracción {f.roman} — {f.title.slice(0, 65)} ({f.incisos.length} incisos · {fracDocsCount} archivos)
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="select-target-inciso" className="block text-xs font-bold text-stone-800 dark:text-stone-200">
                            2. Seleccionar Inciso
                          </label>
                          <select
                            id="select-target-inciso"
                            value={activeInciso.id}
                            onChange={(e) => {
                              setSelectedIncisoId(e.target.value);
                              cancelEditingDoc();
                            }}
                            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs font-medium dark:border-stone-700 dark:bg-stone-900"
                          >
                            {activeFrac.incisos.map((inc) => (
                              <option key={inc.id} value={inc.id}>
                                {inc.letter} {inc.title.slice(0, 58)} ({inc.documents.length}{' '}
                                {inc.documents.length === 1 ? 'archivo' : 'archivos'})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Quick-jump bar of all incisos in the selected Fracción */}
                      <div className="pt-1">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                          Acceso rápido a incisos de la Fracción {activeFrac.roman} (resaltados los que tienen archivos):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeFrac.incisos.map((inc) => {
                            const isSelected = inc.id === activeInciso.id;
                            const hasDocs = inc.documents.length > 0;
                            return (
                              <button
                                key={inc.id}
                                type="button"
                                onClick={() => {
                                  setSelectedIncisoId(inc.id);
                                  cancelEditingDoc();
                                }}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                                  isSelected
                                    ? 'bg-[#F43F0C] text-white shadow-xs'
                                    : hasDocs
                                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-300 dark:border-stone-800'
                                }`}
                              >
                                <span>{inc.letter}</span>
                                {hasDocs && (
                                  <span
                                    className={`rounded px-1 text-[10px] ${
                                      isSelected
                                        ? 'bg-white/25 text-white'
                                        : 'bg-emerald-700 text-white'
                                    }`}
                                  >
                                    {inc.documents.length}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Linked Documents List for Active Inciso (View, Edit, Delete) */}
                    <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F43F0C]">
                            Fracción {activeFrac.roman} · Inciso {activeInciso.letter}
                          </span>
                          <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                            Archivos y Enlaces Vinculados a este Inciso ({activeInciso.documents.length})
                          </h4>
                        </div>
                      </div>

                      {activeInciso.documents.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4 text-center text-xs text-stone-500 dark:border-stone-700 dark:bg-stone-950/50">
                          No hay archivos vinculados actualmente al inciso <strong>{activeInciso.letter}</strong>. Puedes vincular uno usando el formulario de abajo.
                        </div>
                      ) : (
                        <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 dark:divide-stone-800 dark:border-stone-800">
                          {activeInciso.documents.map((d) => {
                            const isEditingThis = editingDocId === d.id;
                            const resolvedHref = resolveDocumentUrl(d.url, state.theme.baseAssetDomain);
                            return (
                              <div key={d.id} className="p-4 space-y-3">
                                {!isEditingThis ? (
                                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                    <div className="min-w-0 flex-1 space-y-1">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded bg-stone-100 px-2 py-0.5 font-mono-cms text-[10px] font-bold text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                                          {d.format}
                                        </span>
                                        {d.year && (
                                          <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono-cms text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                            Año {d.year}
                                          </span>
                                        )}
                                        <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                                          {d.title}
                                        </p>
                                      </div>
                                      <p className="font-mono-cms text-[11px] text-stone-500 break-all">
                                        {d.url}
                                      </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                                      <a
                                        href={resolvedHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                                      >
                                        <ExternalLink className="h-3.5 w-3.5" />
                                        <span>Abrir</span>
                                      </a>
                                      <button
                                        type="button"
                                        onClick={() => startEditingDoc(d)}
                                        className="inline-flex items-center gap-1 rounded-md bg-[#0B2447] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#163a6c]"
                                      >
                                        <Pencil className="h-3.5 w-3.5" />
                                        <span>Editar</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleDeleteArt8Doc(activeFrac.id, activeInciso.id, d.id)
                                        }
                                        aria-label={`Eliminar documento ${d.title}`}
                                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        <span>Eliminar</span>
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <form
                                    onSubmit={handleSaveEditDoc}
                                    className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 dark:border-blue-900/50 dark:bg-blue-950/20"
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs font-bold text-[#0B2447] dark:text-blue-300">
                                        Editando archivo: {d.title}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={cancelEditingDoc}
                                        className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800"
                                      >
                                        <X className="h-3.5 w-3.5" />
                                        <span>Cancelar</span>
                                      </button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                                      <div className="sm:col-span-2">
                                        <label className="block text-[11px] font-semibold">
                                          Título del Documento *
                                        </label>
                                        <input
                                          type="text"
                                          value={editDocTitle}
                                          onChange={(e) => setEditDocTitle(e.target.value)}
                                          className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-semibold">
                                          Año / Ejercicio
                                        </label>
                                        <input
                                          type="text"
                                          value={editDocYear}
                                          onChange={(e) => setEditDocYear(e.target.value)}
                                          className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[11px] font-semibold">
                                          Formato
                                        </label>
                                        <select
                                          value={editDocFormat}
                                          onChange={(e) =>
                                            setEditDocFormat(e.target.value as DocLink['format'])
                                          }
                                          className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900"
                                        >
                                          <option value="PDF">PDF</option>
                                          <option value="WORD">WORD</option>
                                          <option value="NUBE">NUBE (Gobiernos.info)</option>
                                          <option value="ENLACE">ENLACE WEB</option>
                                        </select>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-[11px] font-semibold">
                                        URL o Ruta del Archivo *
                                      </label>
                                      <input
                                        type="text"
                                        value={editDocUrl}
                                        onChange={(e) => setEditDocUrl(e.target.value)}
                                        className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1.5 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                                      />
                                    </div>
                                    <div className="flex items-center gap-2 pt-1">
                                      <button
                                        type="submit"
                                        className="inline-flex items-center gap-1.5 rounded-md bg-emerald-800 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                                      >
                                        <Check className="h-3.5 w-3.5" />
                                        <span>Guardar Cambios del Archivo</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={cancelEditingDoc}
                                        className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                                      >
                                        Cancelar
                                      </button>
                                    </div>
                                  </form>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Editable Inciso Title & Official Response Text / Description */}
                      <div className="mt-4 space-y-3 border-t border-stone-200 pt-4 dark:border-stone-800">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                          Texto y Descripción Oficial del Inciso {activeInciso.letter}
                        </h5>
                        <div>
                          <label
                            htmlFor="edit-inciso-title"
                            className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                          >
                            Título del Inciso ({activeInciso.letter})
                          </label>
                          <input
                            id="edit-inciso-title"
                            type="text"
                            value={activeInciso.title}
                            onChange={(e) =>
                              handleUpdateIncisoField(activeFrac.id, activeInciso.id, {
                                title: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-950"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="edit-inciso-response"
                            className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                          >
                            Descripción / Respuesta Oficial del Inciso
                          </label>
                          <textarea
                            id="edit-inciso-response"
                            rows={3}
                            value={activeInciso.responseText || ''}
                            onChange={(e) =>
                              handleUpdateIncisoField(activeFrac.id, activeInciso.id, {
                                responseText: e.target.value,
                              })
                            }
                            placeholder="Ej. Este inciso no aplica para este Organismo Público Descentralizado..."
                            className="mt-1 w-full rounded-md border border-stone-300 bg-white p-2.5 text-xs leading-relaxed dark:border-stone-700 dark:bg-stone-950"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* =========================================================
                    2. GESTIÓN DE 26 RUBROS DE SERVICIOS / FINANZAS
                   ========================================================= */}
                {docTargetKind === 'rubro' && activeRubro && (
                  <div className="space-y-5">
                    <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-4 dark:border-stone-800 dark:bg-stone-950/60">
                      <label htmlFor="select-target-rubro" className="block text-xs font-bold text-stone-800 dark:text-stone-200">
                        Seleccionar Rubro (1 al {state.services.rubros.length})
                      </label>
                      <select
                        id="select-target-rubro"
                        value={activeRubro.id}
                        onChange={(e) => {
                          setSelectedRubroId(e.target.value);
                          cancelEditingDoc();
                        }}
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-xs font-medium dark:border-stone-700 dark:bg-stone-900"
                      >
                        {state.services.rubros.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.number}.- {r.title} ({r.documents.length} archivos)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                      <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                        Archivos en {activeRubro.number}.- {activeRubro.title} ({activeRubro.documents.length})
                      </h4>

                      <div className="max-h-96 divide-y divide-stone-200 overflow-y-auto rounded-lg border border-stone-200 dark:divide-stone-800 dark:border-stone-800">
                        {activeRubro.documents.map((d) => {
                          const isEditingThis = editingDocId === d.id;
                          const resolvedHref = resolveDocumentUrl(d.url, state.theme.baseAssetDomain);
                          return (
                            <div key={d.id} className="p-3.5">
                              {!isEditingThis ? (
                                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                                      {d.title}
                                    </p>
                                    <p className="font-mono-cms text-[11px] text-stone-500 break-all">
                                      {d.format} {d.year ? `· ${d.year}` : ''} · {d.url}
                                    </p>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                                    <a
                                      href={resolvedHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                                    >
                                      <ExternalLink className="h-3.5 w-3.5" />
                                      <span>Abrir</span>
                                    </a>
                                    <button
                                      type="button"
                                      onClick={() => startEditingDoc(d)}
                                      className="inline-flex items-center gap-1 rounded-md bg-[#0B2447] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#163a6c]"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                      <span>Editar</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteRubroDoc(activeRubro.id, d.id)}
                                      aria-label={`Eliminar documento ${d.title}`}
                                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                      <span>Eliminar</span>
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <form
                                  onSubmit={handleSaveEditDoc}
                                  className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/40 p-3 dark:border-blue-900/50 dark:bg-blue-950/20"
                                >
                                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                                    <div className="sm:col-span-2">
                                      <label className="block text-[11px] font-semibold">Título *</label>
                                      <input
                                        type="text"
                                        value={editDocTitle}
                                        onChange={(e) => setEditDocTitle(e.target.value)}
                                        className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[11px] font-semibold">Año</label>
                                      <input
                                        type="text"
                                        value={editDocYear}
                                        onChange={(e) => setEditDocYear(e.target.value)}
                                        className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[11px] font-semibold">Formato</label>
                                      <select
                                        value={editDocFormat}
                                        onChange={(e) =>
                                          setEditDocFormat(e.target.value as DocLink['format'])
                                        }
                                        className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                                      >
                                        <option value="PDF">PDF</option>
                                        <option value="WORD">WORD</option>
                                        <option value="NUBE">NUBE</option>
                                        <option value="ENLACE">ENLACE</option>
                                      </select>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-[11px] font-semibold">URL *</label>
                                    <input
                                      type="text"
                                      value={editDocUrl}
                                      onChange={(e) => setEditDocUrl(e.target.value)}
                                      className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                                    />
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="submit"
                                      className="inline-flex items-center gap-1 rounded bg-emerald-800 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                                    >
                                      <Check className="h-3.5 w-3.5" />
                                      <span>Guardar</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={cancelEditingDoc}
                                      className="rounded border border-stone-300 bg-white px-2.5 py-1 text-xs text-stone-700"
                                    >
                                      Cancelar
                                    </button>
                                  </div>
                                </form>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* =========================================================
                    3. GESTIÓN DE AVISOS DE PRIVACIDAD
                   ========================================================= */}
                {docTargetKind === 'privacidad' && (
                  <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4 shadow-xs dark:border-stone-800 dark:bg-stone-900">
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                      Documentos en Avisos de Privacidad ({state.transparency.privacyDocs.length})
                    </h4>
                    <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 dark:divide-stone-800 dark:border-stone-800">
                      {state.transparency.privacyDocs.map((d) => {
                        const isEditingThis = editingDocId === d.id;
                        const resolvedHref = resolveDocumentUrl(d.url, state.theme.baseAssetDomain);
                        return (
                          <div key={d.id} className="p-3.5">
                            {!isEditingThis ? (
                              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-bold text-stone-900 dark:text-stone-100">
                                    {d.title}
                                  </p>
                                  <p className="font-mono-cms text-[11px] text-stone-500 break-all">
                                    {d.format} · {d.url}
                                  </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 shrink-0">
                                  <a
                                    href={resolvedHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>Abrir</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => startEditingDoc(d)}
                                    className="inline-flex items-center gap-1 rounded-md bg-[#0B2447] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#163a6c]"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span>Editar</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeletePrivacyDoc(d.id)}
                                    aria-label={`Eliminar documento ${d.title}`}
                                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>Eliminar</span>
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <form
                                onSubmit={handleSaveEditDoc}
                                className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/40 p-3 dark:border-blue-900/50 dark:bg-blue-950/20"
                              >
                                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                  <div>
                                    <label className="block text-[11px] font-semibold">Título *</label>
                                    <input
                                      type="text"
                                      value={editDocTitle}
                                      onChange={(e) => setEditDocTitle(e.target.value)}
                                      className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[11px] font-semibold">URL *</label>
                                    <input
                                      type="text"
                                      value={editDocUrl}
                                      onChange={(e) => setEditDocUrl(e.target.value)}
                                      className="mt-1 w-full rounded border border-stone-300 bg-white px-2.5 py-1 font-mono-cms text-xs dark:border-stone-700 dark:bg-stone-900"
                                    />
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="submit"
                                    className="inline-flex items-center gap-1 rounded bg-emerald-800 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                    <span>Guardar</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={cancelEditingDoc}
                                    className="rounded border border-stone-300 bg-white px-2.5 py-1 text-xs text-stone-700"
                                  >
                                    Cancelar
                                  </button>
                                </div>
                              </form>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* =========================================================
                    FORMULARIO PARA AGREGAR / VINCULAR NUEVO ARCHIVO
                   ========================================================= */}
                <form
                  onSubmit={handleAddDocument}
                  className="space-y-4 rounded-xl border border-stone-200 bg-stone-50/70 p-5 dark:border-stone-800 dark:bg-stone-950/60"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-400">
                    + Vincular Nuevo Archivo a{' '}
                    {docTargetKind === 'art8'
                      ? `Fracción ${activeFrac?.roman || ''} · Inciso ${activeInciso?.letter || ''}`
                      : docTargetKind === 'rubro'
                      ? `Rubro ${activeRubro?.number || ''}.- ${activeRubro?.title || ''}`
                      : 'Avisos de Privacidad'}
                  </h4>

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
                        placeholder="Ej. PRESUPUESTO DE EGRESOS 2026"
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <FilePlus className="h-3.5 w-3.5" />
                    <span>Agregar Documento al Portal</span>
                  </button>
                </form>

                {/* Create a Brand New Rubro (when in rubro mode) */}
                {docTargetKind === 'rubro' && (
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
                )}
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
