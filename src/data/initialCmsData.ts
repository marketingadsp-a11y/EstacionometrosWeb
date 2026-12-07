import { CmsState } from '../types/cms';

export const INITIAL_CMS_STATE: CmsState = {
  version: '2026.11.0',
  institution: {
    shortName: 'OPD Estacionómetros Zapotlán',
    fullName: 'Organismo Público Descentralizado Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco',
    municipality: 'Zapotlán el Grande (Ciudad Guzmán)',
    state: 'Jalisco',
    createdDate: '05 de Julio de 2002',
    reformDate: '09 de Noviembre de 2007',
    mission:
      'La Administración de Estacionómetros está comprometida con la ciudadanía con el otorgamiento de un servicio de calidad, privilegiando el diálogo, el respeto y la excelencia permanente para lograr la eficiencia en el desarrollo del Municipio.',
    vision:
      'En nuestro Municipio se hace necesaria la modernización de la infraestructura vial, acorde al crecimiento del parque vehicular y peatonal, para así propiciar el desarrollo sustentable de las actividades económicas, productivas y sociales de la población, facilitando y dando auge a la actividad comercial en el primer cuadro de la ciudad.',
    socialDistributionLaw:
      'El destino del ingreso neto recaudado es el 70% para Instituciones de Asistencia Social que integran el OPD y el 30% restante se entrega al H. Ayuntamiento local para destinarlo a la Asistencia Social, con fundamento en el artículo 2 del Ordenamiento Jurídico para la Creación del Organismo.',
    socialPercentageInstitutions: 70,
    socialPercentageMunicipality: 30,
    videoUrl: 'https://www.youtube.com/watch?v=qd1BodheBYk',
    pntUrl: 'https://www.plataformadetransparencia.org.mx/',
    pntDirectObligationsUrl:
      'https://consultapublicamx.plataformadetransparencia.org.mx/vut-web/?idSujetoObigadoParametro=13021&idEntidadParametro=14',
    sujetoObligadoId: '13021',
    entidadId: '14',
    financialStatementsCloudUrl: 'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n',
    gobiernosMxUrl: 'https://www.facebook.com/GotkZar/',
  },
  contact: {
    address: 'Calle Gral. Ramón Corona Madrigal 32, Cd Guzmán Centro',
    portalName: 'Portal Sandoval, Col. Centro',
    postalCode: '49000',
    city: 'Ciudad Guzmán, Municipio de Zapotlán el Grande, Jalisco',
    phone: '(341) 412 6145',
    email: 'estacionometroszapotlan@hotmail.com',
    officeHours: 'Lunes a Viernes de 8:30 a 15:00 hrs.',
    infractionPaymentHours: 'Lunes a Viernes de 9:00 a 14:00 y 16:00 a 19:00 hrs. · Sábados de 9:00 a 14:00 hrs.',
    transparencyUnitHead: 'Lic. Santos Alejandro Jiménez Cuevas',
    transparencyUnitHours: 'Lunes a Viernes de 8:30 a 15:00 hrs.',
    banorteCep: '27948',
    banbajioService: '2582',
  },
  services: {
    totalMeters: 550,
    zoneDescription:
      'Existen instalados 550 aparatos de parquímetros distribuidos en diferentes calles de la zona del Centro Histórico de Zapotlán. Los estacionómetros forman parte de tu entorno y están para servirte; colabora evitando ser infraccionado siguiendo estas sencillas reglas.',
    weekdayHours: 'Lunes a Viernes de 9:00 a 20:00 horas',
    saturdayHours: 'Sábados de 9:00 a 14:00 horas',
    holidayNote: 'Excepto días festivos oficiales conforme a la Ley Federal del Trabajo.',
    hourlyRateMx: 10.0,
    tariffYear: 2026,
    umaValueMx: 113.14,
    acceptedCoinsNote:
      'Utiliza solamente monedas de $1.00, $2.00, $5.00 y $10.00; las demás no darán tiempo. Colócalas en la ranura correspondiente.',
    coinRates: [
      { coinMx: 1, minutes: 6, label: '$1.00 te dará 6 minutos' },
      { coinMx: 2, minutes: 12, label: '$2.00 te dará 12 minutos' },
      { coinMx: 5, minutes: 30, label: '$5.00 te dará 30 minutos (media hora)' },
      { coinMx: 10, minutes: 60, label: '$10.00 te dará 1 hora (60 minutos)' },
    ],
    permitPlans: [
      { id: 'p-mt-m', name: 'Medio Tiempo Mensual', modality: 'Medio Tiempo', period: 'Mensual', priceMx: 380 },
      { id: 'p-mt-t', name: 'Medio Tiempo Trimestral', modality: 'Medio Tiempo', period: 'Trimestral', priceMx: 1025 },
      { id: 'p-mt-s', name: 'Medio Tiempo Semestral', modality: 'Medio Tiempo', period: 'Semestral', priceMx: 1909 },
      { id: 'p-tc-m', name: 'Tiempo Completo Mensual', modality: 'Tiempo Completo', period: 'Mensual', priceMx: 751 },
      { id: 'p-tc-t', name: 'Tiempo Completo Trimestral', modality: 'Tiempo Completo', period: 'Trimestral', priceMx: 2004 },
      { id: 'p-tc-s', name: 'Tiempo Completo Semestral', modality: 'Tiempo Completo', period: 'Semestral', priceMx: 3898 },
    ],
    infractions: [
      {
        id: 'inf-1',
        clave: 'Clave I',
        description: 'Por omitir el pago de la tarifa en estacionamiento exclusivo para Estacionómetros.',
        umaCount: 2,
        hasDiscount: true,
        discountNote:
          'Si pagas dentro de los siguientes 10 días HÁBILES, obtendrás descuentos: 70% del 1º al 5º día y el 50% del 6º al 10º día.',
      },
      {
        id: 'inf-2',
        clave: 'Clave II',
        description: 'Por estacionarse vehículos invadiendo dos lugares cubiertos por Estacionómetros.',
        umaCount: 3,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
      {
        id: 'inf-3',
        clave: 'Clave III',
        description: 'Por estacionar vehículos invadiendo parte de un lugar cubierto por Estacionómetros.',
        umaCount: 3,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
      {
        id: 'inf-4',
        clave: 'Clave IV',
        description:
          'Por estacionarse sin derecho motocicletas en espacio autorizado como exclusivo para automóviles o en lugar prohibido por la autoridad.',
        umaCount: 3,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
      {
        id: 'inf-5',
        clave: 'Clave V',
        description:
          'Por introducir objetos diferentes a la moneda al aparato de Estacionómetros, sin perjuicio del ejercicio de la acción penal correspondiente cuando se sorprenda en flagrancia al infractor.',
        umaCount: 15,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
      {
        id: 'inf-6',
        clave: 'Clave VI',
        description:
          'Estacionarse en espacio exclusivo para personas con discapacidad, sin tener derecho, permiso, licencia o la acreditación respectiva.',
        umaCount: 32,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
      {
        id: 'inf-7',
        clave: 'Clave VII',
        description: 'Por proferir insultos y/o agredir física o verbalmente al personal de vigilancia.',
        umaCount: 10,
        hasDiscount: false,
        discountNote: 'No tiene descuento.',
      },
    ],
    rubros: [
      {
        id: 'rubro-1',
        number: 1,
        title: 'Introducción',
        description: 'Presentación institucional y antecedentes del Organismo Público Descentralizado.',
        documents: [
          {
            id: 'r1-1',
            title: 'INTRODUCCIÓN OPD ESTACIONÓMETROS',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/1.-INTRODUCCION/INTRODUCCION%20DE%20ESTACIONOMETROS.pdf',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-2',
        number: 2,
        title: 'Ordenamiento de Estacionómetros',
        description: 'Decretos de creación y reformas al ordenamiento jurídico municipal del OPD.',
        documents: [
          {
            id: 'r2-1',
            title: 'ORDENAMIENTO DE LA CREACIÓN DEL OPD (2002)',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/2.-ORDENAMIENTO%20DE%20ESTACIONOMETROS/ORDENAMIENTO%20DE%20LA%20CREACION%20DEL%20ORGANISMO%20PUBLICO%20DESCENTRALIZO.pdf',
            year: '2002',
            format: 'PDF',
          },
          {
            id: 'r2-2',
            title: 'REFORMA AL ORDENAMIENTO JURÍDICO DE ESTACIONÓMETROS (2007)',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/2.-ORDENAMIENTO%20DE%20ESTACIONOMETROS/REFORMA%20AL%20ORDENAMIENTO%20JURIDICO%20DE%20ESTACIONOMETROS.pdf',
            year: '2007',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-3',
        number: 3,
        title: 'Reglamento de Estacionómetros',
        description: 'Normatividad operativa vigente para el uso de espacios de estacionamiento medido.',
        documents: [
          {
            id: 'r3-1',
            title: 'REGLAMENTO DE ESTACIONÓMETROS',
            url: '/media/attachments/2024/06/20/reglamento-estacionmetros.pdf',
            year: '2024',
            format: 'PDF',
          },
          {
            id: 'r3-2',
            title: 'REGLAMENTO VIGENTE (REFORMAS AL REGLAMENTO)',
            url: '/media/attachments/2024/06/20/reformas-al-reglamento-de-estacionmetros.pdf',
            year: '2024',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-4',
        number: 4,
        title: 'Servicio de Estacionómetros',
        description: 'Catálogo de servicios, cobertura, horarios y tarifas vigentes del ejercicio 2026.',
        documents: [
          {
            id: 'r4-1',
            title: 'SERVICIOS DEL OPD (EJERCICIO 2026)',
            url: '/media/attachments/2026/02/09/servicios-de-estacionometros-2026.pdf',
            year: '2026',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-5',
        number: 5,
        title: 'Ingresos y Participaciones',
        description: 'Histórico anual de ingresos globales, egresos por capítulo y participaciones (2014–2025).',
        documents: [
          {
            id: 'r5-2014-1',
            title: 'INGRESOS GLOBALES DEL OPD AÑO 2014',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202014/INGRESOS%20GOBLALES%20DEL%20OPD%20A%C3%91O%202014.pdf',
            year: '2014',
            format: 'PDF',
          },
          {
            id: 'r5-2014-2',
            title: 'PARTICIPACIÓN H. AYUNTAMIENTO AÑO 2014',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202014/PARTICIPACION%20H.%20AYUNTAMIENTO%20A%C3%91O%202014.pdf',
            year: '2014',
            format: 'PDF',
          },
          {
            id: 'r5-2014-3',
            title: 'PARTICIPACIÓN INSTITUCIONES DE ASISTENCIA SOCIAL AÑO 2014',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202014/PARTICIPACION%20INSTITUCIONES%20DE%20ASISTENCIA%20SOCIAL%20A%C3%91O%202014.pdf',
            year: '2014',
            format: 'PDF',
          },
          {
            id: 'r5-2015-1',
            title: 'INGRESOS GLOBALES DEL OPD AÑO 2015',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202015/INGRESOS%20GOBLALES%20DEL%20OPD%20A%C3%91O%202015.pdf',
            year: '2015',
            format: 'PDF',
          },
          {
            id: 'r5-2015-2',
            title: 'PARTICIPACIÓN H. AYUNTAMIENTO AÑO 2015',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202015/PARTICIPACION%20H.%20AYUNTAMIENTO%20A%C3%91O%202015.pdf',
            year: '2015',
            format: 'PDF',
          },
          {
            id: 'r5-2015-3',
            title: 'PARTICIPACIÓN INSTITUCIONES DE ASISTENCIA SOCIAL AÑO 2015',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202015/PARTICIPACION%20INSTITUCIONES%20DE%20ASISTENCIA%20SOCIAL%20A%C3%91O%202015.pdf',
            year: '2015',
            format: 'PDF',
          },
          {
            id: 'r5-2016',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2016',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202016/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202016.pdf',
            year: '2016',
            format: 'PDF',
          },
          {
            id: 'r5-2017',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2017',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202017/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202017.pdf',
            year: '2017',
            format: 'PDF',
          },
          {
            id: 'r5-2018',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2018',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202018/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202018.pdf',
            year: '2018',
            format: 'PDF',
          },
          {
            id: 'r5-2019',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2019',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202019/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202019.pdf',
            year: '2019',
            format: 'PDF',
          },
          {
            id: 'r5-2020',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2020',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202020/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202020.pdf',
            year: '2020',
            format: 'PDF',
          },
          {
            id: 'r5-2021',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2021',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/5.-INGRESOS%20Y%20PARTICIPACIONES/A%C3%91O%202021/INGRESOS%20Y%20EGRESOS%20POR%20CAPITULO%202021.pdf',
            year: '2021',
            format: 'PDF',
          },
          {
            id: 'r5-2022',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2022',
            url: '/media/attachments/2023/04/14/ingresos-y-egresos-por-capitulo-2022.pdf',
            year: '2022',
            format: 'PDF',
          },
          {
            id: 'r5-2023',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2023',
            url: '/media/attachments/2024/07/04/ingresos-y-egresos-por-capitulo-2023.pdf',
            year: '2023',
            format: 'PDF',
          },
          {
            id: 'r5-2024',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2024',
            url: '/media/attachments/2026/02/09/ingresos-y-egresos-por-capitulo-2024.pdf',
            year: '2024',
            format: 'PDF',
          },
          {
            id: 'r5-2025',
            title: 'INGRESOS Y EGRESOS POR CAPÍTULO 2025',
            url: '/media/attachments/2026/07/01/ingresos-y-egresos-por-capitulo-2025.pdf',
            year: '2025',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-6',
        number: 6,
        title: 'Pago Nómina',
        description: 'Repositorio de nóminas quincenales y remuneraciones del personal del OPD.',
        documents: [
          {
            id: 'r6-1',
            title: 'NÓMINA VIGENTE (REPOSITORIO OFICIAL)',
            url: 'https://gobiernos.info/index.php/s/fk52kfIoBmD62rh',
            format: 'NUBE',
          },
        ],
      },
      {
        id: 'rubro-7',
        number: 7,
        title: 'Organigrama',
        description: 'Estructura orgánica autorizada del Organismo (2021–2026).',
        documents: [
          {
            id: 'r7-2021',
            title: 'ORGANIGRAMA DEL OPD 2021',
            url: '/media/attachments/2024/06/17/organigrama-del-opd-2021.pdf',
            year: '2021',
            format: 'PDF',
          },
          {
            id: 'r7-2022',
            title: 'ORGANIGRAMA DEL OPD 2022',
            url: '/media/attachments/2024/06/17/organigrama-del-opd-2022.pdf',
            year: '2022',
            format: 'PDF',
          },
          {
            id: 'r7-2023',
            title: 'ORGANIGRAMA DEL OPD 2023',
            url: '/media/attachments/2024/06/17/organigrama-del-opd-2023.pdf',
            year: '2023',
            format: 'PDF',
          },
          {
            id: 'r7-2024',
            title: 'ORGANIGRAMA DEL OPD 2024',
            url: '/media/attachments/2024/06/17/organigrama-del-opd-2024.pdf',
            year: '2024',
            format: 'PDF',
          },
          {
            id: 'r7-2025',
            title: 'ORGANIGRAMA DEL OPD 2025',
            url: '/media/attachments/2026/02/09/organigrama-del-opd-2026.pdf',
            year: '2025',
            format: 'PDF',
          },
          {
            id: 'r7-2026',
            title: 'ORGANIGRAMA DEL OPD 2026',
            url: '/media/attachments/2026/02/09/organigrama-del-opd-2026-2.pdf',
            year: '2026',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-8',
        number: 8,
        title: 'Presupuestos de OPD',
        description: 'Presupuestos anuales autorizados de ingresos y egresos del OPD (2013–2026).',
        documents: [
          { id: 'r8-2013', title: 'PRESUPUESTO 2013', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202013.pdf', year: '2013', format: 'PDF' },
          { id: 'r8-2014', title: 'PRESUPUESTO 2014', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202014.pdf', year: '2014', format: 'PDF' },
          { id: 'r8-2015', title: 'PRESUPUESTO 2015', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202015.pdf', year: '2015', format: 'PDF' },
          { id: 'r8-2016', title: 'PRESUPUESTO 2016', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202016.pdf', year: '2016', format: 'PDF' },
          { id: 'r8-2017', title: 'PRESUPUESTO 2017', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202017.pdf', year: '2017', format: 'PDF' },
          { id: 'r8-2018', title: 'PRESUPUESTO 2018', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202018.pdf', year: '2018', format: 'PDF' },
          { id: 'r8-2019', title: 'PRESUPUESTO 2019', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202019.pdf', year: '2019', format: 'PDF' },
          { id: 'r8-2020', title: 'PRESUPUESTO 2020', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202020.pdf', year: '2020', format: 'PDF' },
          { id: 'r8-2021', title: 'PRESUPUESTO 2021', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202021.pdf', year: '2021', format: 'PDF' },
          { id: 'r8-2022', title: 'PRESUPUESTO 2022', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/8.-%20PRESUPUESTOS%20DEO%20OPD%20ESTACIONOMETROS/PRESUPUESTO%202022.pdf', year: '2022', format: 'PDF' },
          { id: 'r8-2023', title: 'PRESUPUESTO 2023', url: '/media/attachments/2026/02/09/presupuesto-2023.pdf', year: '2023', format: 'PDF' },
          { id: 'r8-2024', title: 'PRESUPUESTO 2024', url: '/media/attachments/2026/02/09/presupuesto-2024.pdf', year: '2024', format: 'PDF' },
          { id: 'r8-2025', title: 'PRESUPUESTO 2025', url: '/media/attachments/2026/02/09/presupuesto-2025.pdf', year: '2025', format: 'PDF' },
          { id: 'r8-2026', title: 'PRESUPUESTO 2026', url: '/media/attachments/2026/02/09/presupuesto-2026.pdf', year: '2026', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-9',
        number: 9,
        title: 'Padrón Proveedores',
        description: 'Registro oficial de proveedores del Organismo (2021–2024).',
        documents: [
          { id: 'r9-2021', title: 'PADRÓN DE PROVEEDORES 2021', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/9.-%20PADRON%20PROVEEDORES/PADRON%20DE%20PROVEEDORES.pdf', year: '2021', format: 'PDF' },
          { id: 'r9-2022', title: 'PADRÓN DE PROVEEDORES 2022', url: '/media/attachments/2023/04/14/padron-de-proveedores.pdf', year: '2022', format: 'PDF' },
          { id: 'r9-2023', title: 'PADRÓN DE PROVEEDORES 2023', url: '/media/attachments/2024/07/04/padron-de-proveedores-2023.pdf', year: '2023', format: 'PDF' },
          { id: 'r9-2024', title: 'PADRÓN DE PROVEEDORES 2024', url: '/media/attachments/2026/02/09/padron-de-proveedores-2024.pdf', year: '2024', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-10',
        number: 10,
        title: 'Instituciones que Reciben Recursos Económicos',
        description: 'Padrón de Asociaciones Civiles e Instituciones de Asistencia Social beneficiarias.',
        documents: [
          {
            id: 'r10-1',
            title: 'ASOCIACIONES CIVILES BENEFICIARIAS',
            url: 'https://estacionometroszapotlan.org.mx/images/transparencia/10.-%20INSTITUCIONES%20QUE%20RECIBEN%20RECURSOS%20ECONOMICOS/ASOCIACIONES%20CIVILES.pdf',
            format: 'PDF',
          },
        ],
      },
      {
        id: 'rubro-11',
        number: 11,
        title: 'Participación a Instituciones',
        description: 'Desglose anual del 70% de recursos entregados a Instituciones de Asistencia Social (2012–2025).',
        documents: [
          { id: 'r11-2012', title: 'PARTICIPACIÓN A INSTITUCIONES 2012', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202012.pdf', year: '2012', format: 'PDF' },
          { id: 'r11-2013', title: 'PARTICIPACIÓN A INSTITUCIONES 2013', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202013.pdf', year: '2013', format: 'PDF' },
          { id: 'r11-2014', title: 'PARTICIPACIÓN A INSTITUCIONES 2014', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202014.pdf', year: '2014', format: 'PDF' },
          { id: 'r11-2015', title: 'PARTICIPACIÓN A INSTITUCIONES 2015', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202015.pdf', year: '2015', format: 'PDF' },
          { id: 'r11-2016', title: 'PARTICIPACIÓN A INSTITUCIONES 2016', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202016.pdf', year: '2016', format: 'PDF' },
          { id: 'r11-2017', title: 'PARTICIPACIÓN A INSTITUCIONES 2017', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202017.pdf', year: '2017', format: 'PDF' },
          { id: 'r11-2018', title: 'PARTICIPACIÓN A INSTITUCIONES 2018', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202018.pdf', year: '2018', format: 'PDF' },
          { id: 'r11-2019', title: 'PARTICIPACIÓN A INSTITUCIONES 2019', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202019.pdf', year: '2019', format: 'PDF' },
          { id: 'r11-2020', title: 'PARTICIPACIÓN A INSTITUCIONES 2020', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202020.pdf', year: '2020', format: 'PDF' },
          { id: 'r11-2021', title: 'PARTICIPACIÓN A INSTITUCIONES 2021', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/11.-%20PARTICIPACION%20A%20INSTITUCIONES/PARTICIPACION%20A%20INSTITUCIONES%202021.pdf', year: '2021', format: 'PDF' },
          { id: 'r11-2022', title: 'PARTICIPACIÓN A INSTITUCIONES 2022', url: '/media/attachments/2023/04/14/participacion-a-instituciones-2022.pdf', year: '2022', format: 'PDF' },
          { id: 'r11-2023', title: 'PARTICIPACIÓN A INSTITUCIONES 2023', url: '/media/attachments/2024/07/04/participacion-a-instituciones-2023.pdf', year: '2023', format: 'PDF' },
          { id: 'r11-2024', title: 'PARTICIPACIÓN A INSTITUCIONES 2024', url: '/media/attachments/2026/02/09/participacion-a-instituciones-2024.pdf', year: '2024', format: 'PDF' },
          { id: 'r11-2025', title: 'PARTICIPACIÓN A INSTITUCIONES 2025', url: '/media/attachments/2026/07/01/participacion-a-instituciones-2025.pdf', year: '2025', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-12',
        number: 12,
        title: 'Participación al H. Ayuntamiento',
        description: 'Desglose anual del 30% de recursos entregados al H. Ayuntamiento para Asistencia Social (2012–2025).',
        documents: [
          { id: 'r12-2012', title: 'PARTICIPACIÓN AL MUNICIPIO 2012', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202012.pdf', year: '2012', format: 'PDF' },
          { id: 'r12-2013', title: 'PARTICIPACIÓN AL MUNICIPIO 2013', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202013.pdf', year: '2013', format: 'PDF' },
          { id: 'r12-2014', title: 'PARTICIPACIÓN AL MUNICIPIO 2014', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202014.pdf', year: '2014', format: 'PDF' },
          { id: 'r12-2015', title: 'PARTICIPACIÓN AL MUNICIPIO 2015', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202015.pdf', year: '2015', format: 'PDF' },
          { id: 'r12-2016', title: 'PARTICIPACIÓN AL MUNICIPIO 2016', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202016.pdf', year: '2016', format: 'PDF' },
          { id: 'r12-2017', title: 'PARTICIPACIÓN AL MUNICIPIO 2017', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202017.pdf', year: '2017', format: 'PDF' },
          { id: 'r12-2018', title: 'PARTICIPACIÓN AL MUNICIPIO 2018', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202018.pdf', year: '2018', format: 'PDF' },
          { id: 'r12-2019', title: 'PARTICIPACIÓN AL MUNICIPIO 2019', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202019.pdf', year: '2019', format: 'PDF' },
          { id: 'r12-2020', title: 'PARTICIPACIÓN AL MUNICIPIO 2020', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202020.pdf', year: '2020', format: 'PDF' },
          { id: 'r12-2021', title: 'PARTICIPACIÓN AL MUNICIPIO 2021', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/12.-%20PARTICIPACION%20AL%20H.%20AYUNTAMIENTO/PARTICIPACION%20AL%20MUNICIPIO%202021.pdf', year: '2021', format: 'PDF' },
          { id: 'r12-2022', title: 'PARTICIPACIÓN AL MUNICIPIO 2022', url: '/media/attachments/2023/04/14/participacion-al-municipio-2022.pdf', year: '2022', format: 'PDF' },
          { id: 'r12-2023', title: 'PARTICIPACIÓN AL MUNICIPIO 2023', url: '/media/attachments/2024/07/04/participacion-al-municipio-2023.pdf', year: '2023', format: 'PDF' },
          { id: 'r12-2024', title: 'PARTICIPACIÓN AL MUNICIPIO 2024', url: '/media/attachments/2026/02/09/participacion-al-municipio-2024.pdf', year: '2024', format: 'PDF' },
          { id: 'r12-2025', title: 'PARTICIPACIÓN AL MUNICIPIO 2025', url: '/media/attachments/2026/07/01/participacion-al-municipio-2025.pdf', year: '2025', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-13',
        number: 13,
        title: 'Auditorías',
        description: 'Informes y dictámenes de auditorías practicadas al Organismo.',
        documents: [
          { id: 'r13-1', title: 'AUDITORÍAS', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/13.-%20AUDITORIAS/AUDITORIAS.pdf', format: 'PDF' },
          { id: 'r13-2', title: 'AUDITORÍA OIC_AUD-02-2022', url: '/media/attachments/2024/07/04/auditoria-oic_aud-02-2022.pdf', year: '2022', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-14',
        number: 14,
        title: 'Galería',
        description: 'Compendio documental gráfico de actividades y apoyos.',
        documents: [
          { id: 'r14-1', title: 'ARCHIVO GALERÍA', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/14.-%20GALERIA/GALERIA.pdf', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-15',
        number: 15,
        title: 'Fotos',
        description: 'Evidencia fotográfica de apoyos entregados a la ciudadanía e instituciones.',
        documents: [
          { id: 'r15-1', title: 'FOTOGRAFÍAS DE APOYOS ENTREGADOS', url: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos', format: 'ENLACE' },
        ],
      },
      {
        id: 'rubro-16',
        number: 16,
        title: 'Informes Anuales de Desempeño',
        description: 'Informes anuales de actividades y desempeño institucional (2012–2024).',
        documents: [
          { id: 'r16-2012', title: 'INFORME ANUAL DE DESEMPEÑO 2012', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202012.pdf', year: '2012', format: 'PDF' },
          { id: 'r16-2013', title: 'INFORME ANUAL DE DESEMPEÑO 2013', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202013.pdf', year: '2013', format: 'PDF' },
          { id: 'r16-2014', title: 'INFORME ANUAL DE DESEMPEÑO 2014', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202014.pdf', year: '2014', format: 'PDF' },
          { id: 'r16-2015', title: 'INFORME ANUAL DE DESEMPEÑO 2015', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202015.pdf', year: '2015', format: 'PDF' },
          { id: 'r16-2016', title: 'INFORME ANUAL DE DESEMPEÑO 2016', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202016.pdf', year: '2016', format: 'PDF' },
          { id: 'r16-2017', title: 'INFORME ANUAL DE DESEMPEÑO 2017', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202017.pdf', year: '2017', format: 'PDF' },
          { id: 'r16-2018', title: 'INFORME ANUAL DE DESEMPEÑO 2018', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202018.pdf', year: '2018', format: 'PDF' },
          { id: 'r16-2019', title: 'INFORME ANUAL DE DESEMPEÑO 2019', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202019.pdf', year: '2019', format: 'PDF' },
          { id: 'r16-2020', title: 'INFORME ANUAL DE DESEMPEÑO 2020', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202020.pdf', year: '2020', format: 'PDF' },
          { id: 'r16-2021', title: 'INFORME ANUAL DE DESEMPEÑO 2021', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/16.-%20INFORMES%20ANUALES%20DE%20DESEMPE%C3%91O/INFORME%20ANUAL%20DE%20DESEMPE%C3%91O%202021.pdf', year: '2021', format: 'PDF' },
          { id: 'r16-2022', title: 'INFORME ANUAL DE DESEMPEÑO 2022', url: '/media/attachments/2023/04/14/informe-anual-de-desempeo-2022.pdf', year: '2022', format: 'PDF' },
          { id: 'r16-2023', title: 'INFORME ANUAL DE DESEMPEÑO 2023', url: '/media/attachments/2024/07/04/informe-anual-de-desempeo-2023.pdf', year: '2023', format: 'PDF' },
          { id: 'r16-2024', title: 'INFORME ANUAL DE DESEMPEÑO 2024', url: '/media/attachments/2026/02/09/informe-anual-de-desempeo-2024.pdf', year: '2024', format: 'PDF' },
        ],
      },
      {
        id: 'rubro-17',
        number: 17,
        title: 'Sesiones del OPD',
        description: 'Actas, minutas y convocatorias de las sesiones de la Junta de Gobierno del OPD.',
        documents: [
          { id: 'r17-1', title: 'SESIONES DEL OPD (REPOSITORIO OFICIAL)', url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-18',
        number: 18,
        title: 'Estados Financieros Dictaminados',
        description: 'Estados financieros dictaminados por ejercicio fiscal.',
        documents: [
          { id: 'r18-2013', title: 'EJERCICIO 2013', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/18.-ESTADOS%20FINANCIEROS%20DICTAMINADOS/ESTADOS%20FINANCIEROS%20DICTAMINADOS%20EJERCICIO%202013.pdf', year: '2013', format: 'PDF' },
          { id: 'r18-2014', title: 'EJERCICIO 2014', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/18.-ESTADOS%20FINANCIEROS%20DICTAMINADOS/ESTADOS%20FINANCIEROS%20DICTAMINADOS%20EJERCICIO%202014.pdf', year: '2014', format: 'PDF' },
          { id: 'r18-2015', title: 'EJERCICIO 2015', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/18.-ESTADOS%20FINANCIEROS%20DICTAMINADOS/ESTADOS%20FINANCIEROS%20DICTAMINADOS%20EJERCICIO%202015.pdf', year: '2015', format: 'PDF' },
          { id: 'r18-2016', title: 'EJERCICIO 2016', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/18.-ESTADOS%20FINANCIEROS%20DICTAMINADOS/ESTADOS%20FINANCIEROS%20DICTAMINADOS%20EJERCICIO%202016.pdf', year: '2016', format: 'PDF' },
          { id: 'r18-2017', title: 'EJERCICIO 2017', url: 'https://estacionometroszapotlan.org.mx/images/transparencia/18.-ESTADOS%20FINANCIEROS%20DICTAMINADOS/ESTADOS%20FINANCIEROS%20DICTAMINADOS%20EJERCICIO%202017.pdf', year: '2017', format: 'PDF' },
          { id: 'r18-cloud', title: 'ESTADOS FINANCIEROS DICTAMINADOS (REPOSITORIO RECIENTE)', url: 'https://gobiernos.info/index.php/s/e2ziOlhFbPjG5UN', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-19',
        number: 19,
        title: 'Cuentas Públicas del Organismo',
        description: 'Expedientes completos de Cuenta Pública anual e informes contables.',
        documents: [
          { id: 'r19-1', title: 'CUENTA PÚBLICA', url: 'https://gobiernos.info/index.php/s/gcYe4iTmncIZkkw', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-20',
        number: 20,
        title: 'Informes de Avance de Gestión Financiera',
        description: 'Informes trimestrales y de avance de gestión financiera.',
        documents: [
          { id: 'r20-1', title: 'INFORMES DE AVANCE DE GESTIÓN FINANCIERA', url: 'https://gobiernos.info/index.php/s/WolWuKntUK6RNEr', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-21',
        number: 21,
        title: 'Inventario de Bienes Muebles',
        description: 'Catálogo e inventario actualizado de bienes muebles y patrimonio del OPD.',
        documents: [
          { id: 'r21-1', title: 'INVENTARIO DE BIENES MUEBLES', url: 'https://gobiernos.info/index.php/s/tw5t5mkGh5ZPWsV', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-22',
        number: 22,
        title: 'Pólizas de Cheques',
        description: 'Pólizas de cheques expedidos, transferencias y estados de cuenta bancarios.',
        documents: [
          { id: 'r22-1', title: 'PÓLIZAS DE CHEQUES', url: 'https://gobiernos.info/index.php/s/fpa5MwtafEbf0JV', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-23',
        number: 23,
        title: 'Montos Pagados por Concepto de Ayudas',
        description: 'Registro de erogaciones destinadas a ayudas y apoyos de asistencia social.',
        documents: [
          { id: 'r23-1', title: 'MONTOS PAGADOS POR CONCEPTO DE AYUDAS', url: 'https://gobiernos.info/index.php/s/cvru4ssMTsEXVuw', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-24',
        number: 24,
        title: 'Estados Financieros',
        description: 'Estados financieros mensuales y anuales armonizados conforme a la LGCG.',
        documents: [
          { id: 'r24-1', title: 'ESTADOS FINANCIEROS', url: 'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-25',
        number: 25,
        title: 'Estadísticas',
        description: 'Estadísticas operativas y de solicitudes de acceso a la información pública.',
        documents: [
          { id: 'r25-1', title: 'ESTADÍSTICAS', url: 'https://gobiernos.info/index.php/s/B30CVwuQFUbbYmc', format: 'NUBE' },
        ],
      },
      {
        id: 'rubro-26',
        number: 26,
        title: 'Manual de Contabilidad OPD Estacionómetros',
        description: 'Manual de Contabilidad Gubernamental del OPD Administración de Estacionómetros.',
        documents: [
          {
            id: 'r26-1',
            title: 'MANUAL DE CONTABILIDAD OPD ESTACIONÓMETROS',
            url: '/media/attachments/2025/11/21/manual-de-contabilidad-gubernamental-del-opd-administracion-de-estacionometros.pdf',
            year: '2025',
            format: 'PDF',
          },
        ],
      },
    ],
  },
  transparency: {
    articleTitle: 'Artículo 8 — Información Fundamental General',
    articleSubtitle:
      'Cumplimiento de la Ley de Transparencia y Acceso a la Información Pública del Estado de Jalisco y sus Municipios (LTAIPEJM) ante el ITEI.',
    fracciones: [
      {
        id: 'frac-1',
        roman: 'I',
        title: 'La necesaria para el ejercicio del derecho a la información pública, que comprende:',
        summary: 'Leyes generales y estatales, reglamentos internos, lineamientos del ITEI y del Sistema Nacional de Transparencia, Comité y Unidad de Transparencia.',
        incisos: [
          {
            id: 'f1-a',
            letter: 'a)',
            title: 'Ley General, la presente ley y su reglamento.',
            documents: [
              {
                id: 'f1-a-1',
                title: 'Ley General de Transparencia y Acceso a la Información Pública',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20General%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-a-2',
                title: 'Ley de Transparencia y Acceso a la Información Pública del Estado de Jalisco y sus Municipios',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica%20del%20Estado%20de%20Jaliscoy%20sus%20Municipios.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-a-3',
                title: 'Reglamento de la Ley de Transparencia y Acceso a la Información Pública del Estado de Jalisco y sus Municipios',
                url: '/images/transparencia/24.-TRANSPARENCIA/Reglamento%20a%20la%20ley%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica%20del%20Estado%20de%20Jalisco%20y%20sus%20Municipios.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-b',
            letter: 'b)',
            title: 'El reglamento interno para el manejo de la información pública del sujeto obligado:',
            documents: [
              {
                id: 'f1-b-1',
                title: 'Ordenamiento para la Creación del Organismo Público “Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco”',
                url: '/images/transparencia/24.-TRANSPARENCIA/ORDENAMIENTO%20DE%20LA%20CREACION%20DEL%20ORGANISMO%20PUBLICO%20DESCENTRALIZO.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-b-2',
                title: 'Reforma al Ordenamiento Jurídico de Creación del Organismo Público Descentralizado denominado “Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco”',
                url: '/images/transparencia/24.-TRANSPARENCIA/ORDENAMIENTO%20JURIDICO%20DE%20ESTACIONOMETROS.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-b-3',
                title: 'Reglamento Estatal de Transparencia',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20General%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-c',
            letter: 'c)',
            title: 'Los lineamientos estatales de clasificación de información pública, emitidos por el instituto.',
            documents: [
              {
                id: 'f1-c-1',
                title: 'Lineamientos generales de clasificación de información',
                url: '/images/transparencia/24.-TRANSPARENCIA/LINEAMIENTOS%20GENERALES%20EN%20MATERIA%20DE%20CLASIFICACION%20DE%20LA%20INFORMACION%20PUBLICA.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-c-2',
                title: 'Reformas a los lineamientos generales de clasificación de información pública',
                url: '/images/transparencia/24.-TRANSPARENCIA/REFORMA%20A%20LOS%20LINEAMIENTOS%20GENERALES%20EN%20MATERIA%20DE%20CLASIFICACION%20DE%20INFORMAION%20PUBLICA.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-d',
            letter: 'd)',
            title: 'Los lineamientos estatales de publicación y actualización de información fundamental, emitidos por el instituto.',
            documents: [
              {
                id: 'f1-d-1',
                title: 'Lineamientos generales de publicación y actualización de información',
                url: '/images/transparencia/24.-TRANSPARENCIA/LINEAMIENTOS%20GENERALES%20DE%20PUBLICACION%20Y%20ACTUALIZACION%20DE%20LA%20INFORMACION%20FUNDAMENTAL.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-d-2',
                title: 'Reforma y adición a los lineamientos generales de publicación y actualización de información fundamental',
                url: '/images/transparencia/24.-TRANSPARENCIA/REFORMA%20Y%20ADICION%20A%20LOS%20LINEAMIENTOS%20GENERALES%20DE%20PUBLICACION%20Y%20ACTUALIZACION%20DE%20INFORMACION%20FUNDAMENTAL.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-e',
            letter: 'e)',
            title: 'Los lineamientos estatales de protección de información confidencial y reservada, emitidos por el instituto.',
            documents: [
              {
                id: 'f1-e-1',
                title: 'Lineamientos generales de protección de información confidencial y reservada',
                url: '/images/transparencia/24.-TRANSPARENCIA/LINEAMIENTOS%20GENERALES%20DE%20PROTECCION%20DE%20INFORMACION%20CONFIDENCIAL%20Y%20RESERVADA.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-f',
            letter: 'f)',
            title: 'Los lineamientos generales que emite el Sistema Nacional de Transparencia (SNT).',
            documents: [
              {
                id: 'f1-f-1',
                title: 'Criterios para que los Sujetos Obligados Garanticen Condiciones de Accesibilidad que Permitan el Ejercicio de los Derechos Humanos de Acceso a la Información y Protección de Datos Personales a Grupos Vulnerables',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/criter~1.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/criter~1.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-2',
                title: 'Lineamientos generales en materia de clasificación y desclasificación de la información, así como para la elaboración de versiones públicas',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-generales-en-materia-de-clasificaci%C3%B3n-y-desclasificaci%C3%B3n-de-la-informaci%C3%B3n,-as%C3%AD-como-para-la-elaboraci%C3%B3n-de-versiones-p%C3%BAblicas..pdf',
                format: 'PDF',
              },
              {
                id: 'f1-f-3',
                title: 'Lineamientos para determinar los catálogos y publicación de información de interés público; y para la emisión y evaluación de políticas de transparencia proactiva',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineam~2.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-f-4',
                title: 'Lineamientos para la elaboración, ejecución y evaluación del Programa Nacional de Transparencia y Acceso a la Información',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-elaboraci%C3%B3n,-ejecuci%C3%B3n-y-evaluaci%C3%B3n-del-programa-nacional-de-transparencia-y-acceso-a-la-informaci%C3%B3n.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-elaboraci%C3%B3n,-ejecuci%C3%B3n-y-evaluaci%C3%B3n-del-programa-nacional-de-transparencia-y-acceso-a-la-informaci%C3%B3n..doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-5',
                title: 'Lineamientos para la implementación y operación de la Plataforma Nacional de Transparencia',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-implementaci%C3%B3n-y-operaci%C3%B3n-de-la-plataforma-nacional-de-transparencia.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-implementaci%C3%B3n-y-operaci%C3%B3n-de-la-plataforma-nacional-de-transparencia.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-6',
                title: 'Lineamientos para la Organización y Conservación de los Archivos',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-organizaci%C3%B3n-y-conservaci%C3%B3n-de-los-archivos.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-organizaci%C3%B3n-y-conservaci%C3%B3n-de-los-archivos.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-7',
                title: 'Lineamientos que deberán observar los sujetos obligados para la atención de requerimientos, observaciones, recomendaciones y criterios que emita el SNT',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/li741c~1.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineam~4.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-8',
                title: 'Lineamientos técnicos generales Anexo I art 70',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-i-art-70.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-i-art-70.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-9',
                title: 'Lineamientos técnicos generales Anexo II art 71',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-ii-art-71.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-ii-art-71.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-10',
                title: 'Lineamientos técnicos generales Anexo III art 72',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-iii-art-72.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-iii-art-72.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-11',
                title: 'Lineamientos técnicos generales Anexo IV art 73',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-iv-art-73.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-iv-art-73.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-12',
                title: 'Lineamientos técnicos generales Anexo V art 74-I',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-v-art-74-i.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-v-art-74-i.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-13',
                title: 'Lineamientos técnicos generales Anexo VI art 74-II',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-vi-art-74-ii.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-vi-art-74-ii.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-14',
                title: 'Lineamientos técnicos generales Anexo VII art 74-III',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-vii-art-74-iii.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-vii-art-74-iii.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-15',
                title: 'Lineamientos técnicos generales Anexo VIII art 75',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-viii-art-75.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-viii-art-75.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-16',
                title: 'Lineamientos técnicos generales Anexo IX art 76',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-ix-art-76.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-ix-art-76.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-17',
                title: 'Lineamientos técnicos generales Anexo X art 77',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-x-art-77.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-x-art-77.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-18',
                title: 'Lineamientos técnicos generales Anexo XI art 78',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xi-art-78.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xi-art-78.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-19',
                title: 'Lineamientos técnicos generales Anexo XII art 79',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xii-art-79.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xii-art-79.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-20',
                title: 'Lineamientos técnicos generales Anexo XIII art 80',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xiii-art-80.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xiii-art-80.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-21',
                title: 'Lineamientos técnicos generales Anexo XIV arts 81 y 82',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xiv-arts-81-y-82.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-anexo-xiv-arts-81-y-82.doc',
                secondaryFormat: 'WORD',
              },
              {
                id: 'f1-f-22',
                title: 'Lineamientos técnicos generales para la publicación, homologación y estandarización de la información',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-para-la-publicaci%C3%B3n,-homologaci%C3%B3n-y-estandarizaci%C3%B3n-de-la-informaci%C3%B3n.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-t%C3%A9cnicos-generales-para-la-publicaci%C3%B3n,-homologaci%C3%B3n-y-estandarizaci%C3%B3n-de-la-informaci%C3%B3n.doc',
                secondaryFormat: 'WORD',
              },
            ],
          },
          {
            id: 'f1-g',
            letter: 'g)',
            title: 'Las actas y resoluciones del comité de transparencia.',
            responseText: 'Consulta el apartado del Comité de Transparencia 2021–2024 y sus actas de sesión ordinaria.',
            documents: [
              {
                id: 'f1-g-1',
                title: 'Acta de Instalación — Sesión Ordinaria No. 1 (27 de Abril de 2023)',
                url: 'https://transparencia.gobiernos.mx/index.php/s/RxfTXYbH5yEAEPq',
                year: '2023',
                format: 'PDF',
              },
              {
                id: 'f1-g-2',
                title: 'Acta Segunda Sesión — Sesión Ordinaria No. 2 (09 de Mayo de 2024)',
                url: '/media/attachments/2024/12/16/acta-segunda-sesion-comite-de-transparencia.pdf',
                year: '2024',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-h',
            letter: 'h)',
            title: 'Dirección electrónica donde podrán recibirse las solicitudes de acceso a la información.',
            responseText:
              'Solicitudes de información:\nestacionometroszapotlan@hotmail.com\nwww.plataformadetransparencia.org.mx\n\nAcuerdo del pleno del instituto de transparencia, información pública y protección de datos personales del estado de Jalisco, mediante el cual se expide las bases de interpretación, implementación y recomendaciones respecto del decreto n. 25653/LX/15.',
            documents: [
              {
                id: 'f1-h-1',
                title: 'Plataforma Nacional de Transparencia (www.plataformadetransparencia.org.mx)',
                url: 'https://www.plataformadetransparencia.org.mx/',
                format: 'ENLACE',
              },
              {
                id: 'f1-h-2',
                title: 'Ley General de Transparencia y Acceso a la Información Pública (estacionometroszapotlan@hotmail.com)',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20General%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-i',
            letter: 'i)',
            title: 'La denominación, domicilio, teléfono, faxes, dirección electrónica y correo electrónico del sujeto obligado.',
            responseText:
              'DENOMINACIÓN\nOPD Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco.\n\nDIRECCIÓN\nRamón Corona N. 32 Portal Sandoval Col. Centro Ciudad Guzmán Municipio de Zapotlán el Grande Jalisco.\n\nTELÉFONO.- 3414126145\nDIRECCIÓN ELECTRÓNICA.- www.estacionometroszapotlan.com\nCORREO ELECTRÓNICO.- estacionometroszapotlan@hotmail.com',
            documents: [],
          },
          {
            id: 'f1-j',
            letter: 'j)',
            title:
              'El directorio de todos los servidores públicos del sujeto obligado, a partir del nivel de jefe de departamento o su equivalente, o de menos nivel, cuando se brinde atención al público; manejen o apliquen recursos públicos; realicen actos de autoridad o presten servicios profesionales bajo el régimen de confianza u honorarios y personal de base. El directorio deberá incluir al menos, el nombre cargo o nombramiento asignado, nivel del puesto en la estructura orgánica, fecha de alta en el cargo, número telefónico, domicilio para recibir correspondencia y dirección de correo electrónico oficiales;',
            documents: [
              {
                id: 'f1-j-1',
                title: 'Directorio de Servidores Públicos del Sujeto Obligado',
                url: 'https://gobiernos.info/index.php/s/JAVr0fTecvVrxzH',
                format: 'NUBE',
              },
            ],
          },
          {
            id: 'f1-k',
            letter: 'k)',
            title: 'Nombre del encargado y de los integrantes, teléfono, fax y correo electrónico del comité de transparencia.',
            responseText:
              'Presidente del Comité: Lic. Santos Alejandro Jiménez Cuevas (Director del OPD Estacionómetros) · Encargada de la Unidad de Transparencia: C.P. Fabiola Aguilar Esparza · Integrante: Lcda. Emilia Ignacio Márquez · Teléfono: 341 412 6145 · Correo: estacionometroszapotlan@hotmail.com',
            documents: [],
          },
          {
            id: 'f1-l',
            letter: 'l)',
            title: 'El nombre del encargado, teléfono, fax y correo electrónico de la unidad.',
            responseText:
              'NOMBRE: Lic. Santos Alejandro Jiménez Cuevas\nUBICACIÓN: Ramón Corona N. 32 Ciudad Guzmán, Jalisco.\nTELÉFONO.- 3414126145\nHORARIO DE ATENCIÓN: Lunes a Viernes de 8:30 a 15:00 hrs.\nCORREO ELECTRÓNICO: estacionometroszapotlan@hotmail.com',
            documents: [],
          },
          {
            id: 'f1-m',
            letter: 'm)',
            title: 'El manual y formato de solicitud de información pública.',
            documents: [
              {
                id: 'f1-m-1',
                title: 'Manual de solicitud de Información.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Manual%20de%20Solicitud%20de%20Informaci%C3%B3n%20del%20Sujeto%20Obligado%20Ayuntamiento%20%20de%20%20Zapotl%C3%A1n%20el%20Grande.pdf',
                format: 'PDF',
              },
              {
                id: 'f1-m-2',
                title: 'Formato de solicitud de información.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Formato%20de%20solicitud%20de%20Informaci%C3%B3n.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f1-n',
            letter: 'n)',
            title: 'Índice de los expedientes clasificados como reservados, por área responsable de la información y tema.',
            responseText:
              'El organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco, no cuenta con expedientes clasificados como reservados, toda vez que no se ha realizado ninguna petición ante el comité de transparencia para clasificar información.',
            documents: [],
          },
          {
            id: 'f1-nn',
            letter: 'ñ)',
            title: 'La estadística de las solicitudes de información pública, precisando las procedentes, parcialmente procedentes e improcedentes; así como la estadística de visitas a sus sistemas de consulta electrónica',
            documents: [
              {
                id: 'f1-nn-1',
                title: 'Estadística de Solicitudes de Información Pública y Visitas',
                url: 'https://gobiernos.info/index.php/s/B30CVwuQFUbbYmc',
                format: 'NUBE',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-2',
        roman: 'II',
        title: 'La información sobre el marco jurídico aplicable al y por el sujeto obligado, que comprende:',
        summary: 'Constituciones federal y estatal, tratados internacionales, leyes generales y estatales, reglamentos municipales y decreto de creación.',
        incisos: [
          {
            id: 'f2-a',
            letter: 'a)',
            title: 'Las disposiciones de las constituciones políticas federal y estatal',
            documents: [
              {
                id: 'f2-a-1',
                title: 'Constitución Política de los Estados Unidos Mexicanos.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Constituci%C3%B3n%20Politica%20de%20los%20Estados%20Unidos%20Mexicanos.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-a-2',
                title: 'Constitución Política del Estado de Jalisco.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Constituci%C3%B3n%20Politica%20del%20Estado%20de%20Jalisco.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f2-b',
            letter: 'b)',
            title: 'Los tratados y convenciones internacionales suscritas por México.',
            documents: [
              {
                id: 'f2-b-1',
                title: 'Declaración sobre Gobierno Abierto',
                url: '/images/transparencia/Art8/Tratados_y_Convenciones/1593719805_AP_18_Declaracion-sobre-Gobierno-Abi.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-b-2',
                title: 'Pacto Internacional de Derechos Civiles y Políticos',
                url: '/images/transparencia/Art8/Tratados_y_Convenciones/Pacto_Int_Dchos_Civ_Pol.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-b-3',
                title: 'Declaración Universal de Derechos Humanos',
                url: '/images/transparencia/Art8/Tratados_y_Convenciones/declaracion_universal_de_los_derechos_humanos.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-b-4',
                title: 'Convención Interamericana para la Eliminación de Discriminación contra personas con Discapacidad',
                url: '/images/transparencia/Art8/Tratados_y_Convenciones/J.4.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-b-5',
                title: 'Convención Derechos Personas con Discapacidad',
                url: '/images/transparencia/Art8/Tratados_y_Convenciones/crpd_SP.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f2-c',
            letter: 'c)',
            title: 'Las leyes federales y estatales.',
            documents: [
              {
                id: 'f2-c-1',
                title: 'Ley General de Contabilidad Gubernamental.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20FED%20Gral%20de%20Contabilidad%20Gubernamental.doc',
                format: 'WORD',
              },
              {
                id: 'f2-c-2',
                title: 'Ley Federal de Transparencia y Acceso a la Información Pública',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20de%20Transparencia%20y%20Acceso%20a%20la%20Informaci%C3%B3n%20P%C3%BAblica.doc',
                format: 'WORD',
              },
              {
                id: 'f2-c-3',
                title: 'Ley de Transparencia y acceso a la información Pública del Estado de Jalisco y sus Municipios.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica%20del%20Estado%20de%20Jaliscoy%20sus%20Municipios.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-c-4',
                title: 'Ley de Responsabilidades de los Servidores Públicos del Estado de Jalisco.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20de%20Responsabilidades%20de%20los%20Servidores%20P%C3%BAblicos%20del%20Estado%20de%20Jalisco.doc',
                format: 'WORD',
              },
              {
                id: 'f2-c-5',
                title: 'Ley de Fiscalización Superior y Auditoría Pública del Estado de Jalisco y sus Municipios.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20de%20Fiscalizaci%C3%B3n%20Superior%20y%20Auditor%C3%ADa%20P%C3%BAblica%20del%20Estado%20de%20Jalisco%20y%20sus%20Municipios.doc',
                format: 'WORD',
              },
            ],
          },
          {
            id: 'f2-d',
            letter: 'd)',
            title: 'Los reglamentos federales, estatales y municipales.',
            documents: [
              {
                id: 'f2-d-1',
                title: 'Reglamento de Transparencia y acceso a la Información Pública del Municipio de Zapotlán el Grande, Jalisco.',
                url: '/images/transparencia/24.-TRANSPARENCIA/Reglamento%20de%20Transparencia%20y%20Acceso%20a%20la%20Informaci%C3%B3n%20P%C3%BAblica%20del%20Municipio%20de%20Zapotl%C3%A1n%20el%20Grande,%20Jalisco..pdf',
                format: 'PDF',
              },
              {
                id: 'f2-d-2',
                title: 'Reglamento de Estacionómetros del Municipio de Zapotlán el Grande Jalisco.',
                url: '/images/transparencia/24.-TRANSPARENCIA/REGLAMENTO%20DE%20ESTACIONOMETROS.pdf',
                format: 'PDF',
              },
              {
                id: 'f2-d-3',
                title: 'Reglamento Estatal de Transparencia',
                url: '/images/transparencia/24.-TRANSPARENCIA/Ley%20General%20de%20Transparencia%20y%20Acceso%20a%20la%20Informacion%20Publica.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f2-e',
            letter: 'e)',
            title: 'Los decretos, acuerdos, criterios, políticas, reglas de operación y demás normas jurídicas generales.',
            responseText:
              'En el presente apartado encontrará información relacionada al marco jurídico en el que se basa el OPD de Administración de Estacionómetros para la Asistencia del Municipio de Zapotlán el Grande Jalisco., para el desarrollo de sus funciones; no hay ningún otro acuerdo o norma jurídica aplicable al organismo de las que se enlista a continuación.',
            documents: [
              {
                id: 'f2-e-1',
                title: 'Ordenamiento para la Creación del Organismo Público Descentralizado denominado Administración de Estacionómetros para la Asistencia social del Municipio de Zapotlán el Grande Jalisco. De fecha 05 de Julio 2002.',
                url: '/images/transparencia/24.-TRANSPARENCIA/ORDENAMIENTO%20DE%20LA%20CREACION%20DEL%20ORGANISMO%20PUBLICO%20DESCENTRALIZO.pdf',
                year: '2002',
                format: 'PDF',
              },
              {
                id: 'f2-e-2',
                title: 'Decreto de Creación denominado Reforma al ordenamiento para la creación del organismo público descentralizado denominado Administración de Estacionómetros para la Asistencia social del Municipio de Zapotlán el Grande Jalisco. De fecha 9 de noviembre del 2007.',
                url: '/images/transparencia/24.-TRANSPARENCIA/ORDENAMIENTO%20JURIDICO%20DE%20ESTACIONOMETROS.pdf',
                year: '2007',
                format: 'PDF',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-3',
        roman: 'III',
        title: 'La información sobre la planeación del desarrollo, aplicable al y por el sujeto obligado, que comprende:',
        summary: 'Planes Nacional y Estatal de Desarrollo y fundamentación de competencia municipal del OPD.',
        incisos: [
          {
            id: 'f3-a',
            letter: 'a)',
            title: 'Los apartados del plan nacional del desarrollo que sirve del marco general a la planeación de las áreas relativas a las funciones del sujeto obligado.',
            documents: [
              {
                id: 'f3-a-1',
                title: 'PLAN NACIONAL DE DESARROLLO 2019-2024',
                url: '/images/transparencia/24.-TRANSPARENCIA/PLAN%20NACIONAL%20DE%20DESARROLLO%202019-2024.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f3-b',
            letter: 'b)',
            title: 'Los apartados de los programas federales',
            responseText:
              'Dadas a las características de este organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco., siendo su objetivo el prestar y administrar el servicio público de Estacionómetros del Municipio y garantizar el manejo adecuado de los recursos provenientes de la prestación del servicio de Estacionómetros; por lo tanto no tiene relación alguna con cuestiones de programas federales ya que su campo de acción del propio organismo es prestar el servicio de Estacionómetros en el Municipio.\n\nLo anterior de conformidad con su decreto de creación de fecha 9 de noviembre 2007.',
            documents: [],
          },
          {
            id: 'f3-c',
            letter: 'c)',
            title: 'Los apartados del plan estatal de desarrollo',
            responseText:
              'En este apartado se presenta el plan estatal de desarrollo aplicable por al organismo. Nota: el plan estatal de desarrollo es un documento estatal con vigencia del 2013 al 2033, elaborado y ejecutado por el Gobierno del Estado de Jalisco.',
            documents: [
              {
                id: 'f3-c-1',
                title: 'PLAN ESTATAL DE GOBERNANZA Y DESARROLLO 2018-2024',
                url: '/images/transparencia/24.-TRANSPARENCIA/PLAN%20ESTATAL%20DE%20GOBERNANZA%20Y%20DESARROLLO%202018-2024.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f3-d',
            letter: 'd)',
            title: 'Los programas estatales',
            responseText:
              'Dadas a las características de este organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco., siendo su objetivo el prestar y administrar el servicio público de Estacionómetros del Municipio y garantizar el manejo adecuado de los recursos provenientes de la prestación del servicio de Estacionómetros; por lo tanto no tiene relación alguna con cuestiones de programas Estatales ya que su campo de acción del propio Organismo es prestar el servicio de Estacionómetros en el Municipio.\n\nLo anterior de conformidad con su decreto de creación de fecha 9 de noviembre 2007.',
            documents: [],
          },
          {
            id: 'f3-e',
            letter: 'e)',
            title: 'Los programas regionales.',
            responseText:
              'Dadas a las características de este organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco., siendo su objetivo el prestar y administrar el servicio público de Estacionómetros del Municipio y garantizar el manejo adecuado de los recursos provenientes de la prestación del servicio de Estacionómetros; por lo tanto no tiene relación alguna con cuestiones de programas Regionales ya que su campo de acción del propio Organismo es prestar el servicio de Estacionómetros en el Municipio.\n\nLo anterior de conformidad con su decreto de creación de fecha 9 de noviembre 2007.',
            documents: [],
          },
          {
            id: 'f3-f',
            letter: 'f)',
            title: 'Las evaluaciones y encuestas que hagan los sujetos obligados a programas financiados con recursos públicos;',
            responseText:
              'De acuerdo a las facultades y obligaciones conferidas en la ley orgánica del poder ejecutivo del Estado de Jalisco en su artículo 19 este Organismo de Estacionómetros no realiza evaluaciones y encuestas que hagan los sujetos obligados a programas financiados con recursos públicos.\n\nAunque ya se señaló que este organismo no realiza evaluaciones y encuestas, se adjunta el link denominado “evaluación programas públicos” que tiene por objeto instrumentar las tareas para lograr la detención oportuna de sus aspectos susceptibles, tanto en la planeación como en la ejecución de las acciones a fin de lograr el cumplimiento de los objetivos establecidos en el plan estatal de desarrollo.',
            documents: [],
          },
          {
            id: 'f3-g',
            letter: 'g)',
            title: 'Los demás instrumentos de planeación no comprendidos en los incisos anteriores.',
            responseText:
              'Se informa que no existen otros instrumentos de planeación aplicables a Estacionómetros; en virtud de que este sujeto obligado es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco con personalidad jurídica y patrimonio propio.',
            documents: [],
          },
        ],
      },
      {
        id: 'frac-4',
        roman: 'IV',
        title: 'La información sobre la planeación estratégica gubernamental aplicable al y por el sujeto obligado, que comprende:',
        summary: 'Plan Municipal de Desarrollo, Programas Operativos Anuales (POA) y normatividad operativa.',
        incisos: [
          {
            id: 'f4-a',
            letter: 'a)',
            title: 'El plan general institucional del poder, organismo o municipio correspondiente, con las modificaciones de cuando menos los últimos tres años;',
            documents: [
              {
                id: 'f4-a-1',
                title: 'PLAN MUNICIPAL DE DESARROLLO Y GOBERNANZA 2018-2021',
                url: '/images/transparencia/24.-TRANSPARENCIA/PLAN%20MUNICIPAL%20DE%20DESARROLLO%20Y%20GOBERNANZA%202018%20-2021.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f4-b',
            letter: 'b)',
            title: 'Los programas operativos anuales, de cuando menos los últimos tres años;',
            documents: [
              {
                id: 'f4-b-1',
                title: 'PROGRAMAS OPERATIVOS',
                url: 'https://gobiernos.info/index.php/s/zsZ5AXYJWspuHVh',
                format: 'NUBE',
              },
            ],
          },
          {
            id: 'f4-c',
            letter: 'c)',
            title: 'Los manuales de organización;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-d',
            letter: 'd)',
            title: 'Los manuales de operación;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-e',
            letter: 'e)',
            title: 'Los manuales de procedimientos;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-f',
            letter: 'f)',
            title: 'Los manuales de servicios;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-g',
            letter: 'g)',
            title: 'Los protocolos;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-h',
            letter: 'h)',
            title: 'Los indicadores que permitan rendir cuentas de sus objetivos y resultados;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
          {
            id: 'f4-i',
            letter: 'i)',
            title: 'Los demás instrumentos normativos internos aplicables;',
            responseText:
              'Este Organismo Público Descentralizado de la Administración Pública Municipal de Estacionómetros se rige por el decreto de creación Vigente del 9 de Noviembre 2007.',
            documents: [],
          },
        ],
      },
      {
        id: 'frac-5',
        roman: 'V',
        title: 'La información financiera, patrimonial y administrativa, que comprende:',
        summary: 'Presupuesto de egresos, organigrama, plantilla, remuneraciones, nóminas, estados financieros, apoyos sociales, cuentas públicas, auditorías, padrón de proveedores, inventario de bienes, viáticos y pólizas de cheques.',
        incisos: [
          {
            id: 'f5-a',
            letter: 'a)',
            title:
              'Las partidas de presupuesto de Egresos de la federación y del presupuesto de egresos del estado, así como los conceptos de clasificador por objeto del gasto, aplicables al y por el sujeto obligado, de cuando menos los últimos tres años;',
            responseText:
              'Este inciso no aplica para este Organismo Público Descentralizado Municipal de Estacionómetros ya que no cuenta con presupuesto de egresos tanto de la Federación como del Estado.',
            documents: [],
          },
          {
            id: 'f5-b',
            letter: 'b)',
            title:
              'Los ingresos extraordinarios recibidos por cualquier concepto, señalando el origen de los recursos, el nombre de los responsables de recibirlos, administrarlos y ejercerlos, así como el proyecto o programa donde serán aplicados;',
            responseText:
              'Este inciso no aplica para este Organismo Público descentralizado Municipal de Estacionómetros ya que no cuenta con Ingresos extraordinarios recibidos por cualquier concepto, solamente sus ingresos propios por su operación.',
            documents: [],
          },
          {
            id: 'f5-c',
            letter: 'c)',
            title:
              'El presupuesto de egreso anual y, en su caso, el clasificador por objeto del gasto del sujeto obligado, de cuando menos los últimos tres años.',
            documents: [
              {
                id: 'f5-c-1',
                title: 'Presupuesto de egresos',
                url: 'https://gobiernos.info/index.php/s/sB8fHjrzj7CWAmb',
                format: 'NUBE',
              },
            ],
          },
          {
            id: 'f5-d',
            letter: 'd)',
            title: 'Las convocatorias a concursos para ocupar cargos públicos y los resultados de los mismos.',
            responseText:
              'Este inciso no aplica para este Organismo Público Descentralizado Municipal de Estacionómetros ya que no efectúa convocatorias para concursos para ocupar cargos públicos, estos son autorizados por la Junta de Gobierno con fundamento en el Ordenamiento de Creación del Organismo de fecha 09 de Noviembre del 2007.',
            documents: [],
          },
          {
            id: 'f5-e',
            letter: 'e)',
            title:
              'El organigrama del sujeto obligado, con las modificaciones de cuando menos los últimos tres años, así como la plantilla del personal del sujeto obligado, con las modificaciones de cuando menos los últimos tres años, en la que se incluya el número total de plazas del personal de base, del personal de confianza y las vacantes.',
            documents: [
              { id: 'f5-e-1', title: 'Organigrama del Organismo.', url: 'https://gobiernos.info/index.php/s/uaYdEgEfLVrweO4', format: 'NUBE' },
              { id: 'f5-e-2', title: 'Plantilla de personal del Organismo', url: 'https://gobiernos.info/index.php/s/n3RbrXBxVJ4ZOTP', format: 'NUBE' },
              { id: 'f5-e-3', title: 'Curriculum Vitae del Personal', url: 'https://gobiernos.info/index.php/s/TESrbZn06Q9j93m', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-f',
            letter: 'f)',
            title: 'Las remuneraciones mensuales por puesto, incluidas todas las prestaciones, estímulos o compensaciones.',
            documents: [
              { id: 'f5-f-1', title: 'REMUNERACIONES MENSUALES POR PUESTO.', url: 'https://gobiernos.info/index.php/s/Ek3vSjuZm3oblwK', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-g',
            letter: 'g)',
            title:
              'Las nominas completas del sujeto obligado en las que se incluya las gratificaciones, primas, comisiones, dietas y estímulos, de cuando menos los últimos tres años, y en su caso, con sistema de búsqueda;',
            documents: [
              { id: 'f5-g-1', title: 'Nominas', url: 'https://gobiernos.info/index.php/s/fk52kfIoBmD62rh', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-h',
            letter: 'h)',
            title: 'El listado de jubilados y pensionados y el monto que reciben;',
            responseText:
              'Este inciso no aplica para este Organismo Público Descentralizado Municipal de Estacionómetros ya que a la fecha no cuenta con listado de Jubilados y Pensionados.',
            documents: [],
          },
          {
            id: 'f5-j1',
            letter: 'j)',
            title: 'Los estados financieros mensuales, de cuando menos los últimos tres años;',
            documents: [
              { id: 'f5-j1-1', title: 'Estados Financieros', url: 'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-j2',
            letter: 'J)',
            title:
              'Los gastos de comunicación social, de cuando menos los últimos tres años, donde se señale cuando menos la fecha, monto y partida de la erogación, responsable directo de la autorización de la contratación, denominación del medio de comunicación contratado, descripción del servicio contratado, justificación y relación con alguna función o servicio público.',
            responseText:
              'Dentro del Presupuesto de Egresos del Organismo Público Descentralizado de Estacionómetros no se tiene presupuestado en los últimos 3 años recursos para el rubro de Comunicación Social y Publicidad.',
            documents: [],
          },
          {
            id: 'f5-k',
            letter: 'k)',
            title:
              'El contrato de prestación de servicios o por honorarios, y el gasto realizado por concepto de pago de asesorías al sujeto obligado, donde se señale nombre de la empresa, institución o individuos, el concepto de cada una de las asesorías, así como el trabajo realizado.',
            responseText:
              'Este Organismo Publico Descentralizado de Estacionómetros no cuenta con contratos por servicios o por honorarios por concepto de asesorías al Organismo.',
            documents: [],
          },
          {
            id: 'f5-l',
            letter: 'l)',
            title:
              'Los subsidios, en especie o en numerario, recibidos por el sujeto obligado, así como los otorgados por el sujeto obligado, en los que se señale lo siguiente:',
            responseText:
              '1.- Área\n2.- Denominación del programa\n3.- Periodo de Vigencia\n4.- Diseño, objetivos y alcances;\n5.- Metas Físicas;\n6.- Población beneficiada estimada;\n7.- Monto aprobado, modificado y ejercido, así como los calendarios de su programación presupuestal;\n8.- Requisitos y procedimientos de acceso;\n9.- Procedimientos que queja o inconformidad ciudadana.\n10.- Mecanismos de exigilidad;\n11.- Mecanismos de evaluación, informes de evaluación y seguimientos de recomendaciones;\n12.- Indicadores con nombre, definición, método de cálculo, unidad de medida, dimensión frecuencia de medición, nombres de las bases de datos utilizadas para su cálculo;\n13.- Formas de participación social;\n14.- Articulación con otros programas sociales;\n15.- Vinculo a las reglas de operación o documento equivalente;\n16.- Informes periódicos sobre la ejecución y los resultados de las evaluaciones realizadas;\n17.- Padrón de beneficiarios, mismo que deberá contener nombre de la persona física o denominación social de las personas jurídicas beneficiarias, el monto, recurso, beneficio o apoyo otorgado para casa una de ellas, unidad territorial, edad y sexo; y\n18.- Además de los señalado en los numerales anteriores, en el caso de donaciones, estímulos y apoyos hechos a terceros en dinero o en especie, otorgados por el sujeto obligado, se deberá señalar el concepto o nombre del donativo, estimulo o apoyo, monto, nombre del beneficiario, temporalidad, criterios para otorgarlos, así como el acta minuta y oficio de aprobación;\n\nEl Organismo Público Descentralizado Administración de Estacionómetros opera con ingresos propios generados por la misma operación, no recibe ni otorga ningún tipo de subsidio.\n\nAPOYOS ECONOMICOS O EN ESPECIE OTORGADOS A PERSONAS FISICAS POR EL OPD ADMINISTRACION DE ESTACIONOMETROS:',
            documents: [
              {
                id: 'f5-l-1',
                title: 'Apoyos económicos o en especie',
                url: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos',
                format: 'ENLACE',
              },
            ],
          },
          {
            id: 'f5-m',
            letter: 'm)',
            title:
              'El listado de personas físicas o jurídicas a quienes, por cualquier motivo, se les asigne o permita usar recursos públicos o, en los términos de las disposiciones aplicables, realicen actos de autoridad, así como los informes que dichas personas les entreguen sobre el uso y destino de dichos recursos;',
            documents: [
              {
                id: 'f5-m-1',
                title: 'Instituciones que reciben apoyo de OPD.',
                url: '/images/transparencia/10.-%20INSTITUCIONES%20QUE%20RECIBEN%20RECURSOS%20ECONOMICOS/ASOCIACIONES%20CIVILES.pdf',
                format: 'PDF',
              },
            ],
          },
          {
            id: 'f5-n',
            letter: 'n)',
            title:
              'Las cuentas públicas, las auditorías internas y externas, así como los demás informes de gestión financiera del sujeto obligado, de cuando menos los últimos tres años;',
            documents: [
              { id: 'f5-n-1', title: 'Informes de Avance de Gestión Financiera', url: 'https://gobiernos.info/index.php/s/RVKLG6ydA1pmrtJ', format: 'NUBE' },
              { id: 'f5-n-2', title: 'Cuentas Públicas', url: 'https://gobiernos.info/index.php/s/gcYe4iTmncIZkkw', format: 'NUBE' },
              { id: 'f5-n-3', title: 'Estados Financieros Dictaminados', url: 'https://gobiernos.info/index.php/s/e2ziOlhFbPjG5UN', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-nn',
            letter: 'ñ)',
            title: 'Los padrones de proveedores o contratistas, de cuando menos los tres últimos años;',
            documents: [
              { id: 'f5-nn-1', title: 'Padrón de proveedores del Organismo.', url: 'https://gobiernos.info/index.php/s/2mYry7e4Bzw7kbf', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-o',
            letter: 'o)',
            title:
              'La información sobre adjudicaciones directas en materia de adquisiciones, obra pública, proyectos de inversión y prestación de servicios, de cuando menos los últimos tres años, que deberá contener, por lo menos, lo siguiente:',
            responseText:
              '1.- La propuesta enviada por el participante;\n2.- Los motivos y fundamentos legales aplicados para llevarla a cabo;\n3.- La autorización del ejercicio de la opción;\n4.- En su caso, las cotizaciones consideradas, especificando los nombres de los proveedores y los montos;\n5.- El nombre de la persona física i jurídica adjudicada;\n6.- La unidad administrativa solicitante y la responsable de su ejecución;\n7.- El número, fecha, el monto del contrato y el plazo de entrega o de ejecución de los servicios u obra;\n8.- Los mecanismos de vigilancia y supervisión, incluyendo, en su caso, los estudios de impacto urbano y ambiental, según corresponda;\n9.- Los informes de avances sobre las obras o servicios contratados;\n10.- El convenio de terminación; y\n11.- El finiquito;\n\nDadas a las características de este Organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco siendo su objetivo el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto no existen adjudicaciones directas en materia de adquisiciones, obra pública, proyectos de inversión y prestación de servicios.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f5-p',
            letter: 'p)',
            title:
              'La información sobre concurso por invitación y licitaciones públicas en materia de adquisiciones, obra pública, proyectos de inversión y prestación de servicios, de cuando menos los últimos tres años, que deberá contener, por lo menos, lo siguiente:',
            responseText:
              '1.- La convocatoria o invitación emitida, así como los fundamentos legales aplicados para llevarla a cabo;\n2.- Los nombres de los participantes o invitados;\n3.- El nombre del ganador y las razones que lo justifican;\n4.- El área solicitante y la responsable de su ejecución;\n5.- Las convocatorias e invitaciones emitidas;\n6.- Los dictámenes y fallo de adjudicación;\n7.- El contrato y, en su caso, sus anexos;\n8.- Los mecanismo de vigilancia y supervisión, incluyendo, en su caso, los estudios de impacto urbano y ambiental, según corresponda;\n9.- La partida presupuestal, de conformidad con el clasificador por objeto del gasto, en el caso de ser aplicable;\n10.- Origen de los recursos especificando si son federales, estatales o municipales, así como el tipo de fondo de participación o aportación respectiva;\n11.- Los convenios modificatorios que, en su caso, sean firmados, precisando el objeto y la fecha de celebración;\n12.- Los informes de avance físico y financiero sobre las obras o servicios contratados;\n13.- El convenio de terminación; y\n14.- El finiquito;\n\nDadas a las características de este Organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco siendo su objetivo el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto no existen concursos por invitación y licitaciones públicas en materia de adquisiciones, obra pública, proyectos de inversión y prestación de servicios.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f5-q',
            letter: 'q)',
            title:
              'El nombre, denominación o razón social y clave del Registro Federal de Contribuyentes de quienes se les hubiera cancelado o condonado algún crédito fiscal, los montos respectivos, así como la información estadística sobre las exenciones previstas en las disposiciones fiscales;',
            responseText:
              'Este Inciso no aplica para este Organismo Público Descentralizado Municipal de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco.',
            documents: [],
          },
          {
            id: 'f5-r',
            letter: 'r)',
            title:
              'Los inventarios de bienes muebles e inmuebles del sujeto obligado, de cuando menos los últimos tres años, donde se señale cuando menos la descripción, el valor, el régimen jurídico y el uso o afectación del bien.',
            documents: [
              { id: 'f5-r-1', title: 'INVENTARIO DE BIENES MUEBLES', url: 'https://gobiernos.info/index.php/s/tw5t5mkGh5ZPWsV', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-s',
            letter: 's)',
            title: 'Los gastos de representación, viáticos y viajes oficiales, su costo, itinerario, agenda y resultados;',
            documents: [
              { id: 'f5-s-1', title: 'Viáticos', url: 'https://gobiernos.info/index.php/s/z8F8RddHE69sI2X', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-t',
            letter: 't)',
            title: 'Las concesiones, licencias, permisos o autorizaciones otorgadas de los últimos tres años;',
            responseText:
              'No aplica para este Organismo Público Descentralizado Municipal de Estacionómetros, ya que no se ha otorgado ninguna concesión, licencia o permiso por parte del Organismo.',
            documents: [],
          },
          {
            id: 'f5-u',
            letter: 'u)',
            title: 'Los decretos y expedientes relativos a las expropiaciones que realicen por utilidad pública;',
            responseText:
              'No aplica para este Organismo Público Descentralizado Municipal de Estacionómetros, ya que por sus características y su objetivo de creación no puede decretar expropiaciones por utilidad pública.',
            documents: [],
          },
          {
            id: 'f5-v',
            letter: 'v)',
            title:
              'Las pólizas de los cheques expedidos, con identificación del número de cheque o transferencia, monto y nombre del beneficiario, indicando el motivo de la erogación, en el que de manera detallada y completa se indique para que se erogo el recurso público, o en su caso la descripción que aparezca en la factura correspondiente; siempre y cuando con ello se aporten los elementos cualitativos y cuantitativos de la finalidad del cheque o transferencia;',
            documents: [
              { id: 'f5-v-1', title: 'Pólizas de cheques', url: 'https://gobiernos.info/index.php/s/fpa5MwtafEbf0JV', format: 'NUBE' },
            ],
          },
          {
            id: 'f5-w',
            letter: 'w)',
            title:
              'El estado de la deuda pública del sujeto obligado, donde se señale cuando menos responsable de la autorización, fecha de contratación, monto del crédito, tasa de interés, monto total amortizable, plazo del vencimiento, institución crediticia, objeto de aplicación y avance de aplicación de cada deuda contratada;',
            responseText:
              'No aplica para este Organismo Público Descentralizado Municipal de Estacionómetros, ya que no refleja deuda pública.',
            documents: [],
          },
          {
            id: 'f5-x',
            letter: 'x)',
            title:
              'Los estados de cuenta bancaria que expiden las instituciones financieras, numero de cuentas bancarias, estados financieros, cuentas de fideicomisos e inversiones, de cuando menos los últimos seis meses;',
            responseText:
              'Los estados de cuenta bancarios se encuentran en las pólizas de cheques del Organismo.',
            documents: [],
          },
          {
            id: 'f5-y',
            letter: 'y)',
            title:
              'La información de versión publica de las declaraciones patrimoniales de los servidores públicos que así lo determinen, en los sistemas habilitados para ello, de acuerdo a la normatividad aplicable; y',
            responseText:
              'Conforme a lo que establece al Artículo 100 de la Ley de Responsabilidades de los Servidores Públicos del Estado de Jalisco, solo se publicaran las declaraciones patrimoniales con autorización del Servidor Público Autorizado.',
            documents: [],
          },
          {
            id: 'f5-z',
            letter: 'z)',
            title:
              'El registro de los procedimientos de responsabilidad administrativa, con indicaciones del número de expediente, fecha de ingreso, nombre del denunciante, nombre y cargo del denunciado, causa del procedimiento, estado procesal y, en su caso, la sanción impuesta;',
            responseText:
              'No aplica para este Organismo Público Descentralizado Municipal de Estacionómetros ya que no tiene procedimientos de responsabilidad administrativa.',
            documents: [],
          },
        ],
      },
      {
        id: 'frac-6',
        roman: 'VI',
        title: 'La información sobre la gestión pública, que comprende:',
        summary: 'Funciones públicas, Junta de Gobierno, distribución 70%/30% de ingresos para asistencia social, sesiones de órganos colegiados, informes anuales y estadísticas.',
        incisos: [
          {
            id: 'f6-a',
            letter: 'a)',
            title:
              'Las funciones públicas que realizan el sujeto obligado, donde se señale cuando menos el fundamento legal, la descripción de la función pública, así como los recursos materiales, humanos y financieros asignados para la realización del a función pública;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco., es administrado por una Junta de Gobierno que es la máxima autoridad el Organismo Municipal y está integrado por un Presidente, que es el Presidente Municipal, por Consejeros de las Instituciones de Asistencia Social y por Regidores del H. Ayuntamiento del Municipio de Zapotlan el Grande, como lo establece el Ordenamiento Jurídico del Organismo en su Artículo 6. Surge dicho Organismo por una promesa de campaña para que todos los recursos recaudados por el cobro de los Estacionómetros fueran destinados para las Instituciones de Asistencia Social del Municipio de Zapotlán el Grande, Jalisco.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-b',
            letter: 'b)',
            title:
              'Los Servicios Públicos que presta el sujeto obligado, donde se señale cuando menos la descripción y cobertura del servicio público; los recursos materiales, humanos y financieros asignados para la prestación del servicio público y el número y tipo de beneficiarios directos e indirectos del servicio público;',
            responseText:
              'Los objetivos y fines del organismo son los siguientes:\nI. Prestar y Administrar el servicio público de Estacionómetros del Municipio.\nII. Garantizar el manejo adecuado de los recursos provenientes de la prestación del servicio de Estacionómetros.\nIII. El cobro del servicio de los Estacionómetros de acuerdo de lo establecido a la ley de ingresos Municipal.\nIV. La distribución del 70% del ingreso neto será entre las Instituciones de Asistencia Social que integran el OPD debiendo ser avalado por la Junta de Gobierno, en las cantidades y proporciones que esta determine de acuerdo a las necesidades y proyectos de cada Institución.\nV. La aportación del 30% del ingreso mensual se entregara al H. Ayuntamiento local para destinarlo a la Asistencia Social.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-c',
            letter: 'c)',
            title:
              'Las obras públicas que realiza el sujeto obligado, de cuando menos los últimos tres años, donde se señale cuando menos la descripción de la obra, el ejecutor y supervisor de la obra, el costo inicial y final, la superficie construida por metros cuadrados; costo por metro cuadrado; su relación con los instrumentos de planeación del desarrollo, y el número y tipo de beneficiarios directos e indirectos de la obra;',
            responseText:
              'Dadas a las características de este Organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco siendo su objetivo el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto no efectúa obras públicas.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-d',
            letter: 'd)',
            title:
              'Los programas sociales que aplica el sujeto obligado, de cuando menos los últimos tres años, donde se señale cuando menos los objetivos, metas, presupuesto y reglas de operación del programa; los requisitos, tramites y formatos para ser beneficiario; el entidad pública ejecutora, el responsable directo, numero de personal que lo aplica, y el costo de operación del programa; el padrón de beneficiarios del programa, y la medición de avances de la ejecución del gasto, y el cumplimiento de metas y objetivos del programa, incluida la metodología empleada;',
            responseText:
              'Dadas a las características de este Organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco siendo su objetivo el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto no realiza programas sociales.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-e',
            letter: 'e)',
            title:
              'Las políticas públicas que elaboran y aplica el sujeto obligado, de cuando menos los últimos tres años;',
            responseText:
              'Dadas a las características de este Organismo este apartado no es aplicable ya que Estacionómetros es un Organismo Público Descentralizado del Gobierno Municipal de Zapotlán el Grande Jalisco siendo su objetivo el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto no efectúa políticas públicas.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-f',
            letter: 'f)',
            title:
              'Los convenios, contratos y demás instrumentos jurídicos suscritos por el sujeto obligado, de cuando menos los últimos tres años;',
            responseText:
              'El Organismo Publico Descentralizado de la Administración Pública Municipal de Administración de Estacionómetros no refleja instrumentos jurídicos suscritos.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-g',
            letter: 'g)',
            title:
              'Las concesiones, licencias, permisos, autorizaciones y demás actos administrativos otorgados por el sujeto obligado, de cuando menos los últimos tres años, en el que se incluyan los requisitos para acceder a ellos y, en su caso, los formatos correspondientes;',
            responseText:
              'El Organismo Publico Descentralizado de la Administración Pública Municipal de Estacionómetros no refleja Concesiones, Licencias, Permisos y Autorizaciones y Actos Administrativos.\n\nFecha de la última revisión y/o actualización: Jueves 28 de Agosto de 2025',
            lastUpdated: 'Jueves 28 de Agosto de 2025',
            documents: [],
          },
          {
            id: 'f6-h',
            letter: 'h)',
            title: 'La agenda diaria de actividades del sujeto obligado, de cuando menos el último mes;',
            responseText:
              'Dadas a las características de este Organismo en este apartado Estacionómetros tiene como su objetivo principal el prestar y administrar el Servicio Público de Estacionómetros del Municipio, por lo tanto su agenda se basa única y exclusivamente en realizar las actividades necesarias para realizar el trabajo adecuadamente para cumplir con el objetivo del Organismo.',
            documents: [],
          },
          {
            id: 'f6-i',
            letter: 'i)',
            title:
              'El lugar, día y hora de las todas las reuniones o sesiones de sus órganos colegiados, junto con el orden del día y una relación detallada de los asuntos a tratar, así como la indicación del lugar y forma en que se puedan consultar los documentos públicos relativos, con cuando menos veinticuatro horas anteriores a la celebración de dicha reunión o sesión;',
            responseText:
              'Las Sesiones de la Junta de Gobierno, celebra sesiones ordinarias y extraordinarias cuando se requiera previa convocatoria por el Presidente de la misma, celebrándose las sesiones en las oficinas del Organismo y el contenido de las Sesiones pueden ser consultadas en el siguiente link:',
            documents: [
              { id: 'f6-i-1', title: 'Sesiones de la Junta de Gobierno del OPD', url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2', format: 'NUBE' },
            ],
          },
          {
            id: 'f6-j',
            letter: 'j)',
            title:
              'Las versiones estenográficas, así como las actas o minutas de las reuniones o sesiones de sus órganos colegiados;',
            responseText:
              'Las actas de las sesiones pueden ser consultadas en el link:',
            documents: [
              { id: 'f6-j-1', title: 'Actas y Minutas de Sesiones de la Junta de Gobierno del OPD', url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2', format: 'NUBE' },
            ],
          },
          {
            id: 'f6-k',
            letter: 'k)',
            title:
              'La integración, la regulación básica y las actas de las reuniones de los consejos ciudadanos reconocidos oficialmente por el sujeto obligado con el propósito de que la ciudadanía participe o vigile la actividad de sus órganos y dependencias;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande Jalisco, no tiene ningún consejo ciudadano conformado.',
            documents: [],
          },
          {
            id: 'f6-l',
            letter: 'l)',
            title:
              'Los informes trimestrales y anuales de actividades del sujeto obligado, de cuando menos los últimos tres años;',
            responseText:
              'Los informes anuales del Organismo pueden ser consultados tanto en las sesiones celebradas donde se informa a la Junta de Gobierno el reporte anual, así como en la Cuenta Pública en el link:',
            documents: [
              { id: 'f6-l-1', title: 'Informes Anuales de Actividades en Sesiones del OPD', url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2', format: 'NUBE' },
            ],
          },
          {
            id: 'f6-m',
            letter: 'm)',
            title:
              'Las recomendaciones emitidas por los órganos públicos del Estado mexicano u organismos internacionales garantes de los derechos humanos, así como las acciones que han llevado a cabo para su atención;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande Jalisco, no ha recibido ninguna recomendación al respecto.',
            documents: [],
          },
          {
            id: 'f6-n',
            letter: 'n)',
            title:
              'Las estadísticas que generen en cumplimiento de las facultades, competencias o funciones con la mayor desagregación posible;',
            responseText:
              'Este inciso de estadísticas que se generan en cumplimiento de las facultades, competencias o funciones del Organismo Público Descentralizado Municipal de Estacionómetros, están reflejadas en el link:',
            documents: [
              { id: 'f6-n-1', title: 'Estadísticas del Organismo en Sesiones del OPD', url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2', format: 'NUBE' },
            ],
          },
        ],
      },
      {
        id: 'frac-7',
        roman: 'VII',
        title: 'Las versiones públicas de las resoluciones y laudos que emitan los sujetos obligados, en procesos o procedimientos seguidos en forma de juicio y que hayan causado estado;',
        summary: 'Resoluciones y laudos emitidos en procesos seguidos en forma de juicio.',
        incisos: [
          {
            id: 'f7-a',
            letter: 'VII',
            title: 'Versiones públicas de las resoluciones y laudos que emitan los sujetos obligados, en procesos o procedimientos seguidos en forma de juicio y que hayan causado estado;',
            responseText:
              'Este apartado no aplica para este Organismo Público Descentralizado Municipal de Estacionómetros, ya que no refleja resoluciones y laudos ya sea en proceso o que hayan causado estado.',
            documents: [],
          },
        ],
      },
      {
        id: 'frac-8',
        roman: 'VIII',
        title: 'Los mecanismos e instrumentos de participación ciudadana que puedan acceder o ejercer ante el sujeto obligado;',
        summary: 'Mecanismos de participación ciudadana y representación ante la Junta de Gobierno.',
        incisos: [
          {
            id: 'f8-a',
            letter: 'VIII',
            title: 'Los mecanismos e instrumentos de participación ciudadana que puedan acceder o ejercer ante el sujeto obligado;',
            responseText:
              'Este apartado no aplica para este Organismo Público Descentralizado Municipal de Estacionómetros, ya que no refleja mecanismo e instrumentos de participación ciudadana.',
            documents: [
              {
                id: 'f8-a-1',
                title: 'Actas de Sesiones de la Junta de Gobierno del OPD',
                url: 'https://gobiernos.info/index.php/s/xy0p9opKjfmX4z2',
                format: 'NUBE',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-9',
        roman: 'IX',
        title: 'La información pública ordinaria, proactiva o focalizada que considere el sujeto obligado, por sí o a propuesta del Instituto;',
        summary: 'Información pública proactiva, tarifas vigentes, apoyos otorgados y estados financieros.',
        incisos: [
          {
            id: 'f9-a',
            letter: 'IX',
            title: 'La información pública ordinaria, proactiva o focalizada que considere el sujeto obligado, por sí o a propuesta del Instituto;',
            responseText:
              'El Organismo Publico Descentralizado de la Administración Pública Municipal considera que toda la información pública ordinaria, proactiva o focalizada está plasmada tanto en la página web del Organismo estacionometroszapotlan.com',
            documents: [
              {
                id: 'f9-a-1',
                title: 'Servicio de Estacionómetros y Tarifas Vigentes 2026',
                url: '/media/attachments/2026/02/09/servicio-2026.pdf',
                year: '2026',
                format: 'PDF',
              },
              {
                id: 'f9-a-2',
                title: 'Estados Financieros',
                url: 'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n',
                format: 'NUBE',
              },
              {
                id: 'f9-a-3',
                title: 'Compendio Fotográfico de Apoyos de Asistencia Social',
                url: '/images/transparencia/14.-%20GALERIA/GALERIA.pdf',
                format: 'PDF',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-10',
        roman: 'X',
        title: 'Las condiciones generales de trabajo, contratos o convenios que regulen las relaciones laborales del personal de base o de confianza, así como los recursos públicos económicos, en especie o donativos, que sean entregados a los sindicatos y ejerzan como recursos públicos;',
        summary: 'Condiciones generales de trabajo y contratos laborales del personal del Organismo.',
        incisos: [
          {
            id: 'f10-a',
            letter: 'X',
            title: 'Las condiciones generales de trabajo, contratos o convenios que regulen las relaciones laborales del personal de base o de confianza, así como los recursos públicos económicos, en especie o donativos, que sean entregados a los sindicatos y ejerzan como recursos públicos;',
            responseText:
              'Las condiciones generales de trabajo, contratos o convenios que regulan las relaciones laborales del personal de base y de confianza del Organismo se realiza en forma directa mediante la celebración de un Contrato de Trabajo y no se cuenta con Sindicato.',
            documents: [
              {
                id: 'f10-a-1',
                title: 'Condiciones Generales de Trabajo (2019)',
                url: '/images/transparencia/16.-%20CONDICIONES%20GENERALES%20DEL%20TRABAJO/CONDICIONES%20GENERALES%202019.pdf',
                year: '2019',
                format: 'PDF',
              },
              {
                id: 'f10-a-2',
                title: 'Condiciones Generales de Trabajo (2018)',
                url: '/images/transparencia/16.-%20CONDICIONES%20GENERALES%20DEL%20TRABAJO/CONDICIONES%20DE%20TRABAJO%202018.pdf',
                year: '2018',
                format: 'PDF',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-11',
        roman: 'XI',
        title: 'Los estudios financiados con recursos públicos;',
        summary: 'Estudios o investigaciones financiados con recursos públicos del OPD.',
        incisos: [
          {
            id: 'f11-a',
            letter: 'XI',
            title: 'Los estudios financiados con recursos públicos;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande Jalisco, no ha financiado estudios a la fecha.',
            documents: [
              {
                id: 'f11-a-1',
                title: 'Oficio de No Aplicabilidad — Estudios Financiados con Recursos Públicos (2019)',
                url: '/images/transparencia/17.-%20ESTUDIOS%20FINANCIADOS%20CON%20RECURSOS%20PUBLICOS/ESTUDIOS%202019.pdf',
                year: '2019',
                format: 'PDF',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-12',
        roman: 'XII',
        title: 'Los ingresos recibidos por cualquier concepto señalando el nombre de los responsables de recibirlos, administrarlos y ejercerlos, así como su destino, indicando el destino de cada uno de ellos;',
        summary: 'Ingresos recaudados por estacionómetros, responsables oficiales y destino 70% Instituciones de Asistencia Social / 30% H. Ayuntamiento.',
        incisos: [
          {
            id: 'f12-a',
            letter: 'XII',
            title: 'Los ingresos recibidos por cualquier concepto señalando el nombre de los responsables de recibirlos, administrarlos y ejercerlos, así como su destino, indicando el destino de cada uno de ellos;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande Jalisco, recibe ingresos económicos por prestar y administrar el servicio público de Estacionómetros del Municipio y el cobro es de acuerdo a lo establecido por la Ley de Ingresos Municipal y el destino del ingreso neto es el 70% para Instituciones de Asistencia Social que integran el OPD y el 30% restante se entregara al H. Ayuntamiento local para destinarlo a la Asistencia Social, lo anterior con fundamento en el artículo 2 del Ordenamiento Jurídico para la Creación del Organismo Publico descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande, Jalisco.',
            documents: [
              {
                id: 'f12-a-1',
                title: 'Ingresos Recibidos y Responsables de Administrarlos y Ejercerlos',
                url: 'https://gobiernos.info/index.php/s/M07L2R8aH38L4wA',
                format: 'NUBE',
              },
              {
                id: 'f12-a-2',
                title: 'Montos Pagados por Concepto de Ayudas a Instituciones de Asistencia Social',
                url: 'https://gobiernos.info/index.php/s/c6pTz8kLmN2xR4v',
                format: 'NUBE',
              },
              {
                id: 'f12-a-3',
                title: 'Instituciones de Asistencia Social Beneficiarias (Asociaciones Civiles)',
                url: '/images/transparencia/10.-%20INSTITUCIONES%20QUE%20RECIBEN%20RECURSOS%20ECONOMICOS/ASOCIACIONES%20CIVILES.pdf',
                format: 'PDF',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-13',
        roman: 'XIII',
        title: 'El catálogo de disposición y guía de archivo documental; y',
        summary: 'Catálogo de disposición documental, guía de archivo y lineamientos de conservación de archivos.',
        incisos: [
          {
            id: 'f13-a',
            letter: 'XIII',
            title: 'El catálogo de disposición y guía de archivo documental; y',
            responseText: 'En proceso de actualización',
            documents: [
              {
                id: 'f13-a-1',
                title: 'Lineamientos para la Organización y Conservación de los Archivos',
                url: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-organizaci%C3%B3n-y-conservaci%C3%B3n-de-los-archivos.pdf',
                format: 'PDF',
                secondaryUrl: 'http://ciudadguzman.gob.mx/Documentos/Paginas/fa6b1dd3-86a7-45bb-89c8-64f056b569f9/lineamientos-para-la-organizaci%C3%B3n-y-conservaci%C3%B3n-de-los-archivos.doc',
                secondaryFormat: 'WORD',
              },
            ],
          },
        ],
      },
      {
        id: 'frac-14',
        roman: 'XIV',
        title: 'La demás información pública a que obliguen las disposiciones federales y la Ley General de Contabilidad Gubernamental, así como aquella que se genere por la ejecución del gasto público con recursos federales;',
        summary: 'Manual de Contabilidad Gubernamental Armonizado, Estados Financieros y Cuenta Pública conforme a la LGCG.',
        incisos: [
          {
            id: 'f14-a',
            letter: 'XIV',
            title: 'La demás información pública a que obliguen las disposiciones federales y la Ley General de Contabilidad Gubernamental, así como aquella que se genere por la ejecución del gasto público con recursos federales;',
            responseText:
              'El Organismo Público Descentralizado de Administración de Estacionómetros para la Asistencia Social del Municipio de Zapotlán el Grande Jalisco, no maneja Recursos Públicos Estatales o Federales.',
            documents: [
              {
                id: 'f14-1',
                title: 'Manual de Contabilidad Gubernamental del OPD Administración de Estacionómetros',
                url: '/media/attachments/2025/11/21/manual-de-contabilidad-gubernamental-del-opd-administracion-de-estacionometros.pdf',
                year: '2025',
                format: 'PDF',
              },
              {
                id: 'f14-2',
                title: 'Estados Financieros Armonizados',
                url: 'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n',
                format: 'NUBE',
              },
              {
                id: 'f14-3',
                title: 'Cuentas Públicas Anuales',
                url: 'https://gobiernos.info/index.php/s/gcYe4iTmncIZkkw',
                format: 'NUBE',
              },
            ],
          },
        ],
      },
    ],
    committeeTitle: 'Comité de Transparencia 2021 – 2024',
    committeeMembers: [
      {
        id: 'cm-1',
        name: 'Lic. Santos Alejandro Jiménez Cuevas',
        role: 'Director del OPD Estacionómetros, Encargado de Transparencia y Presidente del Comité',
      },
      {
        id: 'cm-2',
        name: 'C.P. Fabiola Aguilar Esparza',
        role: 'Encargada de la Unidad de Transparencia',
      },
      {
        id: 'cm-3',
        name: 'Lcda. Emilia Ignacio Márquez',
        role: 'Integrante del Comité de Transparencia',
      },
    ],
    committeeSessions: [
      {
        id: 'cs-1',
        number: 'Sesión Ordinaria No. 1',
        date: '27 de Abril de 2023',
        time: '12:10 horas',
        location: 'Sala de Juntas de Estacionómetros',
        subject: 'Formal instalación del Comité de Transparencia',
        pdfUrl: 'https://transparencia.gobiernos.mx/index.php/s/RxfTXYbH5yEAEPq',
      },
      {
        id: 'cs-2',
        number: 'Sesión Ordinaria No. 2',
        date: '09 de Mayo de 2024',
        time: '12:10 horas',
        location: 'Sala de Juntas de Estacionómetros',
        subject: 'Formal instalación del Comité de Transparencia',
        pdfUrl: '/media/attachments/2024/12/16/acta-segunda-sesion-comite-de-transparencia.pdf',
      },
    ],
    privacyDocs: [
      {
        id: 'priv-1',
        title: 'Aviso de Confidencialidad',
        url: '/media/attachments/2023/09/28/aviso-de-confidencialidad.pdf',
        year: '2023',
        format: 'PDF',
      },
      {
        id: 'priv-2',
        title: 'Aviso de Privacidad Integral',
        url: '/media/attachments/2026/10/30/aviso-de-privacidad-integral-20-octubre-2026.pdf',
        year: '2026',
        format: 'PDF',
      },
      {
        id: 'priv-3',
        title: 'Documento de Seguridad (Versión Pública OPD)',
        url: '/media/attachments/2026/01/12/documento-de-seguridad-vp-opd.pdf',
        year: '2026',
        format: 'PDF',
      },
      {
        id: 'priv-4',
        title: 'Aviso de Privacidad Simplificado',
        url: '/media/attachments/2023/09/28/aviso-de-privacidad-simplificado.pdf',
        year: '2023',
        format: 'PDF',
      },
      {
        id: 'priv-5',
        title: 'Aviso de Privacidad Corto',
        url: '/media/attachments/2023/09/28/aviso-de-privacidad-corto.pdf',
        year: '2023',
        format: 'PDF',
      },
    ],
  },
  supportGallery: {
    title: 'Evidencia Fotográfica de Apoyos Sociales',
    subtitle:
      'Registro histórico de entregas de recursos y apoyos en especie a Instituciones de Asistencia Social y ciudadanía vulnerable en Zapotlán el Grande.',
    albums: [
      {
        id: 'alb-2022',
        year: '2022',
        title: 'Apoyos 2022',
        photoCount: 53,
        thumbUrl: '/official/albums/album-19.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2022',
        summary: 'Entrega de apoyos económicos e institucionales a asociaciones civiles e instituciones de asistencia social.',
      },
      {
        id: 'alb-2020',
        year: '2020',
        title: 'Apoyos 2020',
        photoCount: 24,
        thumbUrl: '/official/albums/album-13.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2020',
        summary: 'Jornadas de asistencia social y respaldo comunitario durante el ejercicio 2020.',
      },
      {
        id: 'alb-2019',
        year: '2019',
        title: 'Apoyos 2019',
        photoCount: 24,
        thumbUrl: '/official/albums/album-12.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2019',
        summary: 'Aportaciones a instituciones de beneficencia e integración social del municipio.',
      },
      {
        id: 'alb-2018',
        year: '2018',
        title: 'Apoyos 2018',
        photoCount: 90,
        thumbUrl: '/official/albums/album-11.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2018',
        summary: 'Memoria fotográfica de entregas a asociaciones civiles y programas de asistencia.',
      },
      {
        id: 'alb-2017',
        year: '2017',
        title: 'Apoyos 2017',
        photoCount: 324,
        thumbUrl: '/official/albums/album-10.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2017',
        summary: 'Cobertura anual de apoyos directos e institucionales en Zapotlán el Grande.',
      },
      {
        id: 'alb-2016',
        year: '2016',
        title: 'Apoyos 2016',
        photoCount: 390,
        thumbUrl: '/official/albums/album-9.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2016',
        summary: 'Acervo documental de entregas mensuales a instituciones que integran el OPD.',
      },
      {
        id: 'alb-2015',
        year: '2015',
        title: 'Apoyos 2015',
        photoCount: 144,
        thumbUrl: '/official/albums/album-8.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2015',
        summary: 'Distribución de recursos recaudados para el fortalecimiento de la asistencia social.',
      },
      {
        id: 'alb-2014',
        year: '2014',
        title: 'Apoyos 2014',
        photoCount: 152,
        thumbUrl: '/official/albums/album-7.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2014',
        summary: 'Actividades y entregas de participaciones sociales del ejercicio 2014.',
      },
      {
        id: 'alb-2013',
        year: '2013',
        title: 'Apoyos 2013',
        photoCount: 88,
        thumbUrl: '/official/albums/album-18.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/2013',
        summary: 'Registro fotográfico de beneficiarios e instituciones asistenciales en 2013.',
      },
      {
        id: 'alb-2012',
        year: '2012',
        title: 'Apoyos 2012',
        photoCount: 73,
        thumbUrl: '/official/albums/album-1.jpg',
        externalUrl: 'https://estacionometroszapotlan.org.mx/fotos-de-apoyos/apoyos-2012',
        summary: 'Inicio del archivo fotográfico digital de apoyos entregados por el OPD.',
      },
    ],
  },
  customSections: [
    {
      id: 'sec-cumplimiento-itei',
      targetPage: 'inicio',
      type: 'tarjetas',
      kicker: 'RENDICIÓN DE CUENTAS · ESTADO DE JALISCO',
      title: 'Compromiso de Transparencia y Destino Social',
      subtitle:
        'Cada moneda depositada en los estacionómetros de Zapotlán el Grande se transforma en apoyo directo para las familias e instituciones de asistencia social del municipio.',
      visible: true,
      items: [
        {
          id: 'cs-i-1',
          title: '70% a Instituciones de Asistencia Social',
          subtitle: 'Artículo 2 del Ordenamiento Jurídico',
          body: 'El 70% del ingreso neto se distribuye entre las Asociaciones Civiles e Instituciones de Asistencia Social que integran la Junta de Gobierno del OPD.',
          linkText: 'Ver Participaciones a Instituciones',
          linkUrl: '#rubro-11',
        },
        {
          id: 'cs-i-2',
          title: '30% al H. Ayuntamiento para Asistencia Social',
          subtitle: 'Aportación Municipal Mensual',
          body: 'El 30% restante se entrega mensualmente al H. Ayuntamiento de Zapotlán el Grande etiquetado exclusivamente para programas de Asistencia Social.',
          linkText: 'Ver Participaciones al Municipio',
          linkUrl: '#rubro-12',
        },
        {
          id: 'cs-i-3',
          title: 'Evaluación Permanente ante el ITEI y PNT',
          subtitle: 'Sujeto Obligado ID 13021 · Entidad 14',
          body: 'Cumplimiento integral del Artículo 8 de la LTAIPEJM con acceso libre a estados financieros, nóminas, pólizas de cheques y auditorías.',
          linkText: 'Explorar Artículo 8',
          linkUrl: '#transparencia',
        },
      ],
    },
  ],
  theme: {
    presetId: 'esmeralda_jalisco',
    primaryColor: '#065f46',
    accentColor: '#0284c7',
    canvasBg: '#f8fafc',
    surfaceBg: '#ffffff',
    darkMode: false,
    fontPairing: 'outfit_dmsans',
    density: 'estandar',
    borderStyle: 'suave',
    baseAssetDomain: 'https://estacionometroszapotlan.org.mx',
    showUtilityRibbon: true,
    showTariffCalculator: true,
    showSocialMandateBanner: true,
  },
};
