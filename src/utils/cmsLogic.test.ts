import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CMS_STATE } from '../data/initialCmsData';
import {
  calculateInfractionPayment,
  calculateParkingTime,
  filterArticulo8Fracciones,
  filterServiceRubros,
  getTransparencyStats,
  globalPortalSearch,
  mergeFraccionesPreservingUserDocs,
  resolveDocumentUrl,
} from './cmsLogic';

test('resolveDocumentUrl normalizes relative and legacy http URLs cleanly', () => {
  assert.equal(
    resolveDocumentUrl('/media/attachments/2026/02/09/presupuesto-2026.pdf', 'https://estacionometroszapotlan.org.mx'),
    'https://estacionometroszapotlan.org.mx/media/attachments/2026/02/09/presupuesto-2026.pdf'
  );
  assert.equal(
    resolveDocumentUrl(
      'http://estacionometroszapotlan.org.mx//images/transparencia/2.-ORDENAMIENTO/REFORMA.pdf',
      'https://estacionometroszapotlan.org.mx'
    ),
    'https://estacionometroszapotlan.org.mx/images/transparencia/2.-ORDENAMIENTO/REFORMA.pdf'
  );
  assert.equal(
    resolveDocumentUrl('https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n', 'https://estacionometroszapotlan.org.mx'),
    'https://gobiernos.info/index.php/s/eVmHG0bCqJnoz6n'
  );
});

test('calculateParkingTime computes exact minutes and formatted labels from accepted coins', () => {
  const res1 = calculateParkingTime({ 1: 1, 2: 2, 5: 1, 10: 0 }, 10);
  assert.equal(res1.totalMx, 10);
  assert.equal(res1.totalMinutes, 60);
  assert.equal(res1.formattedTime, '1 hora (60 min)');

  const res2 = calculateParkingTime({ 1: 1, 5: 1, 10: 1 }, 10);
  assert.equal(res2.totalMx, 16);
  assert.equal(res2.totalMinutes, 96);
  assert.equal(res2.formattedTime, '1 hora 36 min');
});

test('calculateInfractionPayment applies Clave I 70% and 50% discounts and no discount on Clave II-VII', () => {
  const claveI = INITIAL_CMS_STATE.services.infractions[0];
  const claveVI = INITIAL_CMS_STATE.services.infractions[5]; // 32 UMA

  const day3 = calculateInfractionPayment(claveI, 100, 3);
  assert.equal(day3.baseAmountMx, 200);
  assert.equal(day3.discountPercent, 70);
  assert.equal(day3.finalAmountMx, 60);

  const day8 = calculateInfractionPayment(claveI, 100, 8);
  assert.equal(day8.discountPercent, 50);
  assert.equal(day8.finalAmountMx, 100);

  const day12 = calculateInfractionPayment(claveI, 100, 12);
  assert.equal(day12.discountPercent, 0);
  assert.equal(day12.finalAmountMx, 200);

  const noDiscount = calculateInfractionPayment(claveVI, 100, 2);
  assert.equal(noDiscount.baseAmountMx, 3200);
  assert.equal(noDiscount.discountPercent, 0);
  assert.equal(noDiscount.finalAmountMx, 3200);
});

test('filterServiceRubros filters all 26 rubros by query, year, and format', () => {
  const all = filterServiceRubros(INITIAL_CMS_STATE.services.rubros, '', 'TODOS', 'TODOS');
  assert.equal(all.length, 26);

  const only2026 = filterServiceRubros(INITIAL_CMS_STATE.services.rubros, '', '2026', 'TODOS');
  assert.ok(only2026.length >= 3); // Servicio 2026, Organigrama 2026, Presupuesto 2026

  const contabilidad = filterServiceRubros(INITIAL_CMS_STATE.services.rubros, 'Manual de Contabilidad', 'TODOS', 'TODOS');
  assert.equal(contabilidad.length, 1);
  assert.equal(contabilidad[0].number, 26);
});

