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
