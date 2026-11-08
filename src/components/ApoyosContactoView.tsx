import React, { useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CmsState } from '../types/cms';
import { resolveDocumentUrl } from '../utils/cmsLogic';
import { CustomSectionsRenderer } from './CustomSectionsRenderer';

interface ApoyosContactoViewProps {
  state: CmsState;
  mode: 'apoyos' | 'contacto';
  onOpenAdmin: (initialTab?: string) => void;
}

export const ApoyosContactoView: React.FC<ApoyosContactoViewProps> = ({
  state,
  mode,
  onOpenAdmin,
}) => {
  const { supportGallery, contact, institution, theme, transparency } = state;
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [selectedYear, setSelectedYear] = useState('TODOS');

  // Citizen Request / Contact Form State
  const [citizenName, setCitizenName] = useState('');
  const [citizenEmail, setCitizenEmail] = useState('');
  const [requestType, setRequestType] = useState('Solicitud de Acceso a la Información Pública');
  const [messageText, setMessageText] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedFolio, setSubmittedFolio] = useState<string | null>(null);
  const [submissionsLog, setSubmissionsLog] = useState<
    Array<{ folio: string; name: string; type: string; date: string }>
  >([]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenName.trim() || !citizenEmail.trim() || !messageText.trim()) {
      setFormError('Por favor completa tu nombre, correo electrónico y el detalle de tu solicitud.');
      return;
    }
    setFormError('');
    const folio = `OPD-ZAP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedFolio(folio);
    setSubmissionsLog((prev) => [
      {
        folio,
        name: citizenName.trim(),
        type: requestType,
        date: new Date().toLocaleDateString('es-MX'),
      },
      ...prev,
    ]);
    setCitizenName('');
    setCitizenEmail('');
    setMessageText('');
  };

  if (mode === 'apoyos') {
    const filteredAlbums =
      selectedYear === 'TODOS'
        ? supportGallery.albums
        : supportGallery.albums.filter((a) => a.year === selectedYear);

    const totalPhotos = supportGallery.albums.reduce((acc, a) => acc + a.photoCount, 0);

    return (
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6 dark:border-stone-800">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-stone-500 uppercase dark:text-stone-400">
              <span>ASISTENCIA SOCIAL EN ZAPOTLÁN EL GRANDE</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{totalPhotos.toLocaleString('es-MX')} FOTOGRAFÍAS DOCUMENTADAS</span>
            </div>
            <h1 className="font-display-cms mt-1 text-3xl font-semibold text-stone-900 dark:text-stone-100">
              {supportGallery.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {supportGallery.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={resolveDocumentUrl(
                'https://estacionometroszapotlan.org.mx/images/transparencia/14.-%20GALERIA/GALERIA.pdf',
                theme.baseAssetDomain
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Descargar Compendio Galería (PDF)</span>
            </a>
          </div>
        </div>

        {/* Year Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900">
          <p className="text-xs font-medium text-stone-600 dark:text-stone-400">
            Filtrar álbumes fotográficos por ejercicio anual:
          </p>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-100 p-1 dark:bg-stone-800">
            {['TODOS', ...supportGallery.albums.map((a) => a.year)].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`rounded-md px-3 py-1 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                  selectedYear === yr
                    ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-900 dark:text-stone-100'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
                }`}
              >
                {yr === 'TODOS' ? 'Todos (2012–2022)' : yr}
              </button>
            ))}
          </div>
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAlbums.map((album) => {
            const thumbFailed = !!failedThumbs[album.id];
            return (
              <article
                key={album.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-stone-100 dark:bg-stone-950">
                    {!thumbFailed ? (
                      <img
                        src={album.thumbUrl}
                        alt={`${album.title} — ${album.photoCount} fotografías`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [album.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-200 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <Camera className="h-8 w-8 text-emerald-900 dark:text-emerald-400" />
                        <p className="font-display-cms mt-2 text-base font-semibold text-stone-900 dark:text-stone-100">
                          {album.title}
                        </p>
                      </div>
                    )}
                    <div className="bg-gradient-to-t from-black/80 via-black/30 to-transparent absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                      <span className="font-display-cms text-lg font-semibold">
                        {album.title}
                      </span>
                      <span className="font-mono-cms text-xs font-medium tabular-nums">
                        {album.photoCount} Photos
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span className="tabular-nums">Ejercicio {album.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{album.photoCount} fotografías</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                      {album.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-stone-100 px-5 py-3.5 dark:border-stone-800">
                  <a
                    href={resolveDocumentUrl(album.externalUrl, theme.baseAssetDomain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:underline dark:text-emerald-400"
                  >
                    <span>Abrir Álbum Completo ({album.photoCount} fotos)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <CustomSectionsRenderer
          sections={state.customSections}
          currentPage="apoyos"
          baseAssetDomain={theme.baseAssetDomain}
          onEditSection={() => onOpenAdmin('secciones')}
        />
      </div>
    );
  }

  // Contact View
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-stone-500 uppercase dark:text-stone-400">
          <span>ATENCIÓN CIUDADANA Y UNIDAD DE TRANSPARENCIA</span>
          <span aria-hidden="true">·</span>
          <span>ZAPOTLÁN EL GRANDE, JALISCO</span>
        </div>
        <h1 className="font-display-cms mt-1 text-3xl font-semibold text-stone-900 dark:text-stone-100">
          Información de Contacto y Solicitudes de Información
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          Oficinas centrales del OPD Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Official Contact Directory */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
            <h2 className="font-display-cms text-xl font-semibold text-stone-900 dark:text-stone-100">
              Directorio e Información Oficial
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">Domicilio Oficial</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                    {contact.address}, {contact.portalName}, C.P. {contact.postalCode}, {contact.city}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">Teléfono de Atención</p>
                  <p className="mt-0.5 font-mono-cms text-xs text-stone-600 tabular-nums dark:text-stone-300">
                    {contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Correo Electrónico Oficial y Solicitudes
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-0.5 block text-xs font-medium text-emerald-900 hover:underline dark:text-emerald-400"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Horarios de Oficina y Pago de Infracciones
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                    Unidad de Transparencia: {contact.transparencyUnitHours}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                    Caja / Pago de Infracciones: {contact.infractionPaymentHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-stone-100 pt-4 dark:border-stone-800">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900 dark:text-emerald-400" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-stone-100">
                    Referencias Bancarias para Pago de Infracciones
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-300">
                    BANORTE: <strong className="font-mono-cms">Referencia CEP {contact.banorteCep}</strong> · BANBAJÍO: <strong className="font-mono-cms">Servicio {contact.banbajioService}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Notices Box */}
          <div className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
            <h3 className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              Avisos de Privacidad Oficiales
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {transparency.privacyDocs.map((doc) => (
                <li key={doc.id}>
                  <a
                    href={resolveDocumentUrl(doc.url, theme.baseAssetDomain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-stone-800 hover:text-emerald-900 hover:underline dark:text-stone-200 dark:hover:text-emerald-400"
                  >
                    <FileText className="h-3.5 w-3.5 text-emerald-900 dark:text-emerald-400" />
                    <span>{doc.title}</span>
                    <ArrowUpRight className="h-3 w-3 text-stone-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Interactive Solicitud de Información / Atención Ciudadana Form */}
        <div className="rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4 dark:border-stone-800">
            <div>
              <h2 className="font-display-cms text-xl font-semibold text-stone-900 dark:text-stone-100">
                Ventanilla Digital de Atención y Solicitudes de Información
              </h2>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                Titular de la Unidad de Transparencia: {contact.transparencyUnitHead}
              </p>
            </div>
            <a
              href={resolveDocumentUrl(
                '/images/transparencia/24.-TRANSPARENCIA/Formato%20de%20solicitud%20de%20Informaci%C3%B3n.pdf',
                theme.baseAssetDomain
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline dark:text-emerald-400"
            >
              <span>Descargar Formato Oficial PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <form onSubmit={handleFormSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="citizen-name"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Nombre Completo o Seudónimo *
                </label>
                <input
                  id="citizen-name"
                  type="text"
                  required
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="Ej. María Guadalupe Hernández"
                  className="mt-1 w-full rounded-md border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                />
              </div>

              <div>
                <label
                  htmlFor="citizen-email"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Correo Electrónico para Notificaciones *
                </label>
                <input
                  id="citizen-email"
                  type="email"
                  required
                  value={citizenEmail}
                  onChange={(e) => setCitizenEmail(e.target.value)}
                  placeholder="ciudadano@ejemplo.mx"
                  className="mt-1 w-full rounded-md border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="request-type"
                className="block text-xs font-medium text-stone-700 dark:text-stone-300"
              >
                Tipo de Trámite o Consulta
              </label>
              <select
                id="request-type"
                value={requestType}
                onChange={(e) => setRequestType(e.target.value)}
                className="mt-1 w-full rounded-md border border-stone-300 bg-stone-50 px-3 py-2 text-xs text-stone-900 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              >
                <option value="Solicitud de Acceso a la Información Pública">
                  Solicitud de Acceso a la Información Pública (Art. 8 LTAIPEJM)
                </option>
                <option value="Consulta sobre Permisos Mensuales / Trimestrales / Semestrales">
                  Consulta sobre Permisos Anticipados de Estacionómetros
                </option>
                <option value="Aclaración o Descuento de Infracción (Claves I - VII)">
                  Aclaración o Pago de Infracción (Claves I a VII)
                </option>
                <option value="Solicitud de Apoyo o Asistencia Social">
                  Información sobre Participaciones a Instituciones de Asistencia Social
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="citizen-message"
                className="block text-xs font-medium text-stone-700 dark:text-stone-300"
              >
                Descripción de la Solicitud o Mensaje *
              </label>
              <textarea
                id="citizen-message"
                rows={4}
                required
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Describe de forma clara la información pública solicitada o tu consulta sobre el servicio de estacionómetros..."
                className="mt-1 w-full rounded-md border border-stone-300 bg-stone-50 p-3 text-xs text-stone-900 focus:border-emerald-800 focus:bg-white focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-[11px] text-stone-500">
                Tus datos están protegidos conforme al Aviso de Privacidad Integral del OPD ({institution.sujetoObligadoId}).
              </p>
              <button
                type="submit"
                style={{ backgroundColor: 'var(--cms-primary)' }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Registrar Solicitud Ciudadana</span>
              </button>
            </div>
          </form>

          {submittedFolio && (
            <div className="mt-6 rounded-md border border-emerald-800/30 bg-emerald-50/70 p-4 text-xs text-stone-800 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-stone-200">
              <div className="flex items-center gap-2 font-semibold text-emerald-900 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Solicitud Registrada con Folio {submittedFolio}</span>
              </div>
              <p className="mt-1">
                Se ha generado tu acuse de solicitud para la Unidad de Transparencia ({contact.email}). También puedes enviar tu solicitud directamente por correo o en la Plataforma Nacional de Transparencia.
              </p>
            </div>
          )}

          {submissionsLog.length > 0 && (
            <div className="mt-6 border-t border-stone-100 pt-4 dark:border-stone-800">
              <h3 className="text-xs font-semibold text-stone-500 uppercase">
                Solicitudes Recientes en esta Sesión ({submissionsLog.length})
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs">
                {submissionsLog.map((item) => (
                  <li
                    key={item.folio}
                    className="flex items-center justify-between rounded bg-stone-50 px-3 py-1.5 dark:bg-stone-950"
                  >
                    <span>
                      <strong className="font-mono-cms">{item.folio}</strong> · {item.name} — {item.type}
                    </span>
                    <span className="text-stone-400 tabular-nums">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <CustomSectionsRenderer
        sections={state.customSections}
        currentPage="contacto"
        baseAssetDomain={theme.baseAssetDomain}
        onEditSection={() => onOpenAdmin('secciones')}
      />
    </div>
  );
};