test('filterArticulo8Fracciones and getTransparencyStats validate complete migrated content', () => {
  const stats = getTransparencyStats(INITIAL_CMS_STATE);
  assert.equal(stats.totalRubros, 26);
  assert.ok(stats.totalRubroDocs >= 80);
  assert.ok(stats.totalArt8Docs >= 45);
  assert.equal(stats.totalPrivacyDocs, 5);
  assert.equal(stats.totalSupportPhotos, 1362);

  const filtered = filterArticulo8Fracciones(INITIAL_CMS_STATE.transparency.fracciones, 'Pólizas de cheques', 'TODAS');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].roman, 'V');
});

test('globalPortalSearch finds documents and services across Rubros, Articulo 8, and Tariffs', () => {
  const multas = globalPortalSearch(INITIAL_CMS_STATE, 'multa');
  assert.ok(multas.some((item) => item.category === 'TRAMITE' && item.anchor === 'tabulador-infracciones'));

  const presupuesto = globalPortalSearch(INITIAL_CMS_STATE, 'Presupuesto 2026');
  assert.ok(presupuesto.some((item) => item.category === 'RUBRO' && item.docUrl?.includes('presupuesto')));

  const cheques = globalPortalSearch(INITIAL_CMS_STATE, 'Pólizas de cheques');
  assert.ok(cheques.some((item) => item.category === 'ARTICULO_8'));
});

test('Article 8 Fracciones IV, V, and VI contain all individual statutory incisos, full descriptions, and preserved links', () => {
  const fracIV = INITIAL_CMS_STATE.transparency.fracciones.find((f) => f.roman === 'IV');
  assert.ok(fracIV);
  assert.equal(fracIV.incisos.length, 9); // a) through i)

  const fracV = INITIAL_CMS_STATE.transparency.fracciones.find((f) => f.roman === 'V');
  assert.ok(fracV);
  assert.equal(fracV.incisos.length, 27); // a) through z) including j), J), and ñ)

  const totalFracVDocs = fracV.incisos.reduce((sum, inc) => sum + inc.documents.length, 0);
  assert.equal(totalFracVDocs, 16);

  const incisoL = fracV.incisos.find((inc) => inc.letter === 'l)');
  assert.ok(incisoL?.responseText?.includes('18.- Además de los señalado en los numerales anteriores'));
  assert.ok(incisoL?.responseText?.includes('APOYOS ECONOMICOS O EN ESPECIE OTORGADOS A PERSONAS FISICAS'));
  assert.equal(incisoL?.documents.length, 1);

  const incisoO = fracV.incisos.find((inc) => inc.letter === 'o)');
  assert.ok(incisoO?.responseText?.includes('11.- El finiquito;'));

  const incisoP = fracV.incisos.find((inc) => inc.letter === 'p)');
  assert.ok(incisoP?.responseText?.includes('14.- El finiquito;'));

  const fracVI = INITIAL_CMS_STATE.transparency.fracciones.find((f) => f.roman === 'VI');
  assert.ok(fracVI);
  assert.equal(fracVI.incisos.length, 14); // a) through n)
});

test('mergeFraccionesPreservingUserDocs preserves user-added documents in Fraccion V Inciso a) while keeping all 27 statutory incisos', () => {
  const remoteFracciones = JSON.parse(JSON.stringify(INITIAL_CMS_STATE.transparency.fracciones));
  const remoteFracV = remoteFracciones.find((f: { roman: string }) => f.roman === 'V');
  const remoteIncA = remoteFracV.incisos.find((inc: { id: string }) => inc.id === 'f5-a');
  remoteIncA.documents.push({
    id: 'doc-1762580000000',
    title: 'Partidas Presupuesto Prueba Usuario 2026',
    url: 'https://gobiernos.info/index.php/s/prueba-inciso-a',
    year: '2026',
    format: 'PDF',
  });

  const merged = mergeFraccionesPreservingUserDocs(
    remoteFracciones,
    INITIAL_CMS_STATE.transparency.fracciones
  );
  const mergedFracV = merged.find((f) => f.roman === 'V');
  assert.ok(mergedFracV);
  assert.equal(mergedFracV.incisos.length, 27);

  const mergedIncA = mergedFracV.incisos.find((inc) => inc.id === 'f5-a');
  assert.ok(mergedIncA);
  assert.equal(mergedIncA.documents.length, 1);
  assert.equal(mergedIncA.documents[0].title, 'Partidas Presupuesto Prueba Usuario 2026');
  assert.ok(mergedIncA.responseText?.includes('Este inciso no aplica'));
});



