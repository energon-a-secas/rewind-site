// ── Entry point ──────────────────────────────────────────────
// Import modules and initialize the app.
// Keep this file under 50 lines — it only wires things together.

import { state, loadSaved } from './state.js';
import { loadManifest, localAll } from './data.js';
import { render } from './render.js';
import { createStatus } from './neorgon-states.js';
import { bindEvents, applyHash } from './events.js';

async function init() {
  loadSaved(state);
  try {
    state.local = await localAll();
  } catch { /* IndexedDB unavailable (private mode) — browser captures off */ }
  const status = createStatus(document.getElementById('archiveStatus'), { region: document.getElementById('contentEl') });
  await status.run(async () => {
    state.manifest = await loadManifest();
    applyHash();
    render(state);
  }, { label: 'Opening the archive', failed: 'The archive could not be loaded' });
  bindEvents(state);
}

init();
