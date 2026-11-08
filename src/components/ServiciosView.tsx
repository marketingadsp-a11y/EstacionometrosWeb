import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Calculator,
  ChevronDown,
  ChevronRight,
  Clock,
  Coins,
  CreditCard,
  ExternalLink,
  FileText,
  Images,
  Plus,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { CmsState, DocLink } from '../types/cms';
import {
  calculateInfractionPayment,
  calculateParkingTime,
  filterServiceRubros,
  resolveDocumentUrl,
} from '../utils/cmsLogic';
import { CustomSectionsRenderer } from './CustomSectionsRenderer';

interface ServiciosViewProps {
  state: CmsState;
  initialAnchor?: string;
  onInspectDoc: (doc: DocLink, contextLabel: string) => void;
  onOpenAdmin: (initialTab?: string) => void;
}

const UMA_WORDS: Record<number, string> = {
  2: '2 DOS UMA',
  3: '3 TRES UMA',
  10: '10 DIEZ UMA',
  15: '15 QUINCE UMA',
  32: '32 TREINTA Y DOS UMA',
};

export const ServiciosView: React.FC<ServiciosViewProps> = ({
  state,
  initialAnchor,
  onInspectDoc,
  onOpenAdmin,
}) => {
  const { services, contact, theme } = state;

  // Accordion open state for the 26 Rubros in the right column
  const [openRubros, setOpenRubros] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showSimulator, setShowSimulator] = useState(false);

  // Interactive Coin Simulator state
  const [coinCounts, setCoinCounts] = useState<Record<number, number>>({
    1: 0,
    2: 0,
    5: 1,
    10: 1,
  });

  // Interactive Infraction Discount Calculator state
  const [selectedInfractionId, setSelectedInfractionId] = useState(
    services.infractions[0]?.id || 'inf-1'
  );
  const [daysElapsed, setDaysElapsed] = useState(3);

  // Deep-link support (e.g., navigating directly to a specific rubro or section)
  useEffect(() => {
    if (!initialAnchor) return;
    if (initialAnchor.startsWith('rubro-')) {
      setOpenRubros((prev) => ({ ...prev, [initialAnchor]: true }));
      setTimeout(() => {
        const el = document.getElementById(initialAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      setTimeout(() => {
        const el = document.getElementById(initialAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [initialAnchor]);

  const toggleRubro = (id: string) => {
    setOpenRubros((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredRubros = filterServiceRubros(
    services.rubros,
    searchQuery,
    'TODOS',
    'TODOS'
  );

  const isSearching = searchQuery.trim().length > 0;

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const r of filteredRubros) {
      next[r.id] = true;
    }
    setOpenRubros(next);
  };

  const collapseAll = () => {
    setOpenRubros({});
  };

  const medioTiempoPlans = services.permitPlans.filter(
    (p) => p.modality === 'Medio Tiempo'
  );
  const tiempoCompletoPlans = services.permitPlans.filter(
    (p) => p.modality === 'Tiempo Completo'
  );

  const parkingCalc = calculateParkingTime(coinCounts, services.hourlyRateMx);
  const selectedRule =
    services.infractions.find((r) => r.id === selectedInfractionId) ||
    services.infractions[0];
  const infractionCalc = calculateInfractionPayment(
    selectedRule,
    services.umaValueMx,
    daysElapsed
  );

  return (
    <div className="bg-white py-10 sm:py-14 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        {/* ===================================================================
            BLOQUE SUPERIOR: FOTO DE PARQUÍMETROS (IZQUIERDA) + SERVICIO Y HORARIO (DERECHA)
           =================================================================== */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Izquierda: Fotografía oficial de los Parquímetros en Zapotlán */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md dark:border-slate-800 dark:bg-slate-900">
              <img
                src="/official/servicio-parquimetro.jpeg"
                alt="Parquímetros en el Centro Histórico de Zapotlán el Grande"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1E3356] px-5 py-3 text-xs text-white">
                <span className="font-semibold">
                  Centro Histórico de Zapotlán el Grande
                </span>
                <span className="font-mono-cms rounded-full bg-white/15 px-3 py-0.5 font-bold text-orange-300 tabular-nums">
                  {services.totalMeters} Parquímetros Instalados
                </span>
              </div>
            </div>
          </div>

          {/* Derecha: Servicio de Estacionómetros y Horario de Operación */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="font-display-cms text-lg font-extrabold tracking-wide text-slate-900 uppercase sm:text-xl dark:text-white">
                SERVICIO DE ESTACIONÓMETROS:
              </h1>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300">
              <p>
                Existen instalados{' '}
                <strong className="font-bold text-slate-900 dark:text-white">
                  {services.totalMeters} aparatos de parquímetros
                </strong>{' '}
                distribuidos en diferentes calles de la zona del Centro Histórico de Zapotlán.
              </p>

              <p>
                Por lo anterior los estacionómetros forman parte de tu entorno y están para servirte, usuario colabora evitando ser{' '}
                <strong className="font-extrabold text-slate-900 uppercase dark:text-white">
                  INFRACCIONADO
                </strong>
                , siguiendo estas sencillas reglas:
              </p>

              <div className="rounded-xl border-l-4 border-[#F43F0C] bg-slate-50 p-4 text-sm font-medium text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                Utiliza solamente monedas de{' '}
                <strong className="font-bold text-slate-900 dark:text-white">
                  $1.00, $2.00, $5.00 y $10.00
                </strong>{' '}
                las demás no darán tiempo, ponlas en la ranura correspondiente.
              </div>
            </div>

            {/* Horario de Operación de los Estacionómetros */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Clock className="h-5 w-5 text-[#F43F0C]" />
                <h2 className="font-display-cms text-sm font-extrabold tracking-wide uppercase sm:text-base">
                  HORARIO DE OPERACIÓN DE LOS ESTACIONÓMETROS
                </h2>
              </div>

              <div className="mt-4 space-y-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-2.5 shadow-2xs dark:bg-slate-950">
                  <span>LUNES A VIERNES</span>
                  <span className="font-mono-cms font-bold text-[#283C63] dark:text-orange-400">
                    DE 9:00 A 20:00 HORAS
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-2.5 shadow-2xs dark:bg-slate-950">
                  <span>SÁBADOS</span>
                  <span className="font-mono-cms font-bold text-[#283C63] dark:text-orange-400">
                    DE 9:00 A 14:00 HORAS
                  </span>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium tracking-wide text-slate-600 uppercase dark:text-slate-400">
                EXCEPTO DÍAS FESTIVOS OFICIALES CONFORME A LA LEY FEDERAL DEL TRABAJO.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            BLOQUE PRINCIPAL EN 2 COLUMNAS:
            IZQUIERDA: TARIFAS 2026 + PERMISOS + CLAVES I-VII + PAGO BANCARIO
            DERECHA: ACORDEÓN DE LOS 26 RUBROS CON TODOS SUS LINKS PDF / NUBE
           =================================================================== */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* =================================================================
              COLUMNA IZQUIERDA: TARIFAS, PERMISOS Y TABULADOR DE INFRACCIONES
             ================================================================= */}
          <div className="space-y-8 lg:col-span-6">
            {/* 1. TARIFAS VIGENTES EN EL AÑO 2026 */}
            <div
              id="horarios-tarifas"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <h2 className="font-display-cms text-2xl font-extrabold tracking-tight text-slate-900 uppercase dark:text-white">
                    TARIFAS VIGENTES EN EL AÑO {services.tariffYear}
                  </h2>
                  <p className="mt-1 text-sm font-bold text-[#F43F0C] uppercase">
                    ES DE ${services.hourlyRateMx.toFixed(2)} PESOS X HORA
                  </p>
                </div>
                <Coins className="h-6 w-6 text-[#283C63] dark:text-slate-400" />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="font-mono-cms text-base font-extrabold text-slate-900 dark:text-white">
                    $ 1.00
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    te dará <strong className="font-bold text-slate-900 dark:text-white">6 minutos</strong>
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="font-mono-cms text-base font-extrabold text-slate-900 dark:text-white">
                    $ 5.00
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    te dará <strong className="font-bold text-slate-900 dark:text-white">30 minutos</strong>
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="font-mono-cms text-base font-extrabold text-slate-900 dark:text-white">
                    $ 2.00
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    te dará <strong className="font-bold text-slate-900 dark:text-white">12 minutos</strong>
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="font-mono-cms text-base font-extrabold text-slate-900 dark:text-white">
                    $ 10.00
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    te dará <strong className="font-bold text-slate-900 dark:text-white">1 hora</strong>
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Utiliza solamente monedas de $1.00, $2.00, $5.00 y $10.00 las demás no darán tiempo, ponlas en la ranura correspondiente.
              </p>
            </div>

            {/* 2. PERMISOS POR ANTICIPADO */}
            <div
              id="permisos-anticipados"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-display-cms text-base font-extrabold tracking-wide text-slate-900 uppercase dark:text-white">
                Permisos de Estacionamiento por Anticipado
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                El Organismo Público Descentralizado de Estacionómetros puede conceder a particulares permisos para estacionarse en espacios cubiertos por estacionómetros mediante el pago por anticipado de la siguiente forma:
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Medio Tiempo */}
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs font-extrabold tracking-wider text-[#283C63] uppercase dark:text-orange-400">
                    Modalidad Medio Tiempo
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {medioTiempoPlans.map((plan) => (
                      <li
                        key={plan.id}
                        className="flex items-center justify-between border-b border-slate-200/60 pb-1.5 last:border-0 last:pb-0 dark:border-slate-800"
                      >
                        <span>• {plan.name}:</span>
                        <strong className="font-mono-cms font-bold text-slate-900 tabular-nums dark:text-white">
                          ${plan.priceMx.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        </strong>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tiempo Completo */}
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs font-extrabold tracking-wider text-[#283C63] uppercase dark:text-orange-400">
                    Modalidad Tiempo Completo
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {tiempoCompletoPlans.map((plan) => (
                      <li
                        key={plan.id}
                        className="flex items-center justify-between border-b border-slate-200/60 pb-1.5 last:border-0 last:pb-0 dark:border-slate-800"
                      >
                        <span>• {plan.name}:</span>
                        <strong className="font-mono-cms font-bold text-slate-900 tabular-nums dark:text-white">
                          ${plan.priceMx.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                        </strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. CLAVES DE INFRACCIÓN (CLAVE I A CLAVE VII) */}
            <div
              id="tabulador-infracciones"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <h3 className="font-display-cms text-lg font-extrabold text-slate-900 uppercase dark:text-white">
                    Tabulador de Infracciones (Claves I a VII)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sanciones en Unidad de Medida y Actualización (UMA) · Ley de Ingresos Vigente
                  </p>
                </div>
                <ShieldAlert className="h-6 w-6 text-[#F43F0C]" />
              </div>

              <div className="mt-5 space-y-4">
                {services.infractions.map((inf) => {
                  const umaLabel = UMA_WORDS[inf.umaCount] || `${inf.umaCount} UMA`;
                  return (
                    <div
                      key={inf.id}
                      className={`rounded-xl border p-4 text-sm leading-relaxed transition-colors ${
                        inf.hasDiscount
                          ? 'border-orange-200 bg-orange-50/50 dark:border-orange-900/50 dark:bg-orange-950/20'
                          : 'border-slate-200/80 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-cms inline-flex items-center rounded-md bg-[#283C63] px-2.5 py-0.5 text-xs font-bold text-white">
                          {inf.clave}
                        </span>
                        <span className="font-mono-cms text-xs font-bold text-slate-700 dark:text-slate-300">
                          Costo: {umaLabel} (Unidad de Medida de Actualización)
                        </span>
                      </div>

                      <p className="mt-2 text-slate-800 dark:text-slate-200">
                        <strong className="font-bold text-slate-900 dark:text-white">
                          {inf.clave}: {inf.description}
                        </strong>{' '}
                        El costo de la infracción es de {umaLabel} (Unidad de Medida de Actualización),{' '}
                        {inf.hasDiscount ? (
                          <span className="font-semibold text-[#C83208] dark:text-orange-300">
                            pero si pagas dentro de los siguientes 10 días HÁBILES,{' '}
                            <strong className="underline">obtendrás descuentos</strong>: 70% del 1º al 5º día y el 50% del 6º al 10º día.
                          </span>
                        ) : (
                          <span className="text-slate-600 dark:text-slate-400">
                            (no tiene descuento).
                          </span>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Horario de pago de infracciones y referencias bancarias */}
              <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                <p>
                  Puedes realizar tu pago de infracciones en las oficinas del Organismo en el siguiente{' '}
                  <strong className="font-bold text-slate-900 dark:text-white">
                    HORARIO:
                  </strong>{' '}
                  Lunes a Viernes de 9 a 2 y 4 a 7 - Sábados 9 a 2.
                </p>

                <div className="flex items-start gap-2.5 rounded-lg bg-white p-3.5 shadow-2xs dark:bg-slate-900">
                  <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#F43F0C]" />
                  <p>
                    Y también se pueden pagar en cualquier sucursal de{' '}
                    <strong className="font-extrabold text-slate-900 dark:text-white">
                      BANORTE
                    </strong>{' '}
                    con la referencia{' '}
                    <strong className="font-mono-cms font-extrabold text-[#283C63] dark:text-orange-400">
                      CEP {contact.banorteCep} Y BANBAJIO número de servicio {contact.banbajioService}.
                    </strong>
                  </p>
                </div>

                <p className="pt-1 text-xs italic text-slate-500 dark:text-slate-400">
                  *Ley de ingresos del Municipio de Zapotlán el Grande, Jalisco. Vigente.
                </p>
              </div>

              {/* Botón para abrir/cerrar calculadora interactiva */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowSimulator((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#283C63] hover:text-[#F43F0C] dark:text-slate-300"
                >
                  <Calculator className="h-4 w-4 text-[#F43F0C]" />
                  <span>
                    {showSimulator
                      ? 'Ocultar calculadora interactiva de tiempo y descuentos'
                      : 'Abrir calculadora interactiva de tiempo y descuentos (UMA)'}
                  </span>
                </button>

                {showSimulator && (
                  <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                    <div>
                      <p className="text-xs font-bold text-slate-900 uppercase dark:text-white">
                        Simulador de Descuento en Infracciones (UMA ${services.umaValueMx.toFixed(2)})
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <select
                          aria-label="Seleccionar clave de infracción"
                          value={selectedInfractionId}
                          onChange={(e) => setSelectedInfractionId(e.target.value)}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        >
                          {services.infractions.map((inf) => (
                            <option key={inf.id} value={inf.id}>
                              {inf.clave} ({inf.umaCount} UMA)
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-2">
                          <label htmlFor="days-input" className="text-xs text-slate-600 dark:text-slate-400">
                            Día hábil:
                          </label>
                          <input
                            id="days-input"
                            type="number"
                            min={1}
                            max={30}
                            value={daysElapsed}
                            onChange={(e) =>
                              setDaysElapsed(Math.max(1, parseInt(e.target.value || '1', 10)))
                            }
                            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono-cms text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                        Total estimado:{' '}
                        <strong className="font-mono-cms text-sm font-extrabold text-[#F43F0C]">
                          ${infractionCalc.finalAmountMx.toFixed(2)} MXN
                        </strong>{' '}
                        ({infractionCalc.discountTierLabel})
                      </p>
                    </div>

                    <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 uppercase dark:text-white">
                        Simulador de Monedas ($1, $2, $5 y $10)
                      </p>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {[1, 2, 5, 10].map((denom) => (
                          <div key={denom}>
                            <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                              ${denom}
                            </label>
                            <input
                              type="number"
                              min={0}
                              max={20}
                              value={coinCounts[denom] || 0}
                              onChange={(e) =>
                                setCoinCounts((prev) => ({
                                  ...prev,
                                  [denom]: Math.max(0, parseInt(e.target.value || '0', 10)),
                                }))
                              }
                              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono-cms text-xs dark:border-slate-700 dark:bg-slate-900"
                            />
                          </div>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                        Importe: <strong>${parkingCalc.totalMx.toFixed(2)}</strong> · Tiempo:{' '}
                        <strong className="text-[#283C63] dark:text-orange-400">
                          {parkingCalc.formattedTime}
                        </strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* =================================================================
              COLUMNA DERECHA: LISTA EN ACORDEÓN DE LOS 26 RUBROS (1 AL 26)
             ================================================================= */}
          <div id="explorador-rubros" className="space-y-4 lg:col-span-6">
            {/* Barra de búsqueda rápida y controles de acordeón */}
            <div className="rounded-xl border border-[#DCE4F0] bg-[#F4F7FB] p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display-cms text-sm font-extrabold tracking-wide text-[#283C63] uppercase dark:text-white">
                    Archivo Documental — Los 26 Rubros Oficiales
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Haz clic en cualquier rubro para desplegar sus documentos PDF y enlaces a la nube
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={expandAll}
                    className="font-semibold text-[#283C63] hover:underline dark:text-orange-400"
                  >
                    Abrir todos
                  </button>
                  <span aria-hidden="true" className="text-slate-300">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={collapseAll}
                    className="font-semibold text-slate-600 hover:underline dark:text-slate-400"
                  >
                    Cerrar todos
                  </button>
                </div>
              </div>

              <div className="relative mt-3">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  aria-label="Buscar en los 26 rubros"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar rubros o buscar PDF (ej. reglamento, 2026, nómina, auditorías)..."
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#283C63] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar filtro"
                    className="absolute top-2 right-2.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Lista Vertical de Acordeones del 1 al 26 (como en las capturas) */}
            <div className="space-y-3">
              {filteredRubros.map((rubro) => {
                const isOpen = isSearching || !!openRubros[rubro.id];
                const isPhotosRubro = rubro.number === 14 || rubro.number === 15;

                return (
                  <div
                    key={rubro.id}
                    id={rubro.id}
                    className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F4F7FB] transition-all dark:border-slate-800 dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => toggleRubro(rubro.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[#EAF0F8] dark:hover:bg-slate-800/80"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isPhotosRubro ? (
                          <Images className="h-4 w-4 shrink-0 text-[#2E4369] dark:text-orange-400" />
                        ) : (
                          <Bookmark className="h-4 w-4 shrink-0 fill-[#2E4369] text-[#2E4369] dark:fill-orange-400 dark:text-orange-400" />
                        )}
                        <span className="font-display-cms text-xs font-extrabold tracking-wide text-[#2E4369] uppercase sm:text-sm dark:text-slate-100">
                          {rubro.number}.- {rubro.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="font-mono-cms rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#2E4369] shadow-2xs tabular-nums dark:bg-slate-800 dark:text-slate-300">
                          {rubro.documents.length}
                        </span>
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 text-[#2E4369] dark:text-slate-300" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-[#2E4369] dark:text-slate-300" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E2E8F0] bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-950">
                        {rubro.description && (
                          <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">
                            {rubro.description}
                          </p>
                        )}

                        <div className="space-y-2">
                          {rubro.documents.map((doc) => {
                            const resolvedUrl = resolveDocumentUrl(
                              doc.url,
                              theme.baseAssetDomain
                            );
                            return (
                              <div
                                key={doc.id}
                                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 transition-colors hover:border-[#2E4369] hover:bg-white dark:border-slate-800 dark:bg-slate-900"
                              >
                                <a
                                  href={resolvedUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-w-0 flex-1 items-center gap-2.5 text-xs font-semibold text-slate-900 hover:text-[#F43F0C] hover:underline dark:text-slate-100"
                                >
                                  <FileText className="h-4 w-4 shrink-0 text-[#2E4369] dark:text-orange-400" />
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate font-bold">{doc.title}</p>
                                    {(doc.format !== 'NUBE' || doc.year) && (
                                      <p className="text-[11px] font-normal text-slate-500">
                                        {doc.format !== 'NUBE' && (
                                          <span>Formato {doc.format}</span>
                                        )}
                                        {doc.year && (
                                          <>
                                            {doc.format !== 'NUBE' && (
                                              <span aria-hidden="true"> · </span>
                                            )}
                                            <span className="tabular-nums">Año {doc.year}</span>
                                          </>
                                        )}
                                      </p>
                                    )}
                                  </div>
                                </a>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onInspectDoc(doc, `${rubro.number}.- ${rubro.title}`)
                                    }
                                    className="rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                  >
                                    Ficha
                                  </button>
                                  <a
                                    href={resolvedUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded bg-[#2E4369] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1e2e4a]"
                                  >
                                    <span>Abrir</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Secciones Personalizadas adicionales para /servicios */}
        <CustomSectionsRenderer
          sections={state.customSections}
          currentPage="servicios"
          baseAssetDomain={theme.baseAssetDomain}
          onEditSection={() => onOpenAdmin('secciones')}
        />
      </div>
    </div>
  );
};
