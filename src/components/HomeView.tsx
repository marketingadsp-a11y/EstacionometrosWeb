import React from 'react';
import { Folder } from 'lucide-react';
import { CmsState, DocLink, PageId } from '../types/cms';
import { CustomSectionsRenderer } from './CustomSectionsRenderer';

interface HomeViewProps {
  state: CmsState;
  onNavigate: (page: PageId, hash?: string) => void;
  onInspectDoc: (doc: DocLink, contextLabel: string) => void;
  onOpenAdmin: (initialTab?: string) => void;
}

function getYoutubeEmbedUrl(url: string): string {
  if (!url) return 'https://www.youtube.com/embed/qd1BodheBYk';
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  const videoId = match ? match[1] : 'qd1BodheBYk';
  return `https://www.youtube.com/embed/${videoId}`;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  onNavigate,
  onOpenAdmin,
}) => {
  const { institution, theme } = state;
  const embedUrl = getYoutubeEmbedUrl(institution.videoUrl);

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* =====================================================================
          1. HERO BANNER CON IMAGEN OFICIAL Y SOLO LOS 2 BOTONES PRINCIPALES
         ===================================================================== */}
      <section className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-slate-900 sm:min-h-[620px]">
        <img
          src="/official/servicio-parquimetro.jpeg"
          alt="Estacionómetros Zapotlán - Centro Histórico"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/30"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
          <h1 className="font-display-cms text-4xl font-semibold tracking-tight text-white drop-shadow-md sm:text-6xl">
            Estacionómetros Zapotlán
          </h1>

          <div className="my-4 text-xl font-light text-white/90 select-none" aria-hidden="true">
            -
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <button
              type="button"
              onClick={() => onNavigate('servicios')}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F43F0C] px-8 py-4 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-all hover:bg-[#d93507] hover:shadow-xl sm:text-sm"
            >
              <Folder className="h-4 w-4 fill-current" />
              <span>Información de Estacionómetros</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('transparencia')}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-xs font-bold tracking-wider text-slate-950 uppercase shadow-lg transition-all hover:bg-slate-100 hover:shadow-xl sm:text-sm"
            >
              <Folder className="h-4 w-4 fill-current text-slate-950" />
              <span>Transparencia</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. BIENVENIDOS AL OPD (MISIÓN Y VISIÓN ESENCIALES)
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna Izquierda: Bienvenida, Misión y Visión */}
          <div className="lg:col-span-7">
            <p className="text-xl font-normal text-slate-800 sm:text-2xl dark:text-slate-200">
              Bienvenidos al OPD
            </p>
            <h2 className="font-display-cms mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Estacionómetros Zapotlán
            </h2>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              <p className="text-justify">
                <strong className="font-bold text-slate-900 uppercase dark:text-white">
                  NUESTRA MISIÓN:{' '}
                </strong>
                {institution.mission}
              </p>

              <p className="text-justify">
                <strong className="font-bold text-slate-900 uppercase dark:text-white">
                  NUESTRA VISIÓN:{' '}
                </strong>
                {institution.vision}
              </p>
            </div>
          </div>

          {/* Columna Derecha: Imagen / Tarjeta Institucional (661x411 proporción limpia) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[661/411] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <img
                src="/official/servicio-parquimetro.jpeg"
                alt="Servicio de Parquímetros en Zapotlán el Grande"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 text-white">
                <p className="text-xs font-semibold tracking-wider text-orange-300 uppercase">
                  Asistencia Social · Zapotlán el Grande
                </p>
                <p className="mt-1 text-sm font-medium leading-snug text-white/95">
                  El 70% del ingreso neto se destina a Instituciones de Asistencia Social y el 30% al H. Ayuntamiento para programas asistenciales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. VIDEO OFICIAL: ENTREGA DE APOYOS DE ESTACIONÓMETROS
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-6 pb-16 lg:pb-20">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black shadow-md">
          <iframe
            src={embedUrl}
            title="Entrega de Apoyos de Estacionómetros - Gobierno de Zapotlán el Grande"
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Secciones Personalizadas adicionales desde el Panel Admin CMS */}
        {state.customSections.some((s) => s.visible && s.targetPage === 'inicio') && (
          <div className="mt-12">
            <CustomSectionsRenderer
              sections={state.customSections}
              currentPage="inicio"
              baseAssetDomain={theme.baseAssetDomain}
              onNavigate={onNavigate}
              onEditSection={() => onOpenAdmin('secciones')}
            />
          </div>
        )}
      </section>
    </div>
  );
};
