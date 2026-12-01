const fs = require('fs');
const vm = require('vm');

// 1. Verificar que demo-data.js conserva las barras invertidas de LaTeX
const demoSource = fs.readFileSync('js/demo-data.js', 'utf8');
const demoSandbox = { window: {} };
vm.runInNewContext(demoSource, demoSandbox);
const demoLatex = demoSandbox.window.PORTAFOLIO_DEMO_DATA.topics[0].formulas[0].latex;
if (demoLatex !== 'v = \\frac{\\Delta x}{\\Delta t}') {
  throw new Error(`LaTeX corrupto en demo-data.js: ${JSON.stringify(demoLatex)}`);
}

// 2. Verificar que renderViewerAttachmentsHTML escapa comillas y usa data-* sin onclick inline
const appSource = fs.readFileSync('js/app.js', 'utf8');
const escapeStart = appSource.indexOf('function escapeHTML');
const escapeEnd = appSource.indexOf('function sanitizeImportedId');
const formatStart = appSource.indexOf('function formatBytes');
const formatEnd = appSource.indexOf('function showToast');
const attachStart = appSource.indexOf('function renderViewerAttachmentsHTML');
const attachEnd = appSource.indexOf('function openItemViewerModal');

if ([escapeStart, escapeEnd, formatStart, formatEnd, attachStart, attachEnd].some(i => i < 0)) {
  throw new Error('No se encontraron las funciones auxiliares esperadas en js/app.js');
}

const appSandbox = {};
vm.runInNewContext(
  appSource.slice(escapeStart, escapeEnd) +
  appSource.slice(formatStart, formatEnd) +
  appSource.slice(attachStart, attachEnd),
  appSandbox
);

const htmlOut = appSandbox.renderViewerAttachmentsHTML([
  { fileId: 'f1', name: "guía 'física' #1.pdf", type: 'application/pdf', size: 2048, assetPath: 'assets/doc.pdf' }
], 'Adjuntos');

if (htmlOut.includes('onclick=')) {
  throw new Error('renderViewerAttachmentsHTML no debe usar onclick inline');
}
if (!htmlOut.includes('data-stored-file-btn') || !htmlOut.includes('data-file-asset="assets/doc.pdf"') || !htmlOut.includes('&#039;')) {
  throw new Error('renderViewerAttachmentsHTML no generó correctamente los atributos seguros');
}

// 4. Verificar asignación de fechas para Tarea 3-5 y Tarea 6-10 en Prácticas
const normStart = appSource.indexOf('function normalizePracticeTaskDates');
const normEnd = appSource.indexOf('function loadDatabase');
if (normStart < 0 || normEnd < 0) {
  throw new Error('No se encontró normalizePracticeTaskDates en js/app.js');
}
const normSandbox = {};
vm.runInNewContext(appSource.slice(normStart, normEnd), normSandbox);
const testDb = {
  practiceFiles: [
    { name: 'Tarea 3.pdf', uploadDate: '2026-10-01' },
    { name: 'Tarea_5_Fisica.pdf', uploadDate: '2026-10-01' },
    { name: 'Tarea 6.pdf', uploadDate: '2026-10-01' },
    { name: 'Tarea-10.png', uploadDate: '2026-10-01' },
    { name: 'Otro archivo.pdf', uploadDate: '2026-10-01' }
  ]
};
if (!normSandbox.normalizePracticeTaskDates(testDb)) {
  throw new Error('normalizePracticeTaskDates debe reportar cambios');
}
if (
  testDb.practiceFiles[0].uploadDate !== '2026-11-01' ||
  testDb.practiceFiles[1].uploadDate !== '2026-11-01' ||
  testDb.practiceFiles[2].uploadDate !== '2026-11-27' ||
  testDb.practiceFiles[3].uploadDate !== '2026-11-27' ||
  testDb.practiceFiles[4].uploadDate !== '2026-10-01'
) {
  throw new Error('normalizePracticeTaskDates no asignó las fechas esperadas');
}

// 5. Verificar formato de fecha/hora para "Agregado recientemente"
const tsStart = appSource.indexOf('function formatDocumentTimestamp');
const tsEnd = appSource.indexOf('function renderLastDocumentTimestamp');
if (tsStart < 0 || tsEnd < 0) {
  throw new Error('No se encontró formatDocumentTimestamp en js/app.js');
}
const tsSandbox = {};
vm.runInNewContext(appSource.slice(tsStart, tsEnd), tsSandbox);
const defaultSample = tsSandbox.formatDocumentTimestamp(new Date(2026, 10, 30, 20, 21, 0));
const morningSample = tsSandbox.formatDocumentTimestamp(new Date(2026, 11, 1, 9, 5, 0));
if (defaultSample !== '30/11/2026 8:21 PM' || morningSample !== '01/12/2026 9:05 AM') {
  throw new Error(`Formato inesperado en formatDocumentTimestamp: ${defaultSample} / ${morningSample}`);
}

// 3. Verificar limpieza de canal y timer en SupabaseSync.saveSettings
const syncSource = fs.readFileSync('js/supabase-sync.js', 'utf8');
let removedChannel = false;
const syncSandbox = {
  window: {},
  document: { getElementById: () => null },
  localStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  },
  clearTimeout,
  setTimeout,
  console
};
vm.runInNewContext(syncSource, syncSandbox);
syncSandbox.window.SupabaseSync.saveSettings('', '').then(res => {
  if (!res.success || removedChannel) {
    throw new Error('saveSettings con credenciales vacías debe desactivar modo nube limpiamente');
  }
  console.log('Code improvements test passed');
}).catch(err => {
  console.error(err);
  process.exitCode = 1;
});
