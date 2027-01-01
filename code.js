/* =========================================================================
   9. PALESTRA DEGLI OBIETTIVI (12 AREE INTERATTIVE CON GENERAZIONE RANDOM)
========================================================================= */

/* Funzioni di supporto per la Palestra */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

window.LUMI_MESSAGES = window.LUMI_MESSAGES || {};
LUMI_MESSAGES.palestra = 'Scegli un obiettivo e alleniamoci insieme!';

const PALESTRA_KEYS = [
  'prec-succ',
  'corpo',
  'posto',
  'retta',
  'euro',
  'cifre',
  'frazioni',
  'geometria',
  'resto',
  'doppi',
  'righello',
  'tempo',
  'tangram',
  'costruzioni',
  'frecce'

];

const PALESTRA_TITLES = {
  'prec-succ': 'Precedente e successivo',
  corpo: 'Stima e raggruppa',
  posto: 'Al posto giusto',
  retta: 'Completa la retta',
  euro: "Il mercatino dell'euro",
  costruzioni: 'Costruzioni impossibili',
  cifre: 'Cifre e sequenze',
  frazioni: 'Metà e frazioni',
  geometria: 'Poligoni da costruire',
  resto: 'Raggruppa e pareggia',
  doppi: 'Doppi e relazioni',
  righello: 'Righello e perimetri',
  tempo: 'Orologi e altezze',
  tangram: 'Tangram e rotazioni',
  bottega: 'Bottega e assemblaggio',
  sartoria: 'Proporzioni curiose',
  indovinelli: 'Indovinelli matematici',
  caso: 'Laboratorio del caso',
  caccia: 'Caccia al numero',
  frecce: 'Frecce e relazioni',
  statistica: 'Statistica e grafici',

};

let palestraArea = 'corpo';

/* Passa dalla Home alla singola attività a tutto schermo */
function openActivityFullscreen(area, title) {
  const homeView = document.getElementById('home-view');
  const focusView = document.getElementById('activity-focus-view');
  const titleEl = document.getElementById('focus-activity-title');

  if (homeView) homeView.classList.add('hidden');
  if (focusView) focusView.classList.remove('hidden');
  if (titleEl) titleEl.textContent = title || PALESTRA_TITLES[area] || 'Attività';

  openPalestraArea(area, true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Apre una specifica area della Palestra */
function openPalestraArea(area, fromAutoStart = false) {
  palestraArea = area;

  // Se l'utente clicca un pulsante, nasconde la Home e mostra la vista a tutto schermo
  if (!fromAutoStart) {
    const homeView = document.getElementById('home-view');
    const focusView = document.getElementById('activity-focus-view');
    const titleEl = document.getElementById('focus-activity-title');

    if (homeView) homeView.classList.add('hidden');
    if (focusView) focusView.classList.remove('hidden');
    if (titleEl) titleEl.textContent = PALESTRA_TITLES[area] || 'Attività';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const PALESTRA_BTN_COLORS = {
   'prec-succ': 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100',

    corpo: 'border-blue-200 bg-blue-50 text-blue-900 hover:bg-blue-100',
    posto: 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100',
    retta: 'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100',
    euro: 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100',
    cifre: 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100',
    frazioni: 'border-orange-200 bg-orange-50 text-orange-900 hover:bg-orange-100',
    geometria: 'border-purple-200 bg-purple-50 text-purple-900 hover:bg-purple-100',
    resto: 'border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100',
    doppi: 'border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100',
    righello: 'border-cyan-200 bg-cyan-50 text-cyan-900 hover:bg-cyan-100',
    tempo: 'border-violet-200 bg-violet-50 text-violet-900 hover:bg-violet-100',
    tangram: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900 hover:bg-fuchsia-100',
    bottega: 'border-lime-200 bg-lime-50 text-lime-900 hover:bg-lime-100',
    sartoria: 'border-pink-200 bg-pink-50 text-pink-900 hover:bg-pink-100',
    indovinelli: 'border-yellow-200 bg-yellow-50 text-yellow-900 hover:bg-yellow-100',
    caso: 'border-stone-300 bg-stone-100 text-stone-900 hover:bg-stone-200',
    caccia: 'border-slate-300 bg-slate-100 text-slate-900 hover:bg-slate-200',
    costruzioni: 'border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100',
    frecce: 'border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100',
    statistica: 'border-cyan-200 bg-cyan-50 text-cyan-900 hover:bg-cyan-100',


  };

  document.querySelectorAll('.palestra-sub-btn').forEach((btn, idx) => {
    const key = btn.dataset.area || PALESTRA_KEYS[idx];
    const active = key === area;
    const base = 'palestra-sub-btn w-full h-full min-h-[56px] rounded-xl border-2 p-3 text-center font-bold text-xs sm:text-sm cursor-pointer transition shadow-xs';

    btn.className = active
      ? `${base} border-[#102a43] bg-[#102a43] text-white`
      : `${base} ${PALESTRA_BTN_COLORS[key] || 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`;
  });

  // Carica il gioco corrispondente dentro #palestra-content
    if (area === 'prec-succ') {
    renderPalestraPrecSucc();
    return;
  }
  
  else if (area === 'corpo') renderPalestraCorpo();
  else if (area === 'posto') renderPalestraPosto();
  else if (area === 'retta') renderPalestraRetta();
  else if (area === 'euro') renderPalestraEuro();
  else if (area === 'cifre') renderPalestraCifre();
  else if (area === 'frazioni') renderPalestraFrazioni();
  else if (area === 'geometria') renderPalestraGeometria();
  else if (area === 'resto') renderPalestraResto();
  else if (area === 'doppi') renderPalestraDoppi();
  else if (area === 'righello') renderPalestraRighello();
  else if (area === 'tempo') renderPalestraTempo();
  else if (area === 'tangram') renderPalestraTangram();
  else if (area === 'bottega') renderPalestraBottega();
  else if (area === 'sartoria') renderPalestraSartoria();
  else if (area === 'indovinelli') renderPalestraIndovinelli();
  else if (area === 'caso') renderPalestraCaso();
  else if (area === 'caccia') renderPalestraCaccia();
  else if (area === 'costruzioni') renderPalestraCostruzioni();
  else if (area === 'frecce') renderPalestraFrecce();
  else if (area === 'statistica') renderPalestraStatistica();


}
/* Torna alla Home mostrando di nuovo tutto */
function backToHome() {
  const homeView = document.getElementById('home-view');
  const focusView = document.getElementById('activity-focus-view');

  if (focusView) focusView.classList.add('hidden');
  if (homeView) homeView.classList.remove('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.openActivityFullscreen = openActivityFullscreen;
window.openPalestraArea = openPalestraArea;
window.backToHome = backToHome;

/* =========================================================================
   AREA 1: Stima visiva (raggruppando per 10 in 2 file da 5)
========================================================================= */

let palestraCorpoMax = 48;

function renderPalestraCorpo() {
  const box = document.getElementById('palestra-content');
  const t1 = Math.max(2, Math.round(palestraCorpoMax / 3));
  const t2 = Math.max(t1 + 1, Math.round((palestraCorpoMax * 2) / 3));
  const total = randInt(1, palestraCorpoMax);
  const emojis = shuffleArray(
    Array.from({ length: total }, () => pickRandom(['🪨', '🔵', '🔴']))
  );
  const rangeAns = total < t1 ? 'low' : total <= t2 ? 'mid' : 'high';

  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">
          Quanti tappi e sassi vedi...senza contare?
        </h3>
        <div class="flex flex-wrap items-center gap-2">
          <div class="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
            <label for="corpo-max-input" class="text-xs font-bold text-slate-600">Max:</label>
            <input id="corpo-max-input" type="number" min="5" max="200" value="${palestraCorpoMax}"
              class="w-16 px-1.5 py-0.5 text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500" />
            <button type="button" id="corpo-set-max-btn"
              class="px-2.5 py-1 rounded-lg bg-[#102a43] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition">
              Imposta max
            </button>
          </div>
          <button type="button" id="corpo-new-btn"
            class="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold shadow-xs cursor-pointer transition">
            🔄 Nuovo mucchio
          </button>
        </div>
      </div>

      <div id="corpo-items-stage"
        class="min-h-[120px] rounded-2xl border border-slate-200 bg-slate-50/40 p-5 flex flex-wrap items-center justify-center gap-4">
        <div class="flex flex-wrap items-center justify-center gap-2 text-2xl sm:text-3xl leading-none">
          ${emojis.map((e) => `<span class="inline-block select-none">${e}</span>`).join('')}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2.5">
        <button type="button" data-ans="low" class="corpo-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm cursor-pointer transition">
          Meno di ${t1}
        </button>
        <button type="button" data-ans="mid" class="corpo-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm cursor-pointer transition">
          Tra ${t1} e ${t2}
        </button>
        <button type="button" data-ans="high" class="corpo-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm cursor-pointer transition">
          Più di ${t2}
        </button>
        <button type="button" id="corpo-group-btn"
          class="px-5 py-2 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm shadow-sm cursor-pointer transition">
          Raggruppa per 10
        </button>
      </div>

      <div id="corpo-feedback" class="hidden text-center text-sm font-bold px-4 py-2 rounded-xl"></div>
    </div>
  `;

  document.getElementById('corpo-new-btn').onclick = () => renderPalestraCorpo();
  document.getElementById('corpo-set-max-btn').onclick = () => {
    const val = parseInt(document.getElementById('corpo-max-input').value, 10);
    if (!isNaN(val) && val >= 5 && val <= 200) {
      palestraCorpoMax = val;
      renderPalestraCorpo();
    }
  };

  box.querySelectorAll('.corpo-ans-btn').forEach((btn) => {
    btn.onclick = () => {
      const fb = document.getElementById('corpo-feedback');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-amber-50', 'text-amber-800');
      if (btn.dataset.ans === rangeAns) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Ci sono in tutto ${total} elementi.`;
      } else {
        fb.classList.add('bg-amber-50', 'text-amber-800');
        fb.textContent = `Riprova! Usa "Raggruppa per 10" per contare meglio.`;
      }
    };
  });

  document.getElementById('corpo-group-btn').onclick = () => {
    const stage = document.getElementById('corpo-items-stage');
    const decine = Math.floor(total / 10);
    const unita = total % 10;
    let html = '';
    for (let i = 0; i < decine; i++) {
      const slice = emojis.slice(i * 10, i * 10 + 10);
      html += `
        <div class="inline-flex flex-col items-center rounded-2xl border-2 border-red-400 bg-red-50/70 px-3.5 py-2.5">
          <div class="grid grid-cols-5 gap-1.5 text-2xl leading-none justify-items-center">
            ${slice.map((e) => `<span class="inline-block select-none">${e}</span>`).join('')}
          </div>
          <span class="mt-2 text-xs font-extrabold text-red-700">1 da (10)</span>
        </div>`;
    }
    if (unita > 0) {
      const rest = emojis.slice(decine * 10);
      html += `
        <div class="inline-flex flex-wrap items-center gap-1.5 text-2xl leading-none pl-1">
          ${rest.map((e) => `<span class="inline-block select-none">${e}</span>`).join('')}
        </div>`;
    }
    stage.innerHTML = html;
  };
}

function checkStima(expected, given, total) {
  const fb = document.getElementById('stima-feedback');
  if (!fb) return;
  fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-amber-100', 'text-amber-900');
  if (expected === given) {
    fb.classList.add('bg-emerald-100', 'text-emerald-900');
    fb.textContent = `Ottima stima! Sono esattamente ${total}. Clicca "Raggruppa per 10" per verificarlo.`;
  } else {
    fb.classList.add('bg-amber-100', 'text-amber-900');
    fb.textContent = `Quasi! Clicca "Raggruppa per 10" per contarli con precisione (${total}).`;
  }
}

function groupStima(total, size) {
  const dots = document.getElementById('stima-dots');
  if (!dots) return;
  const groups = Math.floor(total / size);
  const rem = total % size;
  let html = '';
  for (let i = 0; i < groups; i++) {
    html += `<div class="p-2 rounded-xl border-2 border-red-400 bg-red-50 flex flex-wrap gap-1 max-w-[140px] justify-center">${'🔵'.repeat(size)}<span class="w-full text-center text-[11px] font-black text-red-700">1 da (${size})</span></div>`;
  }
  if (rem > 0) {
    html += `<div class="p-2 rounded-xl border-2 border-blue-400 bg-blue-50 flex flex-wrap gap-1 justify-center">${'🔴'.repeat(rem)}<span class="w-full text-center text-[11px] font-black text-blue-700">${rem} u</span></div>`;
  }
  dots.innerHTML = html;
}

/* =========================================================================
   AREA 2: Dove abita il numero? (da 50 a 150 con 3 piani e linea dei numeri)
========================================================================= */
function renderPalestraPosto() {
  const box = document.getElementById('palestra-content');
  const num = randInt(50, 150);
  const correctStart = Math.floor((num - 1) / 10) * 10 + 1;
  const correctEnd = correctStart + 9;
  let offset = pickRandom([-2, -1, 0]);
  if (correctStart + offset * 10 < 41) offset = 0;
  else if (correctStart + (offset + 2) * 10 > 141) offset = -2;

  const ranges = [0, 1, 2].map((i) => {
    const start = correctStart + (offset + i) * 10;
    return { start, end: start + 9, label: `${start}–${start + 9}`, isCorrect: start === correctStart };
  });

  box.innerHTML = `
    <div class="space-y-5 text-center">
      <div class="space-y-1.5">
        <h3 class="text-lg font-extrabold text-slate-900">Dove abita il numero?</h3>
        <p class="text-sm text-slate-600">In quale piano abita questo numero?</p>
      </div>
      <div class="flex justify-center">
        <div class="inline-flex items-center justify-center min-w-[110px] px-6 py-4 rounded-2xl border-2 border-amber-400 bg-white text-slate-900 font-black text-4xl shadow-xs select-none">
          ${num}
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3">
        ${ranges.map((r) => `
          <button type="button" data-correct="${r.isCorrect}"
            class="posto-range-btn min-w-[130px] px-6 py-3.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-lg transition cursor-pointer shadow-xs">
            ${r.label}
          </button>`).join('')}
      </div>
      <div id="posto-feedback" class="hidden text-center text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <button type="button" id="posto-new-btn"
          class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition">
          🔄 Altro numero
        </button>
        <button type="button" id="posto-help-line-btn"
          class="px-4 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold text-sm cursor-pointer transition">
          Aiuto: linea dei numeri
        </button>
      </div>

      <!-- Linea dei numeri di aiuto (nascosta di default) -->
      <div id="posto-numberline-box"
        class="hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2 text-left">
        <div class="text-xs font-extrabold text-slate-700 text-center">
          Aiuto con la linea dei numeri
        </div>
        <div class="overflow-x-auto bg-white rounded-xl border border-slate-200 p-2 pb-4">
          <svg id="posto-numberline-svg" viewBox="0 0 700 135"
            class="w-full min-w-[480px] h-auto select-none"></svg>
        </div>
      </div>
    </div>
  `;

  const renderPostoNumberLine = () => {
    const svgEl = document.getElementById('posto-numberline-svg');
    if (!svgEl) return;

    const minVal = ranges[0].start - 1;
    const maxVal = ranges[2].end;
    const startX = 45;
    const endX = 655;
    const lineY = 78;
    const totalSpan = maxVal - minVal;
    const getX = (v) => startX + ((v - minVal) / totalSpan) * (endX - startX);

    let ticksSvg = '';

    ranges.forEach((r) => {
      const x1 = getX(r.start - 1);
      const x2 = getX(r.end);
      const midX = (x1 + x2) / 2;
      ticksSvg += `
        <rect x="${x1 + 2}" y="${lineY - 4}" width="${x2 - x1 - 4}" height="8" rx="4" fill="#e2e8f0" />
        <text x="${midX}" y="${lineY + 52}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">${r.label}</text>
      `;
    });

    for (let v = minVal; v <= maxVal; v++) {
      const x = getX(v);
      const isTen = v % 10 === 0;
      const isFive = v % 5 === 0 && !isTen;
      const isCurr = v === num;

      if (isTen) {
        ticksSvg += `
          <line x1="${x}" y1="${lineY - 13}" x2="${x}" y2="${lineY + 13}" stroke="#334155" stroke-width="3" />
          <text x="${x}" y="${lineY + 34}" text-anchor="middle" font-size="13" font-weight="800" fill="#102a43">${v}</text>
        `;
      } else {
        ticksSvg += `
          <line x1="${x}" y1="${lineY - (isFive ? 9 : 6)}" x2="${x}" y2="${lineY + (isFive ? 9 : 6)}"
                stroke="${isCurr ? '#b45309' : '#94a3b8'}" stroke-width="${isCurr ? 2.5 : 1.5}" />
          <text x="${x}" y="${lineY + 24}" text-anchor="middle"
                font-size="${isFive ? 9.5 : 8.5}" font-weight="${isCurr ? '800' : (isFive ? '700' : '500')}"
                fill="${isCurr ? '#b45309' : '#64748b'}">${v}</text>
        `;
      }
    }

    const currX = getX(num);
    svgEl.innerHTML = `
      <line x1="20" y1="${lineY}" x2="680" y2="${lineY}" stroke="#334155" stroke-width="3" stroke-linecap="round" />
      <polygon points="688,${lineY} 676,${lineY - 6} 676,${lineY + 6}" fill="#334155" />
      <polygon points="12,${lineY} 24,${lineY - 6} 24,${lineY + 6}" fill="#334155" />
      ${ticksSvg}
      <circle cx="${currX}" cy="${lineY}" r="6.5" fill="#d97706" />
      <text x="${currX}" y="${lineY - 22}" text-anchor="middle" font-size="18" font-weight="800" fill="#b45309">${num}</text>
    `;
  };

  const fb = document.getElementById('posto-feedback');
  box.querySelectorAll('.posto-range-btn').forEach((btn) => {
    btn.onclick = () => {
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (btn.dataset.correct === 'true') {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Il numero ${num} abita nel piano ${correctStart}–${correctEnd}.`;
        btn.classList.remove('border-slate-200', 'bg-white');
        btn.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900');
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Osserva bene la decina e le unità del numero ${num}.`;
      }
    };
  });

  const helpBtn = document.getElementById('posto-help-line-btn');
  const lineBox = document.getElementById('posto-numberline-box');
  if (helpBtn && lineBox) {
    helpBtn.onclick = () => {
      const isHidden = lineBox.classList.toggle('hidden');
      helpBtn.textContent = isHidden ? 'Aiuto: linea dei numeri' : 'Nascondi linea dei numeri';
      if (!isHidden) renderPostoNumberLine();
    };
  }

  const newBtn = document.getElementById('posto-new-btn');
  if (newBtn) {
    newBtn.onclick = () => renderPalestraPosto();
  }
}

/* =========================================================================
   AREA 3: La retta dei numeri con sequenze personalizzate
========================================================================= */
const RETTA_STEPS = [2, 3, 4, 5, 6, 10, 20];
let palestraRettaSelectedStep = 'random';

function renderPalestraRetta() {
  const box = document.getElementById('palestra-content');
  const step = palestraRettaSelectedStep === 'random' ? pickRandom(RETTA_STEPS) : Number(palestraRettaSelectedStep);
  const maxMultiplier = step >= 15 ? 4 : step >= 8 ? 6 : 10;
  const start = randInt(0, maxMultiplier) * step;
  const mid = start + step;
  const end = start + step * 2;

  box.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h3 class="text-lg font-extrabold text-slate-900">Il cartellino mancante a metà strada</h3>
        <div class="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
          <label for="retta-step-select" class="text-xs font-bold text-slate-600">Sequenza del:</label>
          <select id="retta-step-select" class="text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer">
            <option value="random" ${palestraRettaSelectedStep === 'random' ? 'selected' : ''}>Casuale</option>
            ${RETTA_STEPS.map((s) => `<option value="${s}" ${Number(palestraRettaSelectedStep) === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-slate-50/40 p-6 sm:p-8">
        <div class="flex items-center justify-center gap-3 sm:gap-6">
          <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#102a43] text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-sm select-none">${start}</div>
          <div class="flex-1 h-1.5 bg-slate-300 rounded-full max-w-[140px]"></div>
          <input id="retta-mid-input" type="number" placeholder="?" aria-label="Numero mancante a metà strada"
            class="w-20 h-16 sm:w-24 sm:h-20 text-center rounded-2xl border-2 border-amber-400 bg-amber-50/40 text-slate-900 font-black text-2xl sm:text-3xl focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition" />
          <div class="flex-1 h-1.5 bg-slate-300 rounded-full max-w-[140px]"></div>
          <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#102a43] text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-sm select-none">${end}</div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3">
        <button type="button" id="retta-check-btn" class="px-6 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm shadow-sm cursor-pointer transition">Verifica</button>
        <button type="button" id="retta-new-btn" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm shadow-xs cursor-pointer transition">🔄 Nuova retta</button>
        <button type="button" id="retta-help-line-btn" class="px-4 py-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold text-sm cursor-pointer transition">Aiuto: linea dei numeri</button>
      </div>

      <div id="retta-feedback" class="hidden text-center text-sm font-bold px-4 py-2.5 rounded-xl"></div>

      <!-- Linea dei numeri di aiuto (nascosta di default) -->
      <div id="retta-numberline-box"
        class="hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-700 text-center">
          Aiuto con la linea dei numeri
        </div>
        <div class="overflow-x-auto bg-white rounded-xl border border-slate-200 p-2 pb-4">
          <svg id="retta-numberline-svg" viewBox="0 0 700 135"
            class="w-full min-w-[480px] h-auto select-none"></svg>
        </div>
      </div>
    </div>
  `;

  const renderRettaNumberLine = () => {
    const svgEl = document.getElementById('retta-numberline-svg');
    if (!svgEl) return;

    const totalSpan = end - start;
    const startX = 50;
    const endX = 650;
    const lineY = 78;
    const getX = (v) => startX + ((v - start) / totalSpan) * (endX - startX);

    // Per salti molto grandi (es. 20, dove ci sono 40 numeri) mostriamo i numeri ogni 2 tacche per non sovrapporli
    const showAllLabels = totalSpan <= 24;

    let ticksSvg = '';
    for (let v = start; v <= end; v++) {
      const x = getX(v);
      const isSeqEnd = v === start || v === end;
      const isMid = v === mid;
      const showLabel = showAllLabels || isSeqEnd || isMid || v % 2 === 0;

      if (isSeqEnd) {
        ticksSvg += `
          <line x1="${x}" y1="${lineY - 13}" x2="${x}" y2="${lineY + 13}" stroke="#0284c7" stroke-width="3.5" />
          <circle cx="${x}" cy="${lineY}" r="5" fill="#0284c7" />
          <text x="${x}" y="${lineY + 34}" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">${v}</text>
        `;
      } else if (isMid) {
        ticksSvg += `
          <line x1="${x}" y1="${lineY - 13}" x2="${x}" y2="${lineY + 13}" stroke="#d97706" stroke-width="3.5" />
          <circle cx="${x}" cy="${lineY}" r="6" fill="#f59e0b" />
          <text x="${x}" y="${lineY - 20}" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">?</text>
          <text x="${x}" y="${lineY + 34}" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">?</text>
        `;
      } else {
        ticksSvg += `
          <line x1="${x}" y1="${lineY - 6}" x2="${x}" y2="${lineY + 6}" stroke="#94a3b8" stroke-width="1.5" />
          ${showLabel ? `
            <text x="${x}" y="${lineY + 24}" text-anchor="middle" font-size="${totalSpan <= 14 ? 10 : 8.5}" font-weight="600" fill="#64748b">${v}</text>
          ` : ''}
        `;
      }
    }

    svgEl.innerHTML = `
      <line x1="25" y1="${lineY}" x2="675" y2="${lineY}" stroke="#334155" stroke-width="3" stroke-linecap="round" />
      <polygon points="683,${lineY} 671,${lineY - 6} 671,${lineY + 6}" fill="#334155" />
      <polygon points="17,${lineY} 29,${lineY - 6} 29,${lineY + 6}" fill="#334155" />
      ${ticksSvg}
    `;
  };

  document.getElementById('retta-step-select').onchange = (e) => {
    palestraRettaSelectedStep = e.target.value;
    renderPalestraRetta();
  };
  document.getElementById('retta-new-btn').onclick = () => renderPalestraRetta();

  const helpBtn = document.getElementById('retta-help-line-btn');
  const lineBox = document.getElementById('retta-numberline-box');
  if (helpBtn && lineBox) {
    helpBtn.onclick = () => {
      const isHidden = lineBox.classList.toggle('hidden');
      helpBtn.textContent = isHidden ? 'Aiuto: linea dei numeri' : 'Nascondi linea dei numeri';
      if (!isHidden) renderRettaNumberLine();
    };
  }

  const checkAnswer = () => {
    const val = parseInt(document.getElementById('retta-mid-input').value, 10);
    const fb = document.getElementById('retta-feedback');
    fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-amber-50', 'text-amber-800', 'bg-red-50', 'text-red-800');
    if (isNaN(val)) {
      fb.classList.add('bg-amber-50', 'text-amber-800');
      fb.textContent = 'Scrivi un numero nella casella gialla!';
    } else if (val === mid) {
      fb.classList.add('bg-emerald-50', 'text-emerald-800');
      fb.textContent = `Esatto! La sequenza va di ${step} in ${step}: ${start} → ${mid} → ${end}.`;
    } else {
      fb.classList.add('bg-red-50', 'text-red-800');
      fb.textContent = `Riprova! Tra ${start} e ${end} c'è una distanza totale di ${step * 2}, quindi il salto giusto è di ${step}.`;
    }
  };
  document.getElementById('retta-check-btn').onclick = checkAnswer;
  document.getElementById('retta-mid-input').onkeydown = (e) => { if (e.key === 'Enter') checkAnswer(); };
}


/* =========================================================================
   AREA 4: Mercato dell'Euro
========================================================================= */
function renderMoneyTokens(amount) {
  const bills = [50, 20, 10, 5];
  const coins = [2, 1];
  let rest = Math.max(0, Math.round(Number(amount) || 0));
  const tokens = [];
  bills.forEach((b) => {
    while (rest >= b) {
      tokens.push(`<span class="inline-flex items-center justify-center px-3 py-1.5 rounded-lg border-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-extrabold text-sm shadow-xs select-none">${b} €</span>`);
      rest -= b;
    }
  });
  coins.forEach((c) => {
    while (rest >= c) {
      tokens.push(`<span class="inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-amber-500 bg-amber-50 text-amber-800 font-extrabold text-sm shadow-xs select-none">${c} €</span>`);
      rest -= c;
    }
  });
  return tokens.join('');
}

function renderPalestraEuro() {
  const box = document.getElementById('palestra-content');
  const catalog = [
    { name: 'Zaino', emoji: '🎒', min: 15, max: 30 },
    { name: 'Penna', emoji: '🖊️', min: 1, max: 4 },
    { name: 'Gomma', emoji: '🧼', min: 1, max: 3 },
    { name: 'Diario', emoji: '📓', min: 8, max: 16 },
    { name: 'Matita', emoji: '✏️', min: 1, max: 2 },
    { name: 'Quaderno', emoji: '📒', min: 2, max: 5 },
    { name: 'Colla', emoji: '🧴', min: 2, max: 5 },
    { name: 'Forbici', emoji: '✂️', min: 3, max: 7 },
    { name: 'Libro', emoji: '📚', min: 8, max: 18 },
  ];
  const items = shuffleArray(catalog).slice(0, 3).map((item, idx) => ({
    id: idx, name: item.name, emoji: item.emoji, price: randInt(item.min, item.max),
  }));
  const prices = items.map((i) => i.price);
  const minPrice = Math.min(...prices);
  const totalAll = prices.reduce((sum, p) => sum + p, 0);
  const scenario = pickRandom(['zero', 'one', 'two', 'all']);
  let wallet = 0;
  if (scenario === 'zero') wallet = Math.max(0, minPrice - randInt(1, Math.max(1, minPrice)));
  else if (scenario === 'one') {
    const s = [...prices].sort((a, b) => a - b);
    wallet = randInt(s[0], Math.max(s[0], Math.min(totalAll - 1, s[0] + s[1] - 1)));
  } else if (scenario === 'two') {
    const s = [...prices].sort((a, b) => a - b);
    wallet = randInt(s[0] + s[1], Math.max(s[0] + s[1], totalAll - 1));
  } else wallet = totalAll + randInt(0, 10);

  let selectedIds = new Set();
  let selectedNone = false;
  let showWalletTotal = false;

  box.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-lg font-extrabold text-slate-900">Cosa puoi acquistare?</h3>
          <p class="text-sm text-slate-600 mt-0.5">Osserva il portamonete e clicca sugli oggetti che puoi comprare insieme (oppure su <strong>Nessuno</strong>).</p>
        </div>
        <button type="button" id="euro-new-btn" class="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold shadow-xs cursor-pointer transition">🔄 Nuovo esercizio</button>
      </div>
      <div class="rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-4 flex flex-col items-center gap-2.5">
        <div class="flex flex-wrap items-center justify-center gap-3 text-sm font-extrabold text-emerald-900">
          <span>👛 Nel tuo portamonete hai: <span id="euro-wallet-total" class="text-xl ml-1">? €</span></span>
          <button type="button" id="euro-toggle-total-btn" class="px-3 py-1 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold shadow-xs cursor-pointer transition">Mostra totale</button>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">${renderMoneyTokens(wallet)}</div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        ${items.map((item) => `
          <button type="button" data-item-id="${item.id}" class="euro-item-btn rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 p-4 flex flex-col items-center justify-between gap-3 transition cursor-pointer shadow-xs">
            <div class="text-5xl leading-none select-none">${item.emoji}</div>
            <div class="text-base font-extrabold text-slate-900">${item.name}</div>
            <div class="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-black text-sm">🏷️ ${item.price} €</div>
          </button>`).join('')}
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <button type="button" id="euro-none-btn" class="px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm cursor-pointer transition">🚫 Nessuno</button>
        <button type="button" id="euro-check-btn" class="px-6 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm shadow-sm cursor-pointer transition">Verifica acquisto</button>
      </div>
      <div id="euro-feedback" class="hidden text-center text-sm font-bold px-4 py-2.5 rounded-xl"></div>
    </div>
  `;

  const noneBtn = document.getElementById('euro-none-btn');
  const itemBtns = box.querySelectorAll('.euro-item-btn');
  const fb = document.getElementById('euro-feedback');
  const updateSelectionUI = () => {
    itemBtns.forEach((btn) => {
      const sel = selectedIds.has(Number(btn.dataset.itemId));
      btn.className = sel
        ? 'euro-item-btn rounded-2xl border-2 border-[#102a43] bg-blue-50 p-4 flex flex-col items-center justify-between gap-3 transition cursor-pointer shadow-sm ring-2 ring-blue-200'
        : 'euro-item-btn rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 p-4 flex flex-col items-center justify-between gap-3 transition cursor-pointer shadow-xs';
    });
    noneBtn.className = selectedNone
      ? 'px-4 py-2.5 rounded-xl border-2 border-[#102a43] bg-[#102a43] text-white font-bold text-sm cursor-pointer transition'
      : 'px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm cursor-pointer transition';
  };
  itemBtns.forEach((btn) => {
    btn.onclick = () => {
      const id = Number(btn.dataset.itemId);
      selectedNone = false;
      if (selectedIds.has(id)) selectedIds.delete(id);
      else selectedIds.add(id);
      fb.classList.add('hidden');
      updateSelectionUI();
    };
  });
  noneBtn.onclick = () => { selectedIds.clear(); selectedNone = !selectedNone; fb.classList.add('hidden'); updateSelectionUI(); };
  document.getElementById('euro-toggle-total-btn').onclick = (e) => {
    showWalletTotal = !showWalletTotal;
    document.getElementById('euro-wallet-total').textContent = showWalletTotal ? `${wallet} €` : '? €';
    e.target.textContent = showWalletTotal ? 'Nascondi totale' : 'Mostra totale';
  };
  document.getElementById('euro-new-btn').onclick = () => renderPalestraEuro();
  document.getElementById('euro-check-btn').onclick = () => {
    fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-amber-50', 'text-amber-800', 'bg-red-50', 'text-red-800');
    const canBuyNothing = minPrice > wallet;
    if (!selectedNone && selectedIds.size === 0) {
      fb.classList.add('bg-amber-50', 'text-amber-800');
      fb.textContent = 'Seleziona almeno un oggetto oppure clicca su "Nessuno".';
    } else if (selectedNone) {
      if (canBuyNothing) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Hai solo ${wallet} € e l'oggetto meno caro costa ${minPrice} €.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Con ${wallet} € puoi comprare almeno l'oggetto da ${minPrice} €.`;
      }
    } else {
      const sum = Array.from(selectedIds).reduce((acc, id) => acc + items[id].price, 0);
      if (sum > wallet) {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Troppo caro! Gli oggetti scelti costano ${sum} €, ma hai ${wallet} €.`;
      } else if (wallet >= totalAll && selectedIds.size < 3) {
        fb.classList.add('bg-amber-50', 'text-amber-800');
        fb.textContent = `Puoi comprare tutti e tre! Hai ${wallet} € e insieme costano ${totalAll} €.`;
      } else {
        const resto = wallet - sum;
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Ottimo acquisto! Spendi ${sum} € su ${wallet} €${resto > 0 ? ` e ti restano ${resto} €` : ' (spesa esatta!)'}.`;
      }
    }
  };
}

/* =========================================================================
   AREA 5: Caccia alle cifre, pari/dispari e sequenze geometriche
   (4 giochi selezionabili tramite schede interne)
========================================================================= */
let palestraCifreMode = 'carte';

// Stato locale per la scheda "Costruisco le sequenze"
let seqState = {
  start: 12,
  step: 2,
  dir: 'asc',
  count: 6,
  missingMode: 0,
  hideRule: false,
  values: [],
  hiddenIndices: new Set(),
};

function renderPalestraCifre() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'carte', label: '🃏 Carte-cifra' },
    { id: 'macchie', label: '🔍 Sequenze macchiate' },
    { id: 'geo', label: '🟩 Sequenze' },
    { id: 'costruisci', label: '🧱 Costruisco sequenze' },
  ];

  let bodyHtml = '';
  if (palestraCifreMode === 'carte') {
    const digits = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    const allPerms = [
      [digits[0], digits[1], digits[2]],
      [digits[0], digits[2], digits[1]],
      [digits[1], digits[0], digits[2]],
      [digits[1], digits[2], digits[0]],
      [digits[2], digits[0], digits[1]],
      [digits[2], digits[1], digits[0]],
    ].map((p) => Number(p.join('')));

    const rule = pickRandom([
      { type: 'max', label: 'il numero PIÙ GRANDE', fn: (arr) => Math.max(...arr) },
      { type: 'min', label: 'il numero PIÙ PICCOLO', fn: (arr) => Math.min(...arr) },
      { type: 'even', label: 'il numero PARI più grande', fn: (arr) => Math.max(...arr.filter((n) => n % 2 === 0)) },
      { type: 'odd', label: 'il numero DISPARI più grande', fn: (arr) => Math.max(...arr.filter((n) => n % 2 !== 0)) },
    ]);

    const validPerms = rule.type === 'even'
      ? allPerms.filter((n) => n % 2 === 0)
      : rule.type === 'odd'
      ? allPerms.filter((n) => n % 2 !== 0)
      : allPerms;

    const effectiveRule = validPerms.length > 0
      ? rule
      : { type: 'max', label: 'il numero PIÙ GRANDE', fn: (arr) => Math.max(...arr) };

    const target = effectiveRule.fn(allPerms);
    let picked = [];

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">Usa tutte e 3 le carte per formare <strong class="text-slate-900">${effectiveRule.label}</strong>:</p>
        <div class="flex justify-center gap-3">
          ${digits.map((d, i) => `
            <button type="button" data-idx="${i}" data-val="${d}"
              class="cifre-card-btn w-16 h-20 rounded-2xl border-2 border-[#102a43] bg-white hover:bg-blue-50 text-slate-900 font-black text-3xl shadow-xs cursor-pointer transition">
              ${d}
            </button>`).join('')}
        </div>
        <div class="flex justify-center items-center gap-2">
          <div id="cifre-slots" class="min-w-[140px] h-14 px-4 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50/50 flex items-center justify-center font-black text-3xl tracking-widest text-slate-900">---</div>
          <button type="button" id="cifre-reset-btn" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer">Azzera</button>
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="cifre-check-btn" class="px-6 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm shadow-sm cursor-pointer">Verifica</button>
          <button type="button" id="cifre-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuove carte</button>
        </div>
        <div id="cifre-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      const slotsEl = document.getElementById('cifre-slots');
      const cardBtns = box.querySelectorAll('.cifre-card-btn');
      const updateSlots = () => {
        slotsEl.textContent = picked.length ? picked.map((p) => p.val).join('') : '---';
        cardBtns.forEach((b) => {
          const used = picked.some((p) => p.idx === Number(b.dataset.idx));
          b.disabled = used;
          b.classList.toggle('opacity-40', used);
        });
      };
      cardBtns.forEach((b) => {
        b.onclick = () => {
          if (picked.length < 3) {
            picked.push({ idx: Number(b.dataset.idx), val: b.dataset.val });
            updateSlots();
          }
        };
      });
      document.getElementById('cifre-reset-btn').onclick = () => { picked = []; updateSlots(); };
      document.getElementById('cifre-new-btn').onclick = () => renderPalestraCifre();
      document.getElementById('cifre-check-btn').onclick = () => {
        const fb = document.getElementById('cifre-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800', 'bg-amber-50', 'text-amber-800');
        if (picked.length < 3) {
          fb.classList.add('bg-amber-50', 'text-amber-800');
          fb.textContent = 'Seleziona tutte e 3 le carte!';
          return;
        }
        const userNum = Number(picked.map((p) => p.val).join(''));
        if (userNum === target) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${userNum} è ${effectiveRule.label} (${userNum % 2 === 0 ? 'PARI' : 'DISPARI'}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Hai formato ${userNum}, ma il numero cercato è diverso.`;
        }
      };
    }, 0);
  } else if (palestraCifreMode === 'macchie') {
    const step = pickRandom([2, 3, 4, 5, 6, 10]);
    const start = randInt(1, 20);
    const seq = [0, 1, 2, 3, 4].map((i) => start + i * step);
    const hideIdx = randInt(1, 3);
    const answer = seq[hideIdx];

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">Scopri il numero nascosto dalla macchia d'inchiostro:</p>
        <div class="flex flex-wrap items-center justify-center gap-3">
          ${seq.map((n, i) => i === hideIdx
            ? `<input id="macchia-input" type="number" placeholder="?" class="w-16 h-16 text-center rounded-2xl border-2 border-slate-900 bg-slate-800 text-white placeholder-slate-300 font-black text-2xl focus:outline-none focus:ring-2 focus:ring-amber-400" />`
            : `<div class="w-16 h-16 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 font-black text-2xl flex items-center justify-center shadow-xs">${n}</div>`
          ).join('')}
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="macchia-check-btn" class="px-6 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="macchia-hint-btn" class="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer">🔍 Passo</button>
          <button type="button" id="macchia-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova sequenza</button>
        </div>
        <div id="macchia-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      const fb = document.getElementById('macchia-feedback');
      document.getElementById('macchia-new-btn').onclick = () => renderPalestraCifre();
      document.getElementById('macchia-hint-btn').onclick = () => {
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        fb.classList.add('bg-amber-50', 'text-amber-800');
        fb.textContent = `Indizio: la sequenza cresce di +${step} a ogni passo!`;
      };
      document.getElementById('macchia-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('macchia-input').value, 10);
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800', 'bg-amber-50', 'text-amber-800');
        if (val === answer) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! Il numero macchiato era ${answer} (regola: +${step}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Controlla la differenza tra due numeri vicini.`;
        }
      };
    }, 0);
  } else if (palestraCifreMode === 'geo') {
    const startCount = randInt(1, 3);
    const step = pickRandom([2, 3, 4, 5]);
    const variant = pickRandom(['count', 'missing', 'next']); // 1. classica, 2. figura scomparsa, 3. chi viene dopo

    // Forme e colori variabili
    const style = pickRandom([
      { name: 'quadratini', bg: 'bg-emerald-500', border: 'border-emerald-700', shape: 'rounded-md' },
      { name: 'pallini', bg: 'bg-sky-500', border: 'border-sky-700', shape: 'rounded-full' },
      { name: 'quadratini', bg: 'bg-amber-400', border: 'border-amber-600', shape: 'rounded-sm' },
      { name: 'rombi', bg: 'bg-purple-500', border: 'border-purple-700', shape: 'rounded-[3px] rotate-45 scale-75' },
      { name: 'pallini', bg: 'bg-rose-500', border: 'border-rose-700', shape: 'rounded-full' },
    ]);

    const cols = step >= 4 ? 4 : 3;
    const renderShapeGrid = (count) => `
      <div class="grid gap-1" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
        ${Array.from({ length: count }).map(() =>
          `<span class="w-5 h-5 ${style.shape} ${style.bg} border ${style.border} inline-block"></span>`
        ).join('')}
      </div>
    `;

    const c1 = startCount;
    const c2 = startCount + step;
    const c3 = startCount + step * 2;
    const c4 = startCount + step * 3;

    if (variant === 'count') {
      const targetFig = pickRandom([4, 5, 6]);
      const expected = startCount + (targetFig - 1) * step;

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm text-slate-600">Le figure crescono di <strong>+${step}</strong> ${style.name} a ogni passo. Quanti ${style.name} avrà la <strong>Figura ${targetFig}</strong>?</p>
          <div class="flex flex-wrap items-end justify-center gap-6 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            ${[c1, c2, c3].map((c, idx) => `
              <div class="flex flex-col items-center gap-2">
                ${renderShapeGrid(c)}
                <span class="text-xs font-extrabold text-slate-700">Fig. ${idx + 1} (${c})</span>
              </div>`).join('')}
          </div>
          <div class="flex items-center justify-center gap-2">
            <input id="geo-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
            <button type="button" id="geo-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
            <button type="button" id="geo-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova serie</button>
          </div>
          <div id="geo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('geo-new-btn').onclick = () => renderPalestraCifre();
        document.getElementById('geo-check-btn').onclick = () => {
          const val = parseInt(document.getElementById('geo-input').value, 10);
          const fb = document.getElementById('geo-feedback');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (val === expected) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Perfetto! La Figura ${targetFig} avrà esattamente ${expected} ${style.name}.`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Da Figura 3 (${c3}) aggiungi +${step} per ogni figura fino alla ${targetFig}.`;
          }
        };
      }, 0);
    } else if (variant === 'missing') {
      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm font-extrabold text-slate-800">La figura scomparsa</p>
          <p class="text-sm text-slate-600">Osserva la <strong>Figura 1</strong> e la <strong>Figura 3</strong>. Quanti ${style.name} deve avere la <strong>Figura 2</strong>?</p>
          <div class="flex flex-wrap items-end justify-center gap-6 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div class="flex flex-col items-center gap-2">
              ${renderShapeGrid(c1)}
              <span class="text-xs font-extrabold text-slate-700">Fig. 1 (${c1})</span>
            </div>
            <div class="flex flex-col items-center gap-2">
              <div class="w-16 h-16 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 flex items-center justify-center font-black text-3xl text-amber-600">?</div>
              <span class="text-xs font-extrabold text-amber-700">Fig. 2 (?)</span>
            </div>
            <div class="flex flex-col items-center gap-2">
              ${renderShapeGrid(c3)}
              <span class="text-xs font-extrabold text-slate-700">Fig. 3 (${c3})</span>
            </div>
          </div>
          <div class="flex items-center justify-center gap-2">
            <input id="geo-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
            <button type="button" id="geo-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
            <button type="button" id="geo-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova serie</button>
          </div>
          <div id="geo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('geo-new-btn').onclick = () => renderPalestraCifre();
        document.getElementById('geo-check-btn').onclick = () => {
          const val = parseInt(document.getElementById('geo-input').value, 10);
          const fb = document.getElementById('geo-feedback');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (val === c2) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! La Figura 2 deve avere ${c2} ${style.name} (la sequenza cresce di +${step}).`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Tra ${c1} e ${c3} c'è il numero esattamente a metà strada.`;
          }
        };
      }, 0);
    } else {
      const distractors = shuffleArray([c4 - 1, c4 + 1, c4 + step, Math.max(1, c4 - step)])
        .filter((v) => v !== c4 && v > 0)
        .slice(0, 2);
      const options = shuffleArray([c4, ...distractors]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm font-extrabold text-slate-800">Chi viene dopo?</p>
          <p class="text-sm text-slate-600">Osserva le prime tre figure e scegli quale tra le tre proposte può essere la <strong>Figura 4</strong>.</p>
          <div class="flex flex-wrap items-end justify-center gap-6 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            ${[c1, c2, c3].map((c, idx) => `
              <div class="flex flex-col items-center gap-2">
                ${renderShapeGrid(c)}
                <span class="text-xs font-extrabold text-slate-700">Fig. ${idx + 1} (${c})</span>
              </div>`).join('')}
          </div>
          <div class="flex flex-wrap items-end justify-center gap-4 pt-1">
            ${options.map((opt) => `
              <button type="button" data-val="${opt}"
                class="geo-choice-btn flex flex-col items-center gap-2 p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-sky-50 hover:border-sky-300 cursor-pointer transition shadow-xs">
                ${renderShapeGrid(opt)}
                <span class="text-xs font-bold text-slate-600">${opt} ${style.name}</span>
              </button>`).join('')}
          </div>
          <div class="flex justify-center">
            <button type="button" id="geo-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova serie</button>
          </div>
          <div id="geo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('geo-new-btn').onclick = () => renderPalestraCifre();
        const fb = document.getElementById('geo-feedback');
        box.querySelectorAll('.geo-choice-btn').forEach((btn) => {
          btn.onclick = () => {
            const val = Number(btn.dataset.val);
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (val === c4) {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = `Esatto! La Figura 4 ha ${c4} ${style.name} (regola: +${step}).`;
              btn.classList.remove('border-slate-200', 'bg-white');
              btn.classList.add('border-emerald-500', 'bg-emerald-50');
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = `Riprova! Da Figura 3 (${c3}) aggiungi +${step} per trovare la Figura 4.`;
            }
          };
        });
      }, 0);
    }
  }

  else {
    // --- 4. COSTRUISCO LE SEQUENZE (integrata da index.html) ---
    bodyHtml = `
      <div class="space-y-5">
        <div class="text-left">
          <p class="text-sm sm:text-base text-slate-600">
            Scegli il numero iniziale, la regola, la direzione e se nascondere uno o più numeri per esercitarti.
          </p>
        </div>

        <!-- Riga 1 controlli: parametri della sequenza -->
        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <div class="flex items-center gap-2">
            <label for="seq-start" class="font-bold text-slate-800 text-sm sm:text-base">Parto da:</label>
            <input
              id="seq-start"
              type="number"
              min="0"
              max="9999"
              value="${seqState.start}"
              class="w-24 px-3 py-2 text-lg font-extrabold text-slate-900 bg-white border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 transition text-center"
            />
          </div>

          <div class="flex items-center gap-2">
            <label for="seq-step" class="font-bold text-slate-800 text-sm sm:text-base">Regola:</label>
            <select
              id="seq-step"
              class="px-3 py-2 text-base font-bold text-slate-900 bg-white border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 transition cursor-pointer"
            >
              ${[1, 2, 3, 4, 5, 10, 20, 50, 100].map((v) =>
                `<option value="${v}" ${seqState.step === v ? 'selected' : ''}>${v}</option>`
              ).join('')}
            </select>
          </div>

          <div class="flex items-center gap-2">
            <label for="seq-dir" class="font-bold text-slate-800 text-sm sm:text-base">Direzione:</label>
            <select
              id="seq-dir"
              class="px-3 py-2 text-base font-bold text-slate-900 bg-white border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 transition cursor-pointer"
            >
              <option value="asc" ${seqState.dir === 'asc' ? 'selected' : ''}>Crescente (+)</option>
              <option value="desc" ${seqState.dir === 'desc' ? 'selected' : ''}>Decrescente (-)</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <label for="seq-count" class="font-bold text-slate-800 text-sm sm:text-base">Numeri:</label>
            <select
              id="seq-count"
              class="px-3 py-2 text-base font-bold text-slate-900 bg-white border-2 border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 transition cursor-pointer"
            >
              ${[4, 5, 6, 7, 8, 9, 10].map((v) =>
                `<option value="${v}" ${seqState.count === v ? 'selected' : ''}>${v}</option>`
              ).join('')}
            </select>
          </div>

          <button
            id="seq-create-btn"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] active:scale-[0.98] text-white font-extrabold text-sm tracking-wide uppercase shadow-sm transition cursor-pointer"
          >
            CREA SEQUENZA
          </button>

          <button
            id="seq-toggle-rule-btn"
            type="button"
            aria-pressed="${seqState.hideRule}"
            class="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold text-sm tracking-wide uppercase shadow-sm transition cursor-pointer flex items-center gap-1.5"
          >
            <span id="seq-toggle-rule-icon">${seqState.hideRule ? '👀' : '🙈'}</span>
            <span id="seq-toggle-rule-label">${seqState.hideRule ? 'MOSTRA REGOLA' : 'NASCONDI REGOLA'}</span>
          </button>
        </div>

        <!-- Riga 2 controlli: modalità numeri mancanti -->
        <div class="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs sm:text-sm font-extrabold text-slate-700 mr-1">
              Modalità numeri mancanti:
            </span>
            ${[
              { m: 0, label: 'Sequenza completa' },
              { m: 1, label: '1 numero mancante' },
              { m: 2, label: '2 numeri mancanti' },
              { m: 3, label: '3 numeri mancanti' },
            ].map((item) => `
              <button
                type="button"
                data-missing="${item.m}"
                class="seq-mode-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                  seqState.missingMode === item.m
                    ? 'bg-[#102a43] text-white border-[#102a43]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }"
              >
                ${item.label}
              </button>
            `).join('')}
          </div>

          <span class="text-xs text-slate-500 font-medium">
            Suggerimento: clicca su una tessera per nasconderla o scoprirla a piacere.
          </span>
        </div>

        <!-- Area delle tessere della sequenza -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div id="seq-tiles-container" class="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 min-h-[76px]"></div>

          <div id="seq-exercise-actions" class="hidden mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button id="seq-check-btn" type="button" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-extrabold text-sm tracking-wide uppercase shadow-xs transition cursor-pointer">
              VERIFICA RISPOSTE
            </button>
            <button id="seq-reveal-btn" type="button" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white font-extrabold text-sm tracking-wide uppercase shadow-xs transition cursor-pointer">
              MOSTRA SOLUZIONE
            </button>
            <button id="seq-shuffle-missing-btn" type="button" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition cursor-pointer">
              Cambia posizioni nascoste
            </button>
          </div>
        </div>

        <!-- Banner informativo / feedback -->
        <div id="seq-banner" class="rounded-xl bg-[#eef8fe] border-l-4 border-[#0ea5e9] px-5 py-4 text-slate-800 font-medium text-sm sm:text-base"></div>
      </div>
    `;

    setTimeout(() => {
      const startInput = document.getElementById('seq-start');
      const stepSel = document.getElementById('seq-step');
      const dirSel = document.getElementById('seq-dir');
      const countSel = document.getElementById('seq-count');
      const tilesContainer = document.getElementById('seq-tiles-container');
      const actionsBox = document.getElementById('seq-exercise-actions');
      const bannerEl = document.getElementById('seq-banner');
      const toggleRuleBtn = document.getElementById('seq-toggle-rule-btn');
      const toggleRuleIcon = document.getElementById('seq-toggle-rule-icon');
      const toggleRuleLabel = document.getElementById('seq-toggle-rule-label');

      const updateBanner = (customMsg = null, tone = 'info') => {
        if (!bannerEl) return;
        bannerEl.className = 'rounded-xl border-l-4 px-5 py-4 font-medium text-sm sm:text-base';
        if (tone === 'ok') {
          bannerEl.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-900');
        } else if (tone === 'err') {
          bannerEl.classList.add('bg-red-50', 'border-red-500', 'text-red-900');
        } else if (tone === 'warn') {
          bannerEl.classList.add('bg-amber-50', 'border-amber-500', 'text-amber-900');
        } else {
          bannerEl.classList.add('bg-[#eef8fe]', 'border-[#0ea5e9]', 'text-slate-800');
        }

        if (customMsg) {
          bannerEl.textContent = customMsg;
          return;
        }
        if (seqState.hideRule) {
          bannerEl.textContent = 'Regola nascosta: osserva i numeri e scopri di quanto cambia ogni passo!';
        } else {
          const sign = seqState.dir === 'asc' ? '+' : '−';
          const verb = seqState.dir === 'asc' ? 'aumenta' : 'diminuisce';
          bannerEl.textContent = `La regola è ${sign}${seqState.step}: ogni numero ${verb} di ${seqState.step}.`;
        }
      };

      const pickRandomHidden = (count, missingCount) => {
        const set = new Set();
        const safeMissing = Math.min(missingCount, Math.max(0, count - 1));
        while (set.size < safeMissing) {
          set.add(randInt(0, count - 1));
        }
        return set;
      };

      const buildSequence = (reshuffleHidden = true) => {
        seqState.start = Math.max(0, parseInt(startInput.value, 10) || 0);
        seqState.step = parseInt(stepSel.value, 10) || 2;
        seqState.dir = dirSel.value;
        seqState.count = parseInt(countSel.value, 10) || 6;

        const delta = seqState.dir === 'asc' ? seqState.step : -seqState.step;
        seqState.values = Array.from({ length: seqState.count }, (_, i) => seqState.start + i * delta);

        if (reshuffleHidden) {
          seqState.hiddenIndices = pickRandomHidden(seqState.count, seqState.missingMode);
        } else {
          const kept = new Set();
          seqState.hiddenIndices.forEach((idx) => {
            if (idx < seqState.count) kept.add(idx);
          });
          seqState.hiddenIndices = kept;
        }
        renderTiles();
        updateBanner();
      };

      const renderTiles = () => {
        tilesContainer.innerHTML = seqState.values.map((val, idx) => {
          const isHidden = seqState.hiddenIndices.has(idx);
          if (isHidden) {
            return `
              <div class="relative group flex flex-col items-center">
                <input
                  type="number"
                  data-idx="${idx}"
                  placeholder="?"
                  class="seq-tile-input w-20 h-16 sm:w-22 sm:h-18 text-center rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 text-slate-900 font-black text-2xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                  type="button"
                  data-idx="${idx}"
                  title="Scopri questa tessera"
                  class="seq-toggle-tile text-[11px] font-bold text-slate-500 hover:text-slate-800 mt-1 cursor-pointer"
                >
                  Scopri
                </button>
              </div>`;
          }
          return `
            <button
              type="button"
              data-idx="${idx}"
              title="Clicca per nascondere questo numero"
              class="seq-toggle-tile w-20 h-16 sm:w-22 sm:h-18 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-900 font-black text-2xl shadow-xs transition cursor-pointer flex items-center justify-center"
            >
              ${val}
            </button>`;
        }).join('');

        actionsBox.classList.toggle('hidden', seqState.hiddenIndices.size === 0);

        tilesContainer.querySelectorAll('.seq-toggle-tile').forEach((el) => {
          el.onclick = () => {
            const idx = Number(el.dataset.idx);
            if (seqState.hiddenIndices.has(idx)) {
              seqState.hiddenIndices.delete(idx);
            } else {
              seqState.hiddenIndices.add(idx);
            }
            renderTiles();
            updateBanner();
          };
        });
      };

            // Eventi
      const createBtn = document.getElementById('seq-create-btn');
      if (createBtn) createBtn.onclick = () => buildSequence(true);

      const updateRuleVisibility = () => {
  const hide = Boolean(seqState.hideRule);
  // Sfoca e disabilita le combo "Regola" e "Direzione"
  if (stepSel) {
    stepSel.classList.toggle('blur-sm', hide);
    stepSel.classList.toggle('pointer-events-none', hide);
    stepSel.classList.toggle('select-none', hide);
    stepSel.disabled = hide;
  }
  if (dirSel) {
    dirSel.classList.toggle('blur-sm', hide);
    dirSel.classList.toggle('pointer-events-none', hide);
    dirSel.classList.toggle('select-none', hide);
    dirSel.disabled = hide;
  }
  if (bannerEl) {
    bannerEl.classList.toggle('hidden', hide);
  }
};

// Applica lo stato iniziale appena si apre la scheda
updateRuleVisibility();

if (toggleRuleBtn) {
  toggleRuleBtn.onclick = () => {
    seqState.hideRule = !seqState.hideRule;
    toggleRuleBtn.setAttribute('aria-pressed', String(seqState.hideRule));
    if (toggleRuleIcon) toggleRuleIcon.textContent = seqState.hideRule ? '👀' : '🙈';
    if (toggleRuleLabel) toggleRuleLabel.textContent = seqState.hideRule ? 'MOSTRA REGOLA' : 'NASCONDI REGOLA';
    updateRuleVisibility();
    updateBanner();
  };
}





      box.querySelectorAll('.seq-mode-btn').forEach((btn) => {
        btn.onclick = () => {
          seqState.missingMode = Number(btn.dataset.missing);
          box.querySelectorAll('.seq-mode-btn').forEach((b) => {
            const active = Number(b.dataset.missing) === seqState.missingMode;
            b.classList.toggle('bg-[#102a43]', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('border-[#102a43]', active);
            b.classList.toggle('bg-white', !active);
            b.classList.toggle('text-slate-700', !active);
            b.classList.toggle('border-slate-300', !active);
          });
          seqState.hiddenIndices = pickRandomHidden(seqState.count, seqState.missingMode);
          renderTiles();
          updateBanner();
        };
      });

      document.getElementById('seq-shuffle-missing-btn').onclick = () => {
        const currentCount = Math.max(1, seqState.hiddenIndices.size);
        seqState.hiddenIndices = pickRandomHidden(seqState.count, currentCount);
        renderTiles();
        updateBanner('Posizioni nascoste cambiate! Completa le caselle.', 'info');
      };

      document.getElementById('seq-reveal-btn').onclick = () => {
        seqState.hiddenIndices.clear();
        renderTiles();
        updateBanner('Soluzione mostrata! Puoi cliccare su qualsiasi tessera per nasconderla di nuovo.', 'warn');
      };

      document.getElementById('seq-check-btn').onclick = () => {
        const inputs = tilesContainer.querySelectorAll('.seq-tile-input');
        let correct = 0;
        let filled = 0;

        inputs.forEach((inp) => {
          const idx = Number(inp.dataset.idx);
          const expected = seqState.values[idx];
          inp.classList.remove('border-emerald-500', 'bg-emerald-50', 'border-red-500', 'bg-red-50', 'border-amber-500', 'bg-amber-50');
          if (inp.value.trim() === '') {
            inp.classList.add('border-amber-500', 'bg-amber-50');
            return;
          }
          filled++;
          if (Number(inp.value) === expected) {
            correct++;
            inp.classList.add('border-emerald-500', 'bg-emerald-50');
          } else {
            inp.classList.add('border-red-500', 'bg-red-50');
          }
        });

        if (filled < inputs.length) {
          updateBanner('Completa tutte le caselle nascoste prima di verificare!', 'warn');
        } else if (correct === inputs.length) {
          updateBanner('Bravissimo! Tutte le risposte della sequenza sono corrette!', 'ok');
        } else {
          updateBanner(`Hai indovinato ${correct} su ${inputs.length}. Controlla le caselle in rosso e riprova!`, 'err');
        }
      };

      // Generazione iniziale
      buildSequence(seqState.values.length === 0);
    }, 0);
  }

  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Cifre, Pari/Dispari e Sequenze</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="cifre-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraCifreMode === t.id
                  ? 'bg-[#102a43] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  box.querySelectorAll('.cifre-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraCifreMode = btn.dataset.mode;
      renderPalestraCifre();
    };
  });
}



/* =========================================================================
   AREA 6: Metà, interi e la batteria del tablet (frazioni visive)
========================================================================= */
let palestraFrazioniMode = 'batteria';

function renderPalestraFrazioni() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'batteria', label: '🔋 Batteria del tablet' },
    { id: 'cioccolato', label: '🍫 Spezza e condividi' },
  ];

  let bodyHtml = '';
  if (palestraFrazioniMode === 'batteria') {
    const total = pickRandom([6, 8, 10, 12]);
    const half = total / 2;
    const filled = randInt(1, total - 1);
    const cells = shuffleArray(
      Array.from({ length: total }, (_, i) => i < filled)
    );
    const expected = filled < half ? 'less' : filled === half ? 'equal' : 'more';

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">Osserva la griglia colorata: quanta parte è piena?</p>
        <div id="fraz-grid" class="inline-grid grid-cols-4 sm:grid-cols-6 gap-2 p-4 rounded-2xl border-2 border-slate-200 bg-slate-50">
          ${cells.map((on) => `<div class="w-10 h-10 rounded-lg border-2 ${on ? 'bg-emerald-500 border-emerald-700' : 'bg-white border-slate-300'}"></div>`).join('')}
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" data-ans="less" class="fraz-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm cursor-pointer">Meno della metà</button>
          <button type="button" data-ans="equal" class="fraz-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm cursor-pointer">Esattamente metà</button>
          <button type="button" data-ans="more" class="fraz-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm cursor-pointer">Più della metà</button>
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="fraz-xray-btn" class="px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs cursor-pointer">✨ Riordina</button>
          <button type="button" id="fraz-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuova batteria</button>
        </div>
        <div id="fraz-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('fraz-new-btn').onclick = () => renderPalestraFrazioni();
      document.getElementById('fraz-xray-btn').onclick = () => {
        const g = document.getElementById('fraz-grid');
        g.innerHTML = Array.from({ length: total }, (_, i) =>
          `<div class="w-10 h-10 rounded-lg border-2 ${i < filled ? 'bg-emerald-500 border-emerald-700' : 'bg-white border-slate-300'}"></div>`
        ).join('');
      };
      box.querySelectorAll('.fraz-ans-btn').forEach((btn) => {
        btn.onclick = () => {
          const fb = document.getElementById('fraz-feedback');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (btn.dataset.ans === expected) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Sono ${filled} su ${total} (la metà è ${half}).`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Usa "Riordina" per confrontare meglio.`;
          }
        };
      });
    }, 0);
    } else {
    const bars = randInt(2, 5);
    const kids = randInt(3, bars * 2 + 2);
    const halves = bars * 2;
    const enough = halves >= kids;
    let cut = false;

    const wholeBarsHtml = Array.from({ length: bars })
      .map(
        () => `
        <div class="w-24 h-12 rounded-lg bg-amber-800 border-2 border-amber-950 shadow-xs flex items-center justify-center text-white text-xs font-bold select-none">
          1 intera
        </div>`
      )
      .join('');

    const cutBarsHtml = Array.from({ length: bars })
      .map(
        (_, i) => `
        <div class="inline-flex flex-col items-center gap-1 p-1.5 rounded-xl border-2 border-dashed border-amber-500 bg-amber-100/40">
          <div class="flex items-center gap-1.5">
            <div class="w-10 h-10 rounded-lg bg-amber-700 border-2 border-amber-950 flex items-center justify-center text-white text-xs font-bold select-none">½</div>
            <div class="w-10 h-10 rounded-lg bg-amber-700 border-2 border-amber-950 flex items-center justify-center text-white text-xs font-bold select-none">½</div>
          </div>
          <span class="text-[10px] font-extrabold text-amber-800">Barretta ${i + 1}</span>
        </div>`
      )
      .join('');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">
          Ci sono <strong>${bars} barrette</strong> di cioccolato e <strong>${kids} amici</strong>. Spezzando ogni barretta a metà, bastano per dare mezza barretta a tutti?
        </p>

        <div id="choc-stage" class="flex flex-wrap justify-center items-center gap-3 p-4 rounded-2xl border border-slate-200 bg-amber-50/40">
          ${wholeBarsHtml}
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="choc-cut-btn" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm cursor-pointer transition">
            ✂️ Spezza a metà
          </button>
          <button type="button" data-ans="yes" class="choc-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm cursor-pointer transition">
            Sì, bastano
          </button>
          <button type="button" data-ans="no" class="choc-ans-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm cursor-pointer transition">
            No, non bastano
          </button>
          <button type="button" id="choc-new-btn" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition">
            🔄 Nuovo
          </button>
        </div>

        <div id="choc-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      const stage = document.getElementById('choc-stage');
      const cutBtn = document.getElementById('choc-cut-btn');

      document.getElementById('choc-new-btn').onclick = () => renderPalestraFrazioni();

      cutBtn.onclick = () => {
        cut = !cut;
        stage.innerHTML = cut ? cutBarsHtml : wholeBarsHtml;
        cutBtn.textContent = cut ? '↩️ Ricomponi intere' : '✂️ Spezza a metà';
      };

      box.querySelectorAll('.choc-ans-btn').forEach((btn) => {
        btn.onclick = () => {
          const fb = document.getElementById('choc-feedback');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          const ok = (btn.dataset.ans === 'yes' && enough) || (btn.dataset.ans === 'no' && !enough);
          if (ok) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Da ${bars} barrette si ottengono ${halves} metà per ${kids} amici (${enough ? `ne avanzano ${halves - kids}` : `ne mancano ${kids - halves}`}).`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Usa "Spezza a metà" e conta i pezzi.`;
          }
        };
      });
    }, 0);
  }


  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Metà, Interi e Frazioni Visive</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="fraz-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraFrazioniMode === t.id
                  ? 'bg-[#102a43] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  box.querySelectorAll('.fraz-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraFrazioniMode = btn.dataset.mode;
      renderPalestraFrazioni();
    };
  });
}

/* =========================================================================
   AREA: MISSIONE - Detective dei poligoni (3 Livelli: Riconoscere, Costruire, Ragionare)
========================================================================= */
let geoLevel = 'riconoscere'; // 'riconoscere' | 'costruire' | 'ragionare'
let geoTab = 'ruotati';

function renderPalestraGeometria() {
  const box = document.getElementById('palestra-content');

  const levels = [
    {
      id: 'riconoscere',
      label: '🔍 Livello 1: Riconoscere',
      tabs: [
        { id: 'ruotati', label: 'Poligoni da costruire' },
        { id: 'descritta', label: 'Trova la figura' },
       
      ],
    },
    {
      id: 'costruire',
      label: '✏️ Livello 2: Costruire',
      tabs: [
        { id: 'completa', label: 'Completa la figura' },
        { id: 'punti', label: 'Unisci i punti' },
        { id: 'disegna', label: 'Costruisci il poligono' },
      ],
    },
    {
      id: 'ragionare',
      label: '🧠 Livello 3: Ragionare',
      tabs: [
        { id: 'conta', label: 'Quanti poligoni?' },
        { id: 'possibile', label: 'È un poligono?' },
        
      ],
    },
  ];

  const currentLevelObj = levels.find((l) => l.id === geoLevel) || levels[0];
  if (!currentLevelObj.tabs.some((t) => t.id === geoTab)) {
    geoTab = currentLevelObj.tabs[0].id;
  }

  box.innerHTML = `
    <div class="space-y-4">
      <div class="text-center">
        <span class="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wider mb-1">
          Missione: Detective dei Poligoni
        </span>
        <h3 class="text-xl font-extrabold text-slate-900">Riconoscere, Costruire e Ragionare</h3>
      </div>

      <!-- Selezione Livello -->
      <div class="flex flex-wrap justify-center gap-2">
        ${levels.map((l) => `
          <button type="button" data-lvl="${l.id}"
            class="geo-lvl-btn px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold cursor-pointer transition border ${
              geoLevel === l.id
                ? 'bg-[#102a43] text-white border-[#102a43] shadow-sm'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }">${l.label}</button>
        `).join('')}
      </div>

      <!-- Selezione Attività del livello -->
      <div class="flex flex-wrap justify-center gap-1.5 border-b border-slate-200 pb-3">
        ${currentLevelObj.tabs.map((t) => `
          <button type="button" data-tab="${t.id}"
            class="geo-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition border ${
              geoTab === t.id
                ? 'bg-indigo-600 text-white border-indigo-700'
                : 'bg-indigo-50 text-indigo-900 border-indigo-100 hover:bg-indigo-100'
            }">${t.label}</button>
        `).join('')}
      </div>

      <!-- Contenitore dell'attività -->
      <div id="geo-activity-area" class="pt-1"></div>
    </div>
  `;

  box.querySelectorAll('.geo-lvl-btn').forEach((btn) => {
    btn.onclick = () => {
      geoLevel = btn.dataset.lvl;
      geoTab = levels.find((l) => l.id === geoLevel).tabs[0].id;
      renderPalestraGeometria();
    };
  });
  box.querySelectorAll('.geo-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      geoTab = btn.dataset.tab;
      renderPalestraGeometria();
    };
  });

  const area = document.getElementById('geo-activity-area');

  /* ---------------- HELPER GRIGLIA SVG ---------------- */
  const drawGridLines = (size = 240, step = 40) => {
    let lines = '';
    for (let i = 0; i <= size; i += step) {
      lines += `<line x1="${i}" y1="0" x2="${i}" y2="${size}" stroke="#e2e8f0" stroke-width="1" />`;
      lines += `<line x1="0" y1="${i}" x2="${size}" y2="${i}" stroke="#e2e8f0" stroke-width="1" />`;
    }
    return lines;
  };

  /* ---------------- LIVELLO 1: RICONOSCERE ---------------- */
  if (geoTab === 'ruotati') {
    const shapes = [
      { name: 'Triangolo', pts: '100,30 165,150 35,150', fill: '#fde68a', stroke: '#d97706' },
      { name: 'Quadrato', pts: '50,50 150,50 150,150 50,150', fill: '#bfdbfe', stroke: '#2563eb' },
      { name: 'Rettangolo', pts: '30,65 170,65 170,135 30,135', fill: '#bbf7d0', stroke: '#16a34a' },
      { name: 'Rombo', pts: '100,30 155,100 100,170 45,100', fill: '#fbcfe8', stroke: '#db2777' },
      { name: 'Pentagono', pts: '100,30 165,78 140,158 60,158 35,78', fill: '#ddd6fe', stroke: '#7c3aed' },
      { name: 'Esagono', pts: '100,30 160,65 160,135 100,170 40,135 40,65', fill: '#fecdd3', stroke: '#e11d48' },
    ];
    const target = pickRandom(shapes);
    let angle = randInt(15, 345);
    const opts = shuffleArray([
      target.name,
      ...shuffleArray(shapes.filter((s) => s.name !== target.name)).slice(0, 3).map((s) => s.name),
    ]);

    area.innerHTML = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">Usa la manopola per ruotare la figura e riconoscila con sicurezza!</p>
        <div class="rounded-2xl border border-slate-200 bg-white py-5 px-4 max-w-xl mx-auto">
          <svg viewBox="0 0 200 200" class="w-44 h-44 mx-auto">
            <g id="geo-rot-g" transform="rotate(${angle} 100 100)">
              <polygon points="${target.pts}" fill="${target.fill}" stroke="${target.stroke}" stroke-width="5" stroke-linejoin="round" />
            </g>
          </svg>
          <div class="flex items-center justify-center gap-3 mt-2">
            <span class="text-xs font-bold text-slate-600">Ruota:</span>
            <input id="geo-rot-slider" type="range" min="0" max="360" value="${angle}" class="w-44 accent-blue-600 cursor-pointer" />
            <span id="geo-rot-deg" class="text-xs font-extrabold text-slate-800 w-10">${angle}°</span>
          </div>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          ${opts.map((o) => `
            <button type="button" data-val="${o}" class="geo-ans-btn px-5 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-extrabold text-sm cursor-pointer">${o}</button>
          `).join('')}
        </div>
        <button type="button" id="geo-new-btn" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuova figura</button>
        <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;
    const slider = document.getElementById('geo-rot-slider');
    slider.oninput = () => {
      document.getElementById('geo-rot-g').setAttribute('transform', `rotate(${slider.value} 100 100)`);
      document.getElementById('geo-rot-deg').textContent = `${slider.value}°`;
    };
    document.getElementById('geo-new-btn').onclick = () => renderPalestraGeometria();
    area.querySelectorAll('.geo-ans-btn').forEach((btn) => {
      btn.onclick = () => {
        const fb = document.getElementById('geo-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (btn.dataset.val === target.name) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! È proprio un ${target.name}, anche se ruotato!`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Conta bene i lati ruotando la figura con la manopola.`;
        }
      };
    });
  } else if (geoTab === 'descritta') {
    const figurePool = [
      {
        name: 'Triangolo',
        clues: [
          'Ho 3 lati dritti',
          'Ho 3 vertici',
          'Sono il poligono con il minor numero di lati',
        ],
        svg: '<polygon points="50,15 85,80 15,80" fill="#fde68a" stroke="#d97706" stroke-width="4" stroke-linejoin="round"/>',
      },
      {
        name: 'Quadrato',
        clues: [
          'Ho 4 lati dritti tutti uguali',
          'Ho 4 vertici',
          'Ho 4 angoli retti (uguali)',
        ],
        svg: '<rect x="20" y="20" width="60" height="60" fill="#bfdbfe" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>',
      },
      {
        name: 'Rettangolo',
        clues: [
          'Ho 4 lati dritti',
          'I miei lati NON sono tutti uguali: sono uguali a due a due',
          'Ho 4 angoli retti',
        ],
        svg: '<rect x="10" y="30" width="80" height="40" fill="#bbf7d0" stroke="#16a34a" stroke-width="4" stroke-linejoin="round"/>',
      },
      {
        name: 'Cerchio',
        clues: [
          'Non ho lati dritti',
          'Non ho vertici né angoli',
          'Il mio contorno è una linea curva chiusa',
        ],
        svg: '<circle cx="50" cy="50" r="32" fill="#fecdd3" stroke="#e11d48" stroke-width="4"/>',
      },
      {
        name: 'Rombo',
        clues: [
          'Ho 4 lati dritti tutti uguali',
          'I miei angoli opposti sono uguali (2 acuti e 2 ottusi)',
          'Le mie diagonali sono perpendicolari',
        ],
        
      },
      {
        name: 'Pentagono',
        clues: [
          'Ho 5 lati dritti',
          'Ho 5 vertici',
          'Ho 5 angoli interni',
        ],
        svg: '<polygon points="50,12 88,40 73,82 27,82 12,40" fill="#ddd6fe" stroke="#7c3aed" stroke-width="4" stroke-linejoin="round"/>',
      },
      {
        name: 'Esagono',
        clues: [
          'Ho 6 lati dritti',
          'Ho 6 vertici',
          'Ho la stessa forma delle celle di un alveare',
        ],
        svg: '<polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill="#e9d5ff" stroke="#7c3aed" stroke-width="4" stroke-linejoin="round"/>',
      },
    ];

    const target = pickRandom(figurePool);
    const distractors = shuffleArray(figurePool.filter((f) => f.name !== target.name)).slice(0, 3);
    const options = shuffleArray([target, ...distractors]);

    area.innerHTML = `
      <div class="space-y-4 text-center">
        <div class="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 max-w-lg mx-auto text-left">
          <div class="text-xs font-extrabold text-indigo-700 uppercase mb-1">Chi sono?</div>
          <ul class="list-disc list-inside text-sm text-slate-800 space-y-1 font-medium">
            ${target.clues.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          ${options.map((o) => `
            <button type="button" data-val="${o.name}" class="geo-desc-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 cursor-pointer transition flex flex-col items-center">
              <svg viewBox="0 0 100 100" class="w-20 h-20">${o.svg}</svg>
              <span class="text-xs font-bold text-slate-700 mt-1">${o.name}</span>
            </button>
          `).join('')}
        </div>
        <button type="button" id="geo-desc-new" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuova descrizione</button>
        <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;
    document.getElementById('geo-desc-new').onclick = () => renderPalestraGeometria();
    area.querySelectorAll('.geo-desc-btn').forEach((btn) => {
      btn.onclick = () => {
        const fb = document.getElementById('geo-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (btn.dataset.val === target.name) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Bravo! La figura descritta è proprio il ${target.name}.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Rileggi bene tutti gli indizi e conta lati e angoli.`;
        }
      };
    });
  


     /* ---------------- LIVELLO 2: COSTRUIRE ---------------- */
  } else if (geoTab === 'completa') {
    const tasks = [
      {
        name: 'Quadrato',
        sides: 4,
        missingLine: { x1: 40, y1: 160, x2: 40, y2: 40 },
        drawn: '<polyline points="40,40 160,40 160,160 40,160" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Verticale a sinistra', ok: true },
          { label: 'Diagonale interna', ok: false },
          { label: 'Orizzontale esterna', ok: false },
        ],
      },
      {
        name: 'Triangolo',
        sides: 3,
        missingLine: { x1: 160, y1: 160, x2: 40, y2: 160 },
        drawn: '<polyline points="40,160 100,40 160,160" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Base orizzontale', ok: true },
          { label: 'Altezza verticale', ok: false },
          { label: 'Lato storto in alto', ok: false },
        ],
      },
      {
        name: 'Rettangolo',
        sides: 4,
        missingLine: { x1: 180, y1: 60, x2: 180, y2: 140 },
        drawn: '<polyline points="180,60 20,60 20,140 180,140" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Verticale a destra', ok: true },
          { label: 'Orizzontale in mezzo', ok: false },
          { label: 'Diagonale verso il centro', ok: false },
        ],
      },
      {
        name: 'Quadrato ruotato',
        sides: 4,
        missingLine: { x1: 40, y1: 100, x2: 100, y2: 40 },
        drawn: '<polyline points="100,40 160,100 100,160 40,100" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: ' È un quadrato ruotato di 45° (4 lati uguali e 4 angoli retti), non un rombo con angoli opposti diversi!',
        options: [
          { label: 'Obliquo in alto a sinistra', ok: true },
          { label: 'Orizzontale centrale', ok: false },
          { label: 'Verticale a sinistra', ok: false },
        ],
      },
      {
        name: 'Rombo',
        sides: 4,
        missingLine: { x1: 50, y1: 100, x2: 100, y2: 30 },
        drawn: '<polyline points="100,30 150,100 100,170 50,100" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: ' Ha 4 lati uguali e gli angoli opposti uguali a due a due (2 acuti e 2 ottusi)!',
        options: [
          { label: 'Obliquo in alto a sinistra', ok: true },
          { label: 'Orizzontale centrale', ok: false },
          { label: 'Verticale a sinistra', ok: false },
        ],
      },
      {
        name: 'Trapezio',
        sides: 4,
        missingLine: { x1: 170, y1: 150, x2: 30, y2: 150 },
        drawn: '<polyline points="30,150 65,60 135,60 170,150" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Base maggiore in basso', ok: true },
          { label: 'Segmento verticale interno', ok: false },
          { label: 'Lato storto verso l\'alto', ok: false },
        ],
      },
      {
        name: 'Pentagono',
        sides: 5,
        missingLine: { x1: 155, y1: 85, x2: 135, y2: 155 },
        drawn: '<polyline points="135,155 65,155 45,85 100,40 155,85" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Lato inclinato a destra', ok: true },
          { label: 'Orizzontale in alto', ok: false },
          { label: 'Verticale al centro', ok: false },
        ],
      },
      {
        name: 'Esagono',
        sides: 6,
        missingLine: { x1: 70, y1: 40, x2: 130, y2: 40 },
        drawn: '<polyline points="130,40 170,100 130,160 70,160 30,100 70,40" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />',
        feedbackExtra: '',
        options: [
          { label: 'Base orizzontale in alto', ok: true },
          { label: 'Diagonale lunga', ok: false },
          { label: 'Verticale a destra', ok: false },
        ],
      },
    ];
    const t = pickRandom(tasks);
    let closed = false;

    const renderComp = () => {
      area.innerHTML = `
        <div class="space-y-4 text-center">
          <p class="text-sm text-slate-600">Manca un segmento per chiudere la figura. Scegli il segmento giusto per completarla!</p>
          <svg viewBox="0 0 200 200" class="w-48 h-48 mx-auto rounded-2xl border border-slate-300 bg-white">
            ${drawGridLines(200, 40)}
            ${t.drawn}
            ${closed ? `<line x1="${t.missingLine.x1}" y1="${t.missingLine.y1}" x2="${t.missingLine.x2}" y2="${t.missingLine.y2}" stroke="#16a34a" stroke-width="5" stroke-linecap="round" />` : ''}
          </svg>
          <div class="flex flex-wrap justify-center gap-2">
            ${shuffleArray(t.options).map((o) => `
              <button type="button" data-ok="${o.ok}" class="geo-comp-btn px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold cursor-pointer">
                ${o.label}
              </button>
            `).join('')}
          </div>
          <button type="button" id="geo-comp-new" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuova figura</button>
          <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>
      `;
      document.getElementById('geo-comp-new').onclick = () => renderPalestraGeometria();
      area.querySelectorAll('.geo-comp-btn').forEach((btn) => {
        btn.onclick = () => {
          const ok = btn.dataset.ok === 'true';
          const fb = document.getElementById('geo-fb');
          if (ok) {
            closed = true;
            renderComp();
            const fb2 = document.getElementById('geo-fb');
            fb2.classList.remove('hidden');
            fb2.classList.add('bg-emerald-50', 'text-emerald-800');
            fb2.textContent = `Esatto! Hai chiuso la figura: è un ${t.name} (${t.sides} lati e ${t.sides} vertici).${t.feedbackExtra || ''}`;
          } else {
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800');
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Questo segmento non chiude correttamente la figura. Riprova!`;
          }
        };
      });
    };
    renderComp();

  } else if (geoTab === 'punti') {
    const shapes = [
      {
        name: 'Triangolo',
        opts: ['Triangolo', 'Quadrato', 'Rombo', 'Pentagono'],
        pts: [
          { id: 'A', x: 100, y: 35 },
          { id: 'B', x: 165, y: 155 },
          { id: 'C', x: 35, y: 155 },
        ],
      },
      {
        name: 'Quadrato',
        opts: ['Quadrato', 'Rettangolo', 'Rombo', 'Trapezio'],
        pts: [
          { id: 'A', x: 40, y: 40 },
          { id: 'B', x: 160, y: 40 },
          { id: 'C', x: 160, y: 160 },
          { id: 'D', x: 40, y: 160 },
        ],
      },
      {
        name: 'Rettangolo',
        opts: ['Quadrato', 'Rettangolo', 'Rombo', 'Trapezio'],
        pts: [
          { id: 'A', x: 40, y: 60 },
          { id: 'B', x: 160, y: 60 },
          { id: 'C', x: 160, y: 140 },
          { id: 'D', x: 40, y: 140 },
        ],
      },
      {
        name: 'Rombo',
        opts: ['Quadrato', 'Rettangolo', 'Rombo', 'Pentagono'],
        pts: [
          { id: 'A', x: 100, y: 30 },
          { id: 'B', x: 150, y: 100 },
          { id: 'C', x: 100, y: 170 },
          { id: 'D', x: 50, y: 100 },
        ],
      },
      {
        name: 'Trapezio',
        opts: ['Trapezio', 'Rettangolo', 'Rombo', 'Triangolo'],
        pts: [
          { id: 'A', x: 60, y: 60 },
          { id: 'B', x: 140, y: 60 },
          { id: 'C', x: 175, y: 145 },
          { id: 'D', x: 25, y: 145 },
        ],
      },
      {
        name: 'Pentagono',
        opts: ['Quadrato', 'Rombo', 'Pentagono', 'Esagono'],
        pts: [
          { id: 'A', x: 100, y: 35 },
          { id: 'B', x: 160, y: 80 },
          { id: 'C', x: 135, y: 155 },
          { id: 'D', x: 65, y: 155 },
          { id: 'E', x: 40, y: 80 },
        ],
      },
      {
        name: 'Esagono',
        opts: ['Pentagono', 'Esagono', 'Trapezio', 'Rombo'],
        pts: [
          { id: 'A', x: 70, y: 40 },
          { id: 'B', x: 130, y: 40 },
          { id: 'C', x: 165, y: 100 },
          { id: 'D', x: 130, y: 160 },
          { id: 'E', x: 70, y: 160 },
          { id: 'F', x: 35, y: 100 },
        ],
      },
    ];

    // Coda a rotazione: garantisce che escano tutte e 7 le figure (compresi Triangolo e Quadrato)
    if (!window._geoPuntiQueue || window._geoPuntiQueue.length === 0) {
      window._geoPuntiQueue = shuffleArray(shapes.map((s) => s.name));
    }
    const nextName = window._geoPuntiQueue.shift();
    const current = shapes.find((s) => s.name === nextName) || shapes[0];
    const pts = current.pts;
    let connected = [];

    const drawPts = () => {
      const polyStr = connected.map((id) => {
        const p = pts.find((x) => x.id === id);
        return `${p.x},${p.y}`;
      }).join(' ');
      const done = connected.length === pts.length;
      const seqLabel = pts.map((p) => p.id).join(' → ');

      area.innerHTML = `
        <div class="space-y-4 text-center">
          <p class="text-sm text-slate-600">Clicca i punti in ordine: <strong>${seqLabel}</strong> per scoprire la figura nascosta!</p>
          <svg viewBox="0 0 200 200" class="w-48 h-48 mx-auto rounded-2xl border border-slate-300 bg-white">
            ${drawGridLines(200, 40)}
            ${connected.length >= 2 ? `<${done ? 'polygon' : 'polyline'} points="${polyStr}" fill="${done ? '#bfdbfe' : 'none'}" fill-opacity="0.5" stroke="#2563eb" stroke-width="4" stroke-linejoin="round" />` : ''}
            ${pts.map((p) => {
              const active = connected.includes(p.id);
              return `
                <g data-id="${p.id}" class="geo-pt-btn cursor-pointer">
                  <circle cx="${p.x}" cy="${p.y}" r="11" fill="${active ? '#2563eb' : '#ffffff'}" stroke="#0f172a" stroke-width="3" />
                  <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${active ? '#ffffff' : '#0f172a'}">${p.id}</text>
                </g>
              `;
            }).join('')}
          </svg>
          ${done ? `
            <p class="text-sm font-bold text-slate-800">Quale figura hai costruito?</p>
            <div class="flex flex-wrap justify-center gap-2">
              ${current.opts.map((n) => `
                <button type="button" data-ans="${n}" class="geo-pt-ans px-4 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-bold text-xs cursor-pointer">${n}</button>
              `).join('')}
            </div>
          ` : ''}
          <div class="flex justify-center gap-2">
            <button type="button" id="geo-pt-reset" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Ricomincia</button>
            <button type="button" id="geo-pt-new" class="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-bold text-xs cursor-pointer">➡️ Nuova figura</button>
          </div>
          <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>
      `;
      document.getElementById('geo-pt-reset').onclick = () => { connected = []; drawPts(); };
      document.getElementById('geo-pt-new').onclick = () => renderPalestraGeometria();
      area.querySelectorAll('.geo-pt-btn').forEach((el) => {
        el.onclick = () => {
          const id = el.dataset.id;
          const expectedId = pts[connected.length]?.id;
          if (id === expectedId) {
            connected.push(id);
            drawPts();
          }
        };
      });
      area.querySelectorAll('.geo-pt-ans').forEach((btn) => {
        btn.onclick = () => {
          const fb = document.getElementById('geo-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (btn.dataset.ans === current.name) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Hai costruito proprio un ${current.name} (${pts.length} lati e ${pts.length} vertici)!`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Conta bene i lati e osserva la forma della figura.`;
          }
        };
      });
    };
    drawPts();

  } else if (geoTab === 'disegna') {
    const missions = [
      { id: 'triangolo', label: 'Disegna un triangolo (3 vertici)', n: 3 },
      { id: 'rettangolo', label: 'Disegna un rettangolo (4 vertici, angoli retti e lati diversi)', n: 4 },
      { id: 'rombo', label: 'Disegna un rombo (4 vertici, lati uguali e angoli opposti uguali a due a due)', n: 4 },
      { id: 'trapezio', label: 'Disegna un trapezio (4 vertici, due lati paralleli)', n: 4 },
      { id: 'pentagono', label: 'Disegna un pentagono (5 vertici)', n: 5 },
      { id: 'esagono', label: 'Disegna un esagono (6 vertici)', n: 6 },
    ];
    const mission = pickRandom(missions);
    let nodes = [];

    // Helper geometrici
    const distSq = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
    const isParallel = (a, b, c, d) => {
      const dx1 = b.x - a.x, dy1 = b.y - a.y;
      const dx2 = d.x - c.x, dy2 = d.y - c.y;
      return Math.abs(dx1 * dy2 - dy1 * dx2) === 0;
    };
    const isRightAngle = (a, b, c) => {
      const dx1 = a.x - b.x, dy1 = a.y - b.y;
      const dx2 = c.x - b.x, dy2 = c.y - b.y;
      return Math.abs(dx1 * dx2 + dy1 * dy2) === 0;
    };

    const verifyShape = (id, pts) => {
      if (pts.length !== mission.n) {
        return { ok: false, msg: `Hai inserito ${pts.length} vertici, ma la consegna ne chiede ${mission.n}.` };
      }
      if (id === 'triangolo' || id === 'pentagono' || id === 'esagono') {
        return { ok: true, msg: `Ottimo lavoro! Hai costruito un ${id} con ${mission.n} vertici e ${mission.n} lati!` };
      }

      // Per i quadrilateri (4 vertici)
      const [A, B, C, D] = pts;
      const s1 = distSq(A, B);
      const s2 = distSq(B, C);
      const s3 = distSq(C, D);
      const s4 = distSq(D, A);
      const d1 = distSq(A, C);
      const d2 = distSq(B, D);
      const allSidesEqual = s1 === s2 && s2 === s3 && s3 === s4 && s1 > 0;
      const allRightAngles = isRightAngle(D, A, B) && isRightAngle(A, B, C) && isRightAngle(B, C, D);

      if (id === 'rombo') {
        if (!allSidesEqual) {
          return { ok: false, msg: 'Non è un rombo: i 4 lati devono essere tutti della stessa lunghezza.' };
        }
        if (allRightAngles || d1 === d2) {
          return { ok: false, msg: 'Questo è un quadrato (ha tutti gli angoli retti)! Un rombo ha 4 lati uguali ma gli angoli opposti uguali a due a due (due acuti e due ottusi).' };
        }
        return { ok: true, msg: 'Esatto! Hai costruito un vero rombo: 4 lati uguali e angoli opposti uguali a due a due!' };
      }

      if (id === 'rettangolo') {
        if (!allRightAngles) {
          return { ok: false, msg: 'Non è un rettangolo: deve avere 4 angoli retti (90°).' };
        }
        if (allSidesEqual) {
          return { ok: false, msg: 'Questo è un quadrato perché ha tutti i lati uguali! Prova a fare due lati più lunghi e due più corti.' };
        }
        return { ok: true, msg: 'Esatto! Hai costruito un rettangolo con 4 angoli retti e lati opposti uguali!' };
      }

      if (id === 'trapezio') {
        const parAB_CD = isParallel(A, B, C, D);
        const parBC_DA = isParallel(B, C, D, A);
        if (!parAB_CD && !parBC_DA) {
          return { ok: false, msg: 'Non è un trapezio: deve avere almeno una coppia di lati opposti paralleli.' };
        }
        return { ok: true, msg: 'Esatto! Hai costruito un trapezio!' };
      }

      return { ok: true, msg: `Ottimo lavoro! Hai costruito un poligono con ${mission.n} vertici.` };
    };

    const drawCanvas = () => {
      const poly = nodes.map((p) => `${p.x},${p.y}`).join(' ');
      let dots = '';
      for (let x = 40; x <= 200; x += 40) {
        for (let y = 40; y <= 200; y += 40) {
          dots += `<circle cx="${x}" cy="${y}" r="5" fill="#94a3b8" class="geo-grid-dot cursor-pointer hover:fill-indigo-600" data-x="${x}" data-y="${y}" />`;
        }
      }
      area.innerHTML = `
        <div class="space-y-4 text-center">
          <p class="text-sm font-bold text-slate-800">Consegna: <span class="text-indigo-700">${mission.label}</span></p>
          <p class="text-xs text-slate-500">Clicca sui puntini della griglia per aggiungere i vertici del tuo poligono.</p>
          <svg viewBox="0 0 240 240" class="w-56 h-56 mx-auto rounded-2xl border-2 border-slate-300 bg-white">
            ${drawGridLines(240, 40)}
            ${nodes.length >= 2 ? `<polygon points="${poly}" fill="#c7d2fe" fill-opacity="0.5" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round" />` : ''}
            ${dots}
            ${nodes.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="6" fill="#4f46e5" stroke="#ffffff" stroke-width="2" />`).join('')}
          </svg>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="geo-draw-check" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer">Verifica figura</button>
            <button type="button" id="geo-draw-clear" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Cancella</button>
            <button type="button" id="geo-draw-new" class="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-bold text-xs cursor-pointer">➡️ Nuova consegna</button>
          </div>
          <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>
      `;
      area.querySelectorAll('.geo-grid-dot').forEach((d) => {
        d.onclick = () => {
          nodes.push({ x: Number(d.dataset.x), y: Number(d.dataset.y) });
          drawCanvas();
        };
      });
      document.getElementById('geo-draw-clear').onclick = () => { nodes = []; drawCanvas(); };
      document.getElementById('geo-draw-new').onclick = () => renderPalestraGeometria();
      document.getElementById('geo-draw-check').onclick = () => {
        const res = verifyShape(mission.id, nodes);
        const fb = document.getElementById('geo-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        fb.classList.add(res.ok ? 'bg-emerald-50' : 'bg-red-50', res.ok ? 'text-emerald-800' : 'text-red-800');
        fb.textContent = res.msg;
      };
    };
    drawCanvas();

  /* ---------------- LIVELLO 3: RAGIONARE ---------------- */

  } else if (geoTab === 'conta') {
    const q = pickRandom([
      {
        text: 'Quanti QUADRATI riesci a trovare in tutto?',
        ans: 5,
        opts: [4, 5, 6, 3],
        svg: `
          <rect x="30" y="30" width="140" height="140" fill="#e0f2fe" stroke="#0369a1" stroke-width="4" />
          <line x1="100" y1="30" x2="100" y2="170" stroke="#0369a1" stroke-width="4" />
          <line x1="30" y1="100" x2="170" y2="100" stroke="#0369a1" stroke-width="4" />
        `,
        why: 'Ci sono 4 quadrati piccoli più 1 quadrato grande esterno = 5 quadrati!',
      },
      {
        text: 'Quanti TRIANGOLI riesci a individuare nella figura?',
        ans: 3,
        opts: [2, 3, 4, 5],
        svg: `
          <polygon points="100,25 175,165 25,165" fill="#fef3c7" stroke="#d97706" stroke-width="4" />
          <line x1="100" y1="25" x2="100" y2="165" stroke="#d97706" stroke-width="4" />
        `,
        why: 'Ci sono 2 triangoli piccoli affiancati che insieme formano 1 triangolo grande = 3 triangoli!',
      },
      {
        text: 'Quanti RETTANGOLI riesci a trovare in tutto?',
        ans: 4,
        opts: [3, 5, 6, 4],
        svg: `
          <rect x="25" y="65" width="150" height="70" fill="#dcfce7" stroke="#15803d" stroke-width="4" />
          <line x1="75" y1="65" x2="75" y2="135" stroke="#15803d" stroke-width="4" />
          <line x1="125" y1="65" x2="125" y2="135" stroke="#15803d" stroke-width="4" />
        `,
        why: '3 rettangoli singoli + 1 esterno = 4 rettangoli!',
      },
      {
        text: 'Quanti TRIANGOLI riesci a trovare in questo quadrato diviso dalle diagonali?',
        ans: 4,
        opts: [4, 6, 8, 9],
        svg: `
          <rect x="35" y="35" width="130" height="130" fill="#fce7f3" stroke="#be185d" stroke-width="4" />
          <line x1="35" y1="35" x2="165" y2="165" stroke="#be185d" stroke-width="4" />
          <line x1="165" y1="35" x2="35" y2="165" stroke="#be185d" stroke-width="4" />
        `,
        why: 'Ci sono 4 triangoli piccoli al centro ',
      },
            {
        text: 'Quanti TRIANGOLI riesci a trovare in questo quadrato diviso dalle diagonali?',
        ans: 4,
        opts: [3, 4, 6, 8],
        svg: `
          <rect x="35" y="35" width="130" height="130" fill="#fce7f3" stroke="#be185d" stroke-width="4" />
          <line x1="35" y1="35" x2="165" y2="165" stroke="#be185d" stroke-width="4" />
          <line x1="165" y1="35" x2="35" y2="165" stroke="#be185d" stroke-width="4" />
        `,
        why: 'Ci sono esattamente 4 triangoli interni non sovrapposti!',
      },

      {
        text: 'Quanti RETTANGOLI riesci a trovare in questa striscia divisa in 2x2?',
        ans: 5,
        opts: [4, 5, 6, 8],
        svg: `
          <rect x="25" y="45" width="150" height="110" fill="#ffedd5" stroke="#c2410c" stroke-width="4" />
          <line x1="100" y1="45" x2="100" y2="155" stroke="#c2410c" stroke-width="4" />
          <line x1="25" y1="100" x2="175" y2="100" stroke="#c2410c" stroke-width="4" />
        `,
        why: 'Ci sono 4 rettangoli interni + 1 rettangolo grande esterno = 5 rettangoli!',
      },
            {
        text: 'Quanti QUADRATI riesci a trovare in questa griglia 3×2?',
        ans: 6,
        opts: [6, 7, 8, 9],
        svg: `
          <rect x="25" y="50" width="150" height="100" fill="#e0e7ff" stroke="#4338ca" stroke-width="4" />
          <line x1="75" y1="50" x2="75" y2="150" stroke="#4338ca" stroke-width="4" />
          <line x1="125" y1="50" x2="125" y2="150" stroke="#4338ca" stroke-width="4" />
          <line x1="25" y1="100" x2="175" y2="100" stroke="#4338ca" stroke-width="4" />
        `,
        why: 'Ci sono 6 quadrati piccoli interni!',
      },

      {
        text: 'Quanti RETTANGOLI riesci a trovare in questa striscia divisa in 4 parti?',
        ans: 5,
        opts: [4, 7, 9, 10],
        svg: `
          <rect x="20" y="68" width="160" height="64" fill="#ccfbf1" stroke="#0f766e" stroke-width="4" />
          <line x1="60" y1="68" x2="60" y2="132" stroke="#0f766e" stroke-width="4" />
          <line x1="100" y1="68" x2="100" y2="132" stroke="#0f766e" stroke-width="4" />
          <line x1="140" y1="68" x2="140" y2="132" stroke="#0f766e" stroke-width="4" />
        `,
        why: '4 singoli + 1 grande esterno = 5 rettangoli!',
      },
    ]);
    area.innerHTML = `
      <div class="space-y-4 text-center">
        <p class="text-sm font-bold text-slate-800">${q.text}</p>
        <svg viewBox="0 0 200 200" class="w-48 h-48 mx-auto rounded-2xl border border-slate-200 bg-white">${q.svg}</svg>
        <div class="flex flex-wrap justify-center gap-2">
          ${q.opts.map((o) => `
            <button type="button" data-val="${o}" class="geo-cnt-btn px-5 py-2.5 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-black text-base cursor-pointer">${o}</button>
          `).join('')}
        </div>
        <button type="button" id="geo-cnt-new" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuova sfida</button>
        <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;
    document.getElementById('geo-cnt-new').onclick = () => renderPalestraGeometria();
    area.querySelectorAll('.geo-cnt-btn').forEach((btn) => {
      btn.onclick = () => {
        const fb = document.getElementById('geo-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (Number(btn.dataset.val) === q.ans) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${q.why}`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Non dimenticare di contare anche le figure composte!`;
        }
      };
    });

  } else if (geoTab === 'possibile') {
    const sets = [
      [
        { id: 'p1', ok: false, desc: 'Linea aperta', svg: '<polyline points="20,80 50,20 80,80" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />' },
        { id: 'p2', ok: true, desc: 'Figura chiusa', svg: '<polygon points="20,80 20,25 80,25 80,80" fill="#bbf7d0" stroke="#16a34a" stroke-width="4" />' },
        { id: 'p3', ok: false, desc: 'Lati incrociati', svg: '<polygon points="20,20 80,80 80,20 20,80" fill="none" stroke="#f59e0b" stroke-width="4" />' },
        { id: 'p4', ok: true, desc: 'Triangolo chiuso', svg: '<polygon points="50,18 85,80 15,80" fill="#bfdbfe" stroke="#2563eb" stroke-width="4" />' },
      ],
      [
        { id: 'p5', ok: false, desc: 'Semicerchio (linea mista)', svg: '<path d="M 18 70 A 32 32 0 0 1 82 70 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="4" />' },
        { id: 'p6', ok: true, desc: 'Pentagono chiuso', svg: '<polygon points="50,15 86,42 72,84 28,84 14,42" fill="#ddd6fe" stroke="#7c3aed" stroke-width="4" />' },
        { id: 'p7', ok: false, desc: 'Cerchio (linea curva)', svg: '<circle cx="50" cy="50" r="32" fill="#fde68a" stroke="#d97706" stroke-width="4" />' },
        { id: 'p8', ok: true, desc: 'Trapezio chiuso', svg: '<polygon points="30,25 70,25 88,78 12,78" fill="#bbf7d0" stroke="#16a34a" stroke-width="4" />' },
      ],
      [
        { id: 'p9', ok: true, desc: 'Esagono chiuso', svg: '<polygon points="30,20 70,20 88,50 70,80 30,80 12,50" fill="#bfdbfe" stroke="#2563eb" stroke-width="4" />' },
        { id: 'p10', ok: false, desc: 'Spezzata aperta', svg: '<polyline points="15,75 35,25 65,75 85,25" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />' },
        { id: 'p11', ok: true, desc: 'Figura a L (concava)', svg: '<polygon points="20,18 50,18 50,52 82,52 82,82 20,82" fill="#fde68a" stroke="#d97706" stroke-width="4" />' },
        { id: 'p12', ok: false, desc: 'Rettangolo arrotondato', svg: '<rect x="18" y="26" width="64" height="48" rx="16" fill="#fecdd3" stroke="#e11d48" stroke-width="4" />' },
      ],
      [
        { id: 'p13', ok: false, desc: 'Finestra ad arco (linea mista)', svg: '<path d="M 22 82 L 22 48 A 28 28 0 0 1 78 48 L 78 82 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="4" />' },
        { id: 'p14', ok: false, desc: 'Goccia (linea mista)', svg: '<path d="M 50 14 Q 84 54 50 86 Q 16 54 50 14 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="4" />' },
        { id: 'p15', ok: true, desc: 'Freccia (spezzata chiusa)', svg: '<polygon points="16,38 54,38 54,20 86,50 54,80 54,62 16,62" fill="#bbf7d0" stroke="#16a34a" stroke-width="4" stroke-linejoin="round" />' },
        { id: 'p16', ok: true, desc: 'Rombo chiuso', svg: '<polygon points="50,14 82,50 50,86 18,50" fill="#fbcfe8" stroke="#db2777" stroke-width="4" />' },
      ],
      [
        { id: 'p17', ok: false, desc: 'Cuore (linea mista)', svg: '<path d="M 50 84 C 20 62 14 34 32 22 C 42 16 50 26 50 26 C 50 26 58 16 68 22 C 86 34 80 62 50 84 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="4" />' },
        { id: 'p18', ok: false, desc: 'Ovale (linea curva)', svg: '<ellipse cx="50" cy="50" rx="36" ry="22" fill="#fde68a" stroke="#d97706" stroke-width="4" />' },
        { id: 'p19', ok: false, desc: 'Triangolo con base curva', svg: '<path d="M 50 18 L 82 74 Q 50 92 18 74 Z" fill="#e9d5ff" stroke="#7c3aed" stroke-width="4" />' },
        { id: 'p20', ok: true, desc: 'Parallelogramma chiuso', svg: '<polygon points="28,26 84,26 70,74 14,74" fill="#bfdbfe" stroke="#2563eb" stroke-width="4" />' },
      ],
    ];
    const cards = pickRandom(sets);
    const picked = new Set();

    area.innerHTML = `
      <div class="space-y-4 text-center">
        <p class="text-sm font-bold text-slate-800">Seleziona <strong>SOLO</strong> le figure che rappresentano veri <strong>poligoni</strong> (linee spezzate chiuse che non si incrociano, senza curve).</p>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          ${shuffleArray(cards).map((c) => `
            <button type="button" data-id="${c.id}" class="geo-pos-btn p-3 rounded-2xl border-2 border-slate-200 bg-white cursor-pointer transition flex flex-col items-center">
              <svg viewBox="0 0 100 100" class="w-20 h-20">${c.svg}</svg>
              <span class="text-[11px] font-bold text-slate-600 mt-1">${c.desc}</span>
            </button>
          `).join('')}
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="geo-pos-check" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="geo-pos-new" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuovo gruppo</button>
        </div>
        <div id="geo-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;
    document.getElementById('geo-pos-new').onclick = () => renderPalestraGeometria();
    area.querySelectorAll('.geo-pos-btn').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        if (picked.has(id)) {
          picked.delete(id);
          btn.classList.remove('border-indigo-600', 'bg-indigo-50');
        } else {
          picked.add(id);
          btn.classList.add('border-indigo-600', 'bg-indigo-50');
        }
      };
    });
    document.getElementById('geo-pos-check').onclick = () => {
      const ok = cards.every((c) => (c.ok ? picked.has(c.id) : !picked.has(c.id)));
      const fb = document.getElementById('geo-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (ok) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Perfetto! Un poligono è sempre una linea spezzata chiusa, senza curve e senza lati che si incrociano.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Scarta le linee aperte, quelle con parti curve/miste e quelle che si incrociano.`;
      }
    };
  }
}




/* =========================================================================
   AREA 8: Divisioni con resto (trenino) e Perequazione (vasetti)
========================================================================= */
let palestraRestoMode = 'trenino';

function renderPalestraResto() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'trenino', label: '🚂 Il trenino' },
    { id: 'vasetti', label: '🫙 Tutti uguali' },
  ];

  let bodyHtml = '';
    if (palestraRestoMode === 'trenino') {
    const capacity = pickRandom([4, 5, 6, 8, 10]);
    const fullTrips = randInt(2, 5);
    const rem = randInt(1, capacity - 1);
    const kids = fullTrips * capacity + rem;
    const askAll = pickRandom([true, false]);
    const expected = askAll ? fullTrips + 1 : fullTrips;
    let isGrouped = false;

    const kidsHtmlDefault = Array.from({ length: kids })
      .map(() => `<span class="text-xl select-none">🧒</span>`)
      .join('');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">
          Ci sono <strong>${kids} bambini</strong> in fila. Ogni giro del trenino porta al massimo <strong>${capacity} bambini</strong>.<br />
          ${askAll
            ? '<strong class="text-slate-900">Quanti giri servono per far salire TUTTI i bambini?</strong>'
            : '<strong class="text-slate-900">Quanti giri COMPLETI si riempiono?</strong>'}
        </p>

        <div id="trenino-stage" class="flex flex-wrap justify-center gap-2 p-4 rounded-2xl border border-slate-200 bg-slate-50 max-w-2xl mx-auto">
          ${kidsHtmlDefault}
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="trenino-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <button type="button" id="trenino-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer transition">
            Verifica
          </button>
          <button type="button" id="trenino-group-btn" class="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer transition">
            🤝 Raggruppa per ${capacity}
          </button>
          <button type="button" id="trenino-new-btn" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer transition">
            🔄 Nuovo caso
          </button>
        </div>

        <div id="trenino-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      const stage = document.getElementById('trenino-stage');
      const groupBtn = document.getElementById('trenino-group-btn');

      groupBtn.onclick = () => {
        isGrouped = !isGrouped;
        if (!isGrouped) {
          stage.innerHTML = kidsHtmlDefault;
          groupBtn.textContent = `🤝 Raggruppa per ${capacity}`;
          return;
        }

        let html = '';
        for (let t = 0; t < fullTrips; t++) {
          html += `
            <div class="inline-flex flex-col items-center rounded-xl border-2 border-emerald-400 bg-emerald-50/80 px-3 py-2">
              <div class="flex flex-wrap justify-center gap-1 max-w-[140px]">
                ${Array.from({ length: capacity }).map(() => `<span class="text-xl select-none">🧒</span>`).join('')}
              </div>
              <span class="mt-1 text-[11px] font-extrabold text-emerald-800">Giro ${t + 1} (${capacity})</span>
            </div>`;
        }
        if (rem > 0) {
          html += `
            <div class="inline-flex flex-col items-center rounded-xl border-2 border-amber-400 bg-amber-50/90 px-3 py-2">
              <div class="flex flex-wrap justify-center gap-1 max-w-[140px]">
                ${Array.from({ length: rem }).map(() => `<span class="text-xl select-none">🧒</span>`).join('')}
              </div>
              <span class="mt-1 text-[11px] font-extrabold text-amber-800">Resto (${rem})</span>
            </div>`;
        }

        stage.innerHTML = html;
        groupBtn.textContent = '↩️ Torna in fila';
      };

      document.getElementById('trenino-new-btn').onclick = () => renderPalestraResto();
      document.getElementById('trenino-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('trenino-input').value, 10);
        const fb = document.getElementById('trenino-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${kids} : ${capacity} = ${fullTrips} con resto ${rem}${askAll ? ', quindi serve 1 giro in più per i rimasti.' : '.'}`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Usa "Raggruppa per ${capacity}" per vedere i giri e il resto.`;
        }
      };
    }, 0);
  }
 else {
    const targetAvg = randInt(3, 6);
    const jars = [targetAvg, targetAvg, targetAvg];
    const shift1 = randInt(1, Math.min(2, targetAvg - 1));
    const shift2 = randInt(1, Math.min(2, targetAvg - 1));
    jars[0] -= shift1;
    jars[1] += shift1 + shift2;
    jars[2] -= shift2;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">Sposta le caramelle con i pulsanti <strong>-</strong> e <strong>+</strong> finché tutti i vasetti hanno lo <strong>stesso numero</strong>!</p>
        <div id="jars-stage" class="flex flex-wrap justify-center gap-6 p-4 rounded-2xl border border-slate-200 bg-slate-50"></div>
        <div class="flex justify-center gap-2">
          <button type="button" id="jars-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica equilibrio</button>
          <button type="button" id="jars-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuovi vasetti</button>
        </div>
        <div id="jars-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      let bank = 0;
      const drawJars = () => {
        document.getElementById('jars-stage').innerHTML = jars.map((cnt, i) => `
          <div class="flex flex-col items-center gap-2 p-3 rounded-2xl border-2 border-slate-200 bg-white w-28 shadow-xs">
            <div class="text-xs font-bold text-slate-500">Vasetto ${i + 1}</div>
            <div class="text-3xl font-black text-slate-900">${cnt}</div>
            <div class="flex gap-2">
              <button type="button" data-i="${i}" data-d="-1" class="jar-btn w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-black cursor-pointer">-</button>
              <button type="button" data-i="${i}" data-d="1" class="jar-btn w-8 h-8 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black cursor-pointer">+</button>
            </div>
          </div>`).join('') + `<div class="w-full text-xs font-bold text-slate-600 mt-1">Caramelle in mano: <span class="text-sm text-[#102a43]">${bank}</span></div>`;

        document.querySelectorAll('.jar-btn').forEach((btn) => {
          btn.onclick = () => {
            const idx = Number(btn.dataset.i);
            const delta = Number(btn.dataset.d);
            if (delta === -1 && jars[idx] > 0) {
              jars[idx]--;
              bank++;
            } else if (delta === 1 && bank > 0) {
              jars[idx]++;
              bank--;
            }
            drawJars();
          };
        });
      };
      drawJars();
      document.getElementById('jars-new-btn').onclick = () => renderPalestraResto();
      document.getElementById('jars-check-btn').onclick = () => {
        const fb = document.getElementById('jars-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (bank === 0 && jars.every((v) => v === targetAvg)) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! Tutti i vasetti ora hanno ${targetAvg} caramelle.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Non lasciare caramelle in mano e rendi uguali tutti e 3 i vasetti.`;
        }
      };
    }, 0);
  }

  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Raggruppa e pareggia</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="resto-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraRestoMode === t.id
                  ? 'bg-[#102a43] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  box.querySelectorAll('.resto-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraRestoMode = btn.dataset.mode;
      renderPalestraResto();
    };
  });
}
/* =========================================================================
   AREA 9: Doppi, tripli, travasi, catene e proporzionalità (stile INVALSI)
========================================================================= */
let palestraDoppiMode = 'doppi'; // 'doppi' | 'travasi' | 'catene' | 'proporzionalita'

function renderPalestraDoppi() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'doppi', label: '✖️ Doppi e tripli' },
    { id: 'travasi', label: '🥛 Travasi e capacità' },
    { id: 'catene', label: '🔗 Catene di relazioni' },
    { id: 'proporzionalita', label: '📊 Proporzionalità' },
  ];

  let bodyHtml = '';

  /* -------------------------------------------------------------------
     1. DOPPI E TRIPLI (Costruire relazioni moltiplicative)
  ------------------------------------------------------------------- */
  if (palestraDoppiMode === 'doppi') {
    const base = randInt(2, 9);
    const mult = pickRandom([2, 3]);
    const label = mult === 2 ? 'DOPPIO' : 'TRIPLO';
    const expected = base * mult;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">
          Costruisci il <strong class="text-slate-900">${label}</strong> di <strong>${base}</strong> (cioè ripeti il gruppo ${mult} volte):
        </p>
        <div id="doppi-stage" class="flex flex-wrap justify-center gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50">
          <div class="inline-flex flex-wrap justify-center gap-1.5 p-3 rounded-xl border-2 border-blue-400 bg-blue-50">
            ${Array.from({ length: base }).map(() => `<span class="w-5 h-5 rounded-full bg-blue-600 inline-block"></span>`).join('')}
            <span class="w-full text-[10px] font-extrabold text-blue-800 mt-1">${base} gettoni</span>
          </div>
        </div>
        <div id="doppi-help-box" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
          Il <strong>${label.toLowerCase()}</strong> vuol dire prendere lo stesso gruppo <strong>${mult} volte</strong>: ${Array.from({ length: mult }).map(() => base).join(' + ')} = ?
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="doppi-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <button type="button" id="doppi-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="doppi-help-btn" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer">💡 Aiuto</button>
          <button type="button" id="doppi-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova attività</button>
        </div>
        <div id="doppi-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('doppi-new-btn').onclick = () => renderPalestraDoppi();
      document.getElementById('doppi-help-btn').onclick = () => {
        document.getElementById('doppi-help-box').classList.remove('hidden');
        document.getElementById('doppi-stage').innerHTML = Array.from({ length: mult })
          .map((_, g) => `
            <div class="inline-flex flex-wrap justify-center gap-1.5 p-3 rounded-xl border-2 border-emerald-400 bg-emerald-50">
              ${Array.from({ length: base }).map(() => `<span class="w-5 h-5 rounded-full bg-emerald-600 inline-block"></span>`).join('')}
              <span class="w-full text-[10px] font-extrabold text-emerald-800 mt-1">Gruppo ${g + 1} (${base})</span>
            </div>`)
          .join('');
      };
      document.getElementById('doppi-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('doppi-input').value, 10);
        const fb = document.getElementById('doppi-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! Il ${label.toLowerCase()} di ${base} è ${expected} (${base} × ${mult} = ${expected}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Clicca "Aiuto" per vedere i ${mult} gruppi e conta tutti i gettoni.`;
        }
      };
    }, 0);

 /* -------------------------------------------------------------------
     2. TRAVASI E CAPACITÀ (Proprietà transitiva tra contenitori)
  ------------------------------------------------------------------- */
  } else if (palestraDoppiMode === 'travasi') {
    const scenarios = [
      { c1: 'tazza', c1p: 'tazze', e1: '☕', c2: 'pentolino', c2p: 'pentolini', e2: '🍲', c3: 'bottiglia', e3: '🧴' },
      { c1: 'bicchiere', c1p: 'bicchieri', e1: '🥛', c2: 'caraffa', c2p: 'caraffe', e2: '🫗', c3: 'secchio', e3: '🪣' },
      { c1: 'cucchiaino', c1p: 'cucchiaini', e1: '🥄', c2: 'tazza', c2p: 'tazze', e2: '☕', c3: 'pentola', e3: '🍲' },
      // 5 nuovi scenari con oggetti diversi
      { c1: 'tazzina', c1p: 'tazzine', e1: '🍵', c2: 'tazza', c2p: 'tazze', e2: '☕', c3: 'teiera', e3: '🫖' },
      { c1: 'goccia', c1p: 'gocce', e1: '💧', c2: 'bicchiere', c2p: 'bicchieri', e2: '🥛', c3: 'brocca', e3: '🫗' },
      { c1: 'lattina', c1p: 'lattine', e1: '🥫', c2: 'bottiglia', c2p: 'bottiglie', e2: '🍾', c3: 'tanica', e3: '🛢️' },
      { c1: 'ciotola', c1p: 'ciotole', e1: '🥣', c2: 'secchiello', c2p: 'secchielli', e2: '🪣', c3: 'vasca', e3: '🛁' },
      { c1: 'vasetto', c1p: 'vasetti', e1: '🫙', c2: 'cartone', c2p: 'cartoni', e2: '🧃', c3: 'cassetta', e3: '📦' },
    ];
    const s = pickRandom(scenarios);
    const potInCups = randInt(2, 6);
    const bottleInPots = randInt(2, 6);
    const expected = potInCups * bottleInPots;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
          <div class="p-3 rounded-2xl border-2 border-blue-200 bg-blue-50/70">
            <div class="text-sm font-extrabold text-blue-900">1 ${s.e2} ${s.c2} riempie</div>
            <div class="text-2xl mt-1">${s.e1.repeat(potInCups)}</div>
            <div class="text-xs font-bold text-blue-800 mt-1">${potInCups} ${s.c1p}</div>
          </div>
          <div class="p-3 rounded-2xl border-2 border-emerald-200 bg-emerald-50/70">
            <div class="text-sm font-extrabold text-emerald-900">1 ${s.e3} ${s.c3} riempie</div>
            <div class="text-2xl mt-1">${s.e2.repeat(bottleInPots)}</div>
            <div class="text-xs font-bold text-emerald-800 mt-1">${bottleInPots} ${s.c2p}</div>
          </div>
        </div>
        <p class="text-sm font-bold text-slate-800">
          Quanti/e <strong>${s.c1p}</strong> servono per riempire <strong>1 ${s.c3}</strong>?
        </p>
        <div id="travasi-help-box" class="hidden max-w-lg mx-auto p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 space-y-1">
          <div>Sostituisci ogni ${s.e2} (${s.c2}) con ${potInCups} ${s.e1} (${s.c1p}):</div>
          <div class="text-lg">
            ${Array.from({ length: bottleInPots }).map(() => `<span class="inline-block px-2 py-0.5 m-0.5 rounded-lg bg-white border border-amber-300">${s.e1.repeat(potInCups)}</span>`).join(' + ')}
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="travasi-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <button type="button" id="travasi-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="travasi-help-btn" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer">💡 Aiuto</button>
          <button type="button" id="travasi-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova attività</button>
        </div>
        <div id="travasi-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('travasi-new-btn').onclick = () => renderPalestraDoppi();
      document.getElementById('travasi-help-btn').onclick = () => {
        document.getElementById('travasi-help-box').classList.remove('hidden');
      };
      document.getElementById('travasi-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('travasi-input').value, 10);
        const fb = document.getElementById('travasi-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! Ogni ${s.c2} vale ${potInCups} ${s.c1p}, quindi ${bottleInPots} × ${potInCups} = ${expected}.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Clicca "Aiuto" per sostituire ogni ${s.c2} con ${potInCups} ${s.c1p}.`;
        }
      };
    }, 0);


  /* -------------------------------------------------------------------
     3. CATENE DI RELAZIONI (Ricavare una quantità in 2 o più passaggi)
  ------------------------------------------------------------------- */
  } else if (palestraDoppiMode === 'catene') {
    const names = shuffleArray(['Anna', 'Marco', 'Luca', 'Giulia', 'Sara', 'Paolo']);
    const [n1, n2, n3] = names;
    const objects = pickRandom([
      { item: 'figurine', emoji: '🃏' },
      { item: 'biglie', emoji: '🔮' },
      { item: 'caramelle', emoji: '🍬' },
      { item: 'matite', emoji: '✏️' },
    ]);
    const a = randInt(3, 6);
    const m1 = pickRandom([2, 3]);
    const b = a * m1;
    const extra = randInt(2, 5);
    const c = b + extra;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <div class="max-w-lg mx-auto p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 text-sm sm:text-base text-slate-800 space-y-2 text-left">
          <div class="flex items-center gap-2"><span class="text-xl">${objects.emoji}</span> <span><strong>${n1}</strong> ha <strong>${a} ${objects.item}</strong>.</span></div>
          <div class="flex items-center gap-2"><span class="text-xl">➡️</span> <span><strong>${n2}</strong> ha il <strong>${m1 === 2 ? 'doppio' : 'triplo'}</strong> di quelle di ${n1}.</span></div>
          <div class="flex items-center gap-2"><span class="text-xl">➕</span> <span><strong>${n3}</strong> ne ha <strong>${extra} in più</strong> di ${n2}.</span></div>
        </div>
        <p class="text-sm font-bold text-slate-900">Quante <strong>${objects.item}</strong> ha <strong>${n3}</strong>?</p>
        <div id="catene-help-box" class="hidden max-w-md mx-auto p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 space-y-1 text-left">
          <div>Passaggio 1: trova quelle di <strong>${n2}</strong> → ${a} × ${m1} = <strong>${b}</strong>.</div>
          <div>Passaggio 2: aggiungi ${extra} per trovare quelle di <strong>${n3}</strong> → ${b} + ${extra} = ?</div>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="catene-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <button type="button" id="catene-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="catene-help-btn" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer">💡 Aiuto</button>
          <button type="button" id="catene-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova attività</button>
        </div>
        <div id="catene-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('catene-new-btn').onclick = () => renderPalestraDoppi();
      document.getElementById('catene-help-btn').onclick = () => {
        document.getElementById('catene-help-box').classList.remove('hidden');
      };
      document.getElementById('catene-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('catene-input').value, 10);
        const fb = document.getElementById('catene-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === c) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${n2} ne ha ${b} (${a} × ${m1}) e ${n3} ne ha ${c} (${b} + ${extra}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Segui i due passaggi cliccando "Aiuto".`;
        }
      };
    }, 0);

  /* -------------------------------------------------------------------
     4. PROBLEMI DI PROPORZIONALITÀ (Come varia una quantità al variare dell'altra)
  ------------------------------------------------------------------- */
  } else {
    // --- Helper SVG proporzionati e ben leggibili su LIM ---
    const renderPropBoxSVG = () => `
      <svg viewBox="0 0 64 58" class="w-16 h-14 sm:w-20 sm:h-18 inline-block drop-shadow-sm">
        <rect x="6" y="18" width="52" height="36" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" />
        <rect x="3" y="10" width="58" height="10" rx="2.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5" />
        <rect x="27" y="10" width="10" height="44" fill="#fecaca" stroke="#991b1b" stroke-width="1.4" />
        <rect x="14" y="29" width="36" height="14" rx="2" fill="#fef2f2" stroke="#991b1b" stroke-width="1.2" opacity="0.9" />
      </svg>`;

    const renderPropCookieSVG = () => `
      <svg viewBox="0 0 28 28" class="w-7 h-7 sm:w-8 sm:h-8 inline-block">
        <circle cx="14" cy="14" r="11" fill="#d97706" stroke="#78350f" stroke-width="1.8" />
        <circle cx="10" cy="10" r="1.8" fill="#451a03" />
        <circle cx="17" cy="9" r="1.6" fill="#451a03" />
        <circle cx="12" cy="17" r="1.9" fill="#451a03" />
        <circle cx="19" cy="16" r="1.5" fill="#451a03" />
        <circle cx="15" cy="13" r="1.3" fill="#451a03" />
      </svg>`;

    const renderPropTricycleSVG = () => `
      <svg viewBox="0 0 96 68" class="w-24 h-16 sm:w-28 sm:h-20 inline-block drop-shadow-sm">
        <line x1="20" y1="48" x2="54" y2="28" stroke="#e11d48" stroke-width="5" stroke-linecap="round" />
        <line x1="54" y1="28" x2="72" y2="48" stroke="#e11d48" stroke-width="5" stroke-linecap="round" />
        <line x1="68" y1="16" x2="72" y2="48" stroke="#475569" stroke-width="4" stroke-linecap="round" />
        <path d="M58,16 L76,16" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round" />
        <rect x="40" y="21" width="18" height="6" rx="3" fill="#1e293b" />
        <circle cx="16" cy="48" r="11" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
        <circle cx="34" cy="52" r="11" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
        <circle cx="72" cy="48" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="4.2" />
      </svg>`;

    const renderPropCarSVG = () => `
      <svg viewBox="0 0 88 56" class="w-20 h-14 sm:w-24 sm:h-16 inline-block drop-shadow-sm">
        <path d="M12,34 L20,16 Q24,10 34,10 L56,10 Q66,10 70,18 L76,34 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M24,30 L29,18 Q31,15 36,15 L52,15 Q58,15 61,20 L65,30 Z" fill="#bae6fd" stroke="#1e3a8a" stroke-width="1.8" />
        <rect x="8" y="30" width="72" height="14" rx="5" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" />
        <circle cx="24" cy="44" r="9" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
        <circle cx="64" cy="44" r="9" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
      </svg>`;

    const renderPropWheelSVG = () => `
      <svg viewBox="0 0 30 30" class="w-7 h-7 sm:w-8 sm:h-8 inline-block">
        <circle cx="15" cy="15" r="10.5" fill="#ffffff" stroke="#1e293b" stroke-width="3.6" />
      </svg>`;

    const renderPropShirtSVG = () => `
      <svg viewBox="0 0 72 78" class="w-16 h-18 sm:w-20 sm:h-20 inline-block drop-shadow-sm">
        <path d="M22,12 L10,22 L4,40 L16,44 L20,30 L20,72 L52,72 L52,30 L56,44 L68,40 L62,22 L50,12 L42,8 Q36,16 30,8 Z"
          fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M30,8 L36,20 L25,22 Z M42,8 L36,20 L47,22 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round" />
        <line x1="36" y1="20" x2="36" y2="72" stroke="#7dd3fc" stroke-width="1.5" />
      </svg>`;

    const renderPropButtonSVG = () => `
      <svg viewBox="0 0 24 24" class="w-5 h-5 sm:w-6 sm:h-6 inline-block">
        <circle cx="12" cy="12" r="8.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" />
        <circle cx="10" cy="10" r="1" fill="#78350f" />
        <circle cx="14" cy="10" r="1" fill="#78350f" />
        <circle cx="10" cy="14" r="1" fill="#78350f" />
        <circle cx="14" cy="14" r="1" fill="#78350f" />
      </svg>`;

    const renderPropNotebookSVG = () => `
      <svg viewBox="0 0 60 76" class="w-16 h-20 sm:w-18 sm:h-22 inline-block drop-shadow-sm">
        <rect x="10" y="6" width="44" height="64" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" />
        <rect x="10" y="6" width="10" height="64" rx="2" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2" />
        <rect x="26" y="18" width="20" height="16" rx="2" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.5" />
        <line x1="29" y1="24" x2="43" y2="24" stroke="#93c5fd" stroke-width="1.5" />
        <line x1="29" y1="29" x2="40" y2="29" stroke="#93c5fd" stroke-width="1.5" />
      </svg>`;

    const renderPropPencilCaseSVG = () => `
      <svg viewBox="0 0 76 48" class="w-18 h-12 sm:w-20 sm:h-14 inline-block drop-shadow-sm">
        <rect x="6" y="10" width="64" height="30" rx="12" fill="#10b981" stroke="#065f46" stroke-width="2.5" />
        <line x1="12" y1="21" x2="64" y2="21" stroke="#065f46" stroke-width="2" stroke-dasharray="4,2" />
        <rect x="52" y="17" width="8" height="8" rx="2" fill="#facc15" stroke="#854d0e" stroke-width="1.5" />
      </svg>`;

    const renderPropIceCreamSVG = () => `
      <svg viewBox="0 0 54 74" class="w-14 h-18 sm:w-16 sm:h-20 inline-block drop-shadow-sm">
        <polygon points="15,34 39,34 27,68" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="27" cy="24" r="13" fill="#f472b6" stroke="#9d174d" stroke-width="2.2" />
        <circle cx="27" cy="12" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5" />
      </svg>`;

    const renderPropBagSVG = () => `
      <svg viewBox="0 0 58 66" class="w-14 h-16 sm:w-16 sm:h-18 inline-block drop-shadow-sm">
        <path d="M18,22 Q29,6 40,22 L48,54 Q48,62 29,62 Q10,62 10,54 Z" fill="#a855f7" stroke="#581c87" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M20,22 L38,22" stroke="#fde047" stroke-width="3.5" stroke-linecap="round" />
        <circle cx="29" cy="42" r="6" fill="#f3e8ff" opacity="0.8" />
      </svg>`;

    const renderPropCandySVG = () => `
      <svg viewBox="0 0 32 22" class="w-7 h-5 sm:w-8 sm:h-6 inline-block">
        <polygon points="2,4 10,11 2,18" fill="#fb7185" stroke="#9f1239" stroke-width="1.5" stroke-linejoin="round" />
        <polygon points="30,4 22,11 30,18" fill="#fb7185" stroke="#9f1239" stroke-width="1.5" stroke-linejoin="round" />
        <ellipse cx="16" cy="11" rx="8" ry="6.5" fill="#f43f5e" stroke="#9f1239" stroke-width="1.6" />
      </svg>`;

    const renderPropFlowerSVG = () => `
      <svg viewBox="0 0 58 64" class="w-14 h-16 sm:w-16 sm:h-18 inline-block drop-shadow-sm">
        <line x1="29" y1="32" x2="29" y2="60" stroke="#16a34a" stroke-width="4" stroke-linecap="round" />
        <circle cx="29" cy="12" r="9" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
        <circle cx="43" cy="22" r="9" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
        <circle cx="38" cy="36" r="9" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
        <circle cx="20" cy="36" r="9" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
        <circle cx="15" cy="22" r="9" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
        <circle cx="29" cy="26" r="8" fill="#facc15" stroke="#a16207" stroke-width="2" />
      </svg>`;

    const renderPropPetalSVG = () => `
      <svg viewBox="0 0 24 28" class="w-5 h-6 sm:w-6 sm:h-7 inline-block">
        <ellipse cx="12" cy="14" rx="8" ry="11" fill="#f472b6" stroke="#9d174d" stroke-width="1.8" />
      </svg>`;

    const renderPropEuroSVG = () => `
      <svg viewBox="0 0 36 36" class="w-8 h-8 sm:w-9 sm:h-9 inline-block drop-shadow-sm">
        <circle cx="18" cy="18" r="15" fill="#facc15" stroke="#854d0e" stroke-width="2.2" />
        <circle cx="18" cy="18" r="11" fill="#fef08a" stroke="#a16207" stroke-width="1.2" />
        <text x="18" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="#713f12">1€</text>
      </svg>`;

    const renderPropEggCartonSVG = () => `
      <svg viewBox="0 0 70 50" class="w-16 h-12 sm:w-20 sm:h-14 inline-block drop-shadow-sm">
        <rect x="6" y="14" width="58" height="30" rx="6" fill="#d6d3d1" stroke="#57534e" stroke-width="2.5" />
        <circle cx="21" cy="24" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
        <circle cx="35" cy="24" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
        <circle cx="49" cy="24" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
        <circle cx="21" cy="36" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
        <circle cx="35" cy="36" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
        <circle cx="49" cy="36" r="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.5" />
      </svg>`;

    const renderPropEggSVG = () => `
      <svg viewBox="0 0 24 28" class="w-5 h-6 sm:w-6 sm:h-7 inline-block">
        <ellipse cx="12" cy="15" rx="8.5" ry="10.5" fill="#fef3c7" stroke="#92400e" stroke-width="1.8" />
      </svg>`;

    const props = [
      { id: 'quaderni', item: 'quaderni', sing: 'quaderno', unit: 'euro', renderItem: renderPropNotebookSVG, renderUnit: renderPropEuroSVG, perOne: randInt(2, 5), baseQty: randInt(2, 4), mult: randInt(2, 5) },
      { id: 'astucci', item: 'astucci', sing: 'astuccio', unit: 'euro', renderItem: renderPropPencilCaseSVG, renderUnit: renderPropEuroSVG, perOne: randInt(5, 10), baseQty: randInt(2, 4), mult: randInt(2, 4) },
      { id: 'gelati', item: 'gelati', sing: 'gelato', unit: 'euro', renderItem: renderPropIceCreamSVG, renderUnit: renderPropEuroSVG, perOne: randInt(2, 4), baseQty: randInt(2, 5), mult: randInt(2, 4) },
      { id: 'tricicli', item: 'tricicli', sing: 'triciclo', unit: 'ruote', renderItem: renderPropTricycleSVG, renderUnit: renderPropWheelSVG, perOne: 3, baseQty: randInt(2, 5), mult: randInt(2, 4) },
      { id: 'macchinine', item: 'macchinine', sing: 'macchinina', unit: 'ruote', renderItem: renderPropCarSVG, renderUnit: renderPropWheelSVG, perOne: 4, baseQty: randInt(2, 4), mult: randInt(2, 4) },
      { id: 'camicie', item: 'camicie', sing: 'camicia', unit: 'bottoni', renderItem: renderPropShirtSVG, renderUnit: renderPropButtonSVG, perOne: randInt(4, 7), baseQty: randInt(2, 4), mult: randInt(2, 3) },
      { id: 'scatole', item: 'scatole', sing: 'scatola', unit: 'biscotti', renderItem: renderPropBoxSVG, renderUnit: renderPropCookieSVG, perOne: randInt(3, 8), baseQty: randInt(2, 4), mult: randInt(2, 3) },
      { id: 'sacchetti', item: 'sacchetti', sing: 'sacchetto', unit: 'caramelle', renderItem: renderPropBagSVG, renderUnit: renderPropCandySVG, perOne: randInt(4, 10), baseQty: randInt(2, 3), mult: randInt(2, 4) },
      { id: 'fiori', item: 'fiori', sing: 'fiore', unit: 'petali', renderItem: renderPropFlowerSVG, renderUnit: renderPropPetalSVG, perOne: 5, baseQty: randInt(2, 5), mult: randInt(2, 4) },
      { id: 'uova', item: 'confezioni', sing: 'confezione', unit: 'uova', renderItem: renderPropEggCartonSVG, renderUnit: renderPropEggSVG, perOne: 6, baseQty: randInt(2, 4), mult: randInt(2, 3) },
    ];
    const p = pickRandom(props);
    const baseTotal = p.baseQty * p.perOne;
    const targetQty = p.baseQty * p.mult;
    const expected = targetQty * p.perOne;

    // Se le icone unitarie sono troppe (es. > 16), mostra un badge compatto con il valore
    const unitVisualHtml = baseTotal <= 16
      ? `<div class="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 max-w-xs sm:max-w-sm">
          ${Array.from({ length: baseTotal }).map(() => p.renderUnit()).join('')}
        </div>`
      : `<div class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200">
          ${p.renderUnit()}
          <span class="text-xl font-black text-slate-800">× ${baseTotal} ${p.unit}</span>
        </div>`;

    const targetItemVisualHtml = targetQty <= 10
      ? `<div class="flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 max-w-sm">
          ${Array.from({ length: targetQty }).map(() => p.renderItem()).join('')}
        </div>`
      : `<div class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-200">
          ${p.renderItem()}
          <span class="text-xl font-black text-blue-800">× ${targetQty} ${p.item}</span>
        </div>`;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base text-slate-700">
          Osserva la relazione: <strong>${p.baseQty} ${p.item}</strong> = <strong>${baseTotal} ${p.unit}</strong>.<br>
          Se prendi <strong>${targetQty} ${p.item}</strong>, quanti <strong>${p.unit}</strong> ti servono?
        </p>

        <!-- Layout a due colonne: rappresentazione grande a SINISTRA, tabella a DESTRA -->
        <div class="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-5 max-w-4xl mx-auto">
          <!-- Colonna SINISTRA: oggetti ingranditi -->
          <div class="flex-1 w-full flex flex-col justify-center gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div class="flex flex-wrap items-center justify-center gap-3">
              <div class="flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200">
                ${Array.from({ length: p.baseQty }).map(() => p.renderItem()).join('')}
              </div>
              <span class="text-2xl font-black text-slate-500">=</span>
              ${unitVisualHtml}
            </div>
            <div class="flex flex-wrap items-center justify-center gap-3">
              ${targetItemVisualHtml}
              <span class="text-2xl font-black text-blue-600">=</span>
              <span class="px-5 py-2.5 rounded-xl bg-blue-50 border-2 border-dashed border-blue-400 text-lg font-black text-blue-700">? ${p.unit}</span>
            </div>
          </div>

          <!-- Colonna DESTRA: tabella -->
          <div class="shrink-0 flex items-center justify-center">
            <table class="border-collapse text-sm sm:text-base font-bold shadow-sm rounded-xl overflow-hidden">
              <thead>
                <tr class="bg-slate-100 text-slate-700">
                  <th class="border border-slate-300 px-5 py-2.5">${p.item}</th>
                  <th class="border border-slate-300 px-5 py-2.5">${p.unit}</th>
                </tr>
              </thead>
              <tbody>
                <tr id="prop-help-row" class="hidden bg-amber-50 text-amber-900">
                  <td class="border border-slate-300 px-5 py-2.5">1 (${p.sing})</td>
                  <td class="border border-slate-300 px-5 py-2.5">${p.perOne}</td>
                </tr>
                <tr class="bg-white">
                  <td class="border border-slate-300 px-5 py-2.5">${p.baseQty}</td>
                  <td class="border border-slate-300 px-5 py-2.5">${baseTotal}</td>
                </tr>
                <tr class="bg-blue-50 text-blue-900">
                  <td class="border border-slate-300 px-5 py-2.5">${targetQty}</td>
                  <td class="border border-slate-300 px-5 py-2.5">?</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div id="prop-help-box" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
          Da ${p.baseQty} a ${targetQty} moltiplichi per <strong>${p.mult}</strong> (oppure calcoli per 1 ${p.sing} = ${p.perOne} ${p.unit} e moltiplichi per ${targetQty}).
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="prop-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <span class="font-bold text-slate-700">${p.unit}</span>
          <button type="button" id="prop-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="prop-help-btn" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-bold text-sm cursor-pointer">💡 Aiuto</button>
          <button type="button" id="prop-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova attività</button>
        </div>
        <div id="prop-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('prop-new-btn').onclick = () => renderPalestraDoppi();
      document.getElementById('prop-help-btn').onclick = () => {
        document.getElementById('prop-help-row').classList.remove('hidden');
        document.getElementById('prop-help-box').classList.remove('hidden');
      };
      document.getElementById('prop-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('prop-input').value, 10);
        const fb = document.getElementById('prop-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${targetQty} ${p.item} corrispondono a ${expected} ${p.unit} (${baseTotal} × ${p.mult} = ${expected}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Clicca "Aiuto" per vedere il valore di 1 unità e come varia la tabella.`;
        }
      };
    }, 0);
  }

  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Relazioni, Travasi e Proporzioni</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="doppi-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraDoppiMode === t.id ? 'bg-[#102a43] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;
  box.querySelectorAll('.doppi-tab-btn').forEach((btn) => {
    btn.onclick = () => { palestraDoppiMode = btn.dataset.mode; renderPalestraDoppi(); };
  });
}





/* =========================================================================
   AREA 10: Il righello "spezzato" e il perimetro (robot / scala)
========================================================================= */
let palestraRighelloMode = 'spezzato';

function renderPalestraRighello() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'spezzato', label: '📏 Righello spezzato' },
    { id: 'perimetro', label: '🤖 Perimetro e scala' },
  ];

  let bodyHtml = '';
  if (palestraRighelloMode === 'spezzato') {
    const start = randInt(1, 7);       // punto di rottura del righello e inizio matita
    const length = randInt(9, 12);     // lunghezza reale della matita
    const end = start + length;        // dove arriva la punta (max 19 cm)
    const maxCm = 20;
    const shownCm = maxCm - start;

    // Geometria SVG esatta: 1 cm = 36 px
    const pxPerCm = 36;
    const padX = 28;
    const totalW = padX * 2 + 20 * pxPerCm;
    const rulerStartX = padX + start * pxPerCm;
    const xStart = rulerStartX;
    const xEnd = padX + end * pxPerCm;
    const rulerWidth = shownCm * pxPerCm + 16;

    const pencilH = 26;
    const pencilY = 18;
    const tipLen = 22;
    const bodyEnd = xEnd - tipLen;
    const rulerY = 58;

    let ticksSvg = '';
    for (let cm = start; cm <= maxCm; cm++) {
      const x = padX + cm * pxPerCm;
      const isEndpoint = cm === start || cm === end;
      ticksSvg += `
        <line x1="${x}" y1="${rulerY}" x2="${x}" y2="${rulerY + 18}"
          stroke="${isEndpoint ? '#dc2626' : '#0f172a'}" stroke-width="${isEndpoint ? 2.5 : 2}" />
        <text x="${x}" y="${rulerY + 34}" text-anchor="middle"
          font-size="13" font-weight="${isEndpoint ? '900' : '700'}"
          fill="${isEndpoint ? '#dc2626' : '#1e293b'}">${cm}</text>
      `;
      if (cm < maxCm) {
        const xm = x + pxPerCm / 2;
        ticksSvg += `<line x1="${xm}" y1="${rulerY}" x2="${xm}" y2="${rulerY + 10}" stroke="#64748b" stroke-width="1.2" />`;
      }
    }

    const rulerPath = `
      M ${rulerStartX} ${rulerY}
      L ${rulerStartX + rulerWidth} ${rulerY}
      L ${rulerStartX + rulerWidth} ${rulerY + 44}
      L ${rulerStartX} ${rulerY + 44}
      L ${rulerStartX - 8} ${rulerY + 33}
      L ${rulerStartX - 1} ${rulerY + 22}
      L ${rulerStartX - 9} ${rulerY + 11}
      Z
    `;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base text-slate-700 font-semibold">
          Il righello è rotto e non parte da 0! Quanto è lunga la matita?
        </p>
        <div class="overflow-x-auto p-4 rounded-2xl border border-slate-200 bg-slate-50">
          <svg viewBox="0 0 ${totalW} 112" class="w-full max-w-3xl h-auto mx-auto block select-none">
            <line x1="${xStart}" y1="${pencilY}" x2="${xStart}" y2="${rulerY}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3" />
            <line x1="${xEnd}" y1="${pencilY + pencilH / 2}" x2="${xEnd}" y2="${rulerY}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3" />

            <rect x="${xStart}" y="${pencilY}" width="12" height="${pencilH}" rx="3" fill="#f43f5e" stroke="#881337" stroke-width="1.5" />
            <rect x="${xStart + 10}" y="${pencilY}" width="10" height="${pencilH}" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
            <rect x="${xStart + 20}" y="${pencilY}" width="${Math.max(10, bodyEnd - (xStart + 20))}" height="${pencilH}" fill="#facc15" stroke="#a16207" stroke-width="1.5" />
            <line x1="${xStart + 20}" y1="${pencilY + 9}" x2="${bodyEnd}" y2="${pencilY + 9}" stroke="#eab308" stroke-width="1.5" />
            <line x1="${xStart + 20}" y1="${pencilY + 17}" x2="${bodyEnd}" y2="${pencilY + 17}" stroke="#ca8a04" stroke-width="1.5" />
            <polygon points="${bodyEnd},${pencilY} ${xEnd},${pencilY + pencilH / 2} ${bodyEnd},${pencilY + pencilH}" fill="#fde68a" stroke="#92400e" stroke-width="1.5" stroke-linejoin="round" />
            <polygon points="${xEnd - 8},${pencilY + pencilH / 2 - 4.7} ${xEnd},${pencilY + pencilH / 2} ${xEnd - 8},${pencilY + pencilH / 2 + 4.7}" fill="#1e293b" />

            <path d="${rulerPath}" fill="#fef9c3" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round" />
            <line x1="${rulerStartX}" y1="${rulerY}" x2="${padX + maxCm * pxPerCm}" y2="${rulerY}" stroke="#0f172a" stroke-width="2" />
            ${ticksSvg}
          </svg>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="rig-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <span class="font-bold text-slate-700">cm</span>
          <button type="button" id="rig-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="rig-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova misura</button>
        </div>
        <div id="rig-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('rig-new-btn').onclick = () => renderPalestraRighello();
      document.getElementById('rig-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('rig-input').value, 10);
        const fb = document.getElementById('rig-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === length) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! La matita va da ${start} cm a ${end} cm, quindi è lunga ${end} − ${start} = ${length} cm.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Guarda dove inizia (${start} cm) e dove finisce (${end} cm) la matita, poi calcola la differenza.`;
        }
      };
    }, 0);
  } else {
    // Catalogo di figure: poligoni classici + figure irregolari su griglia
    const shapesCatalog = [
      () => {
        const w = randInt(2, 5);
        const h = randInt(2, 4);
        const cells = [];
        for (let r = 0; r < h; r++) {
          for (let c = 0; c < w; c++) cells.push([r, c]);
        }
        return { name: w === h ? `quadrato (${w} × ${h})` : `rettangolo (${w} × ${h})`, cells };
      },
      {
        name: 'figura a L',
        cells: [[0,0],[1,0],[2,0],[3,0],[3,1],[3,2]],
      },
      {
        name: 'figura a scalino',
        cells: [[0,0],[1,0],[1,1],[2,0],[2,1],[2,2]],
      },
      {
        name: 'figura a T',
        cells: [[0,0],[0,1],[0,2],[1,1],[2,1]],
      },
      {
        name: 'figura a croce',
        cells: [[0,1],[1,0],[1,1],[1,2],[2,1]],
      },
      {
        name: 'figura a C',
        cells: [[0,0],[0,1],[0,2],[1,0],[2,0],[2,1],[2,2]],
      },
    ];

    const picked = pickRandom(shapesCatalog);
    const shape = typeof picked === 'function' ? picked() : picked;
    const cellSet = new Set(shape.cells.map(([r, c]) => `${r},${c}`));

    const maxR = Math.max(...shape.cells.map(([r]) => r)) + 1;
    const maxC = Math.max(...shape.cells.map(([, c]) => c)) + 1;

    // Estrae automaticamente tutti i lati esterni (il contorno/perimetro) della figura
    const edges = [];
    shape.cells.forEach(([r, c]) => {
      if (!cellSet.has(`${r - 1},${c}`)) edges.push({ x1: c, y1: r, x2: c + 1, y2: r });       // sopra
      if (!cellSet.has(`${r + 1},${c}`)) edges.push({ x1: c, y1: r + 1, x2: c + 1, y2: r + 1 }); // sotto
      if (!cellSet.has(`${r},${c - 1}`)) edges.push({ x1: c, y1: r, x2: c, y2: r + 1 });       // sinistra
      if (!cellSet.has(`${r},${c + 1}`)) edges.push({ x1: c + 1, y1: r, x2: c + 1, y2: r + 1 }); // destra
    });

    const perim = edges.length;
    const askDouble = pickRandom([true, false]);
    const expected = askDouble ? perim * 2 : perim;

    const cellSize = 36;
    const pad = 20;
    const svgW = maxC * cellSize + pad * 2;
    const svgH = maxR * cellSize + pad * 2;

    const rectsSvg = shape.cells.map(([r, c]) => `
      <rect x="${pad + c * cellSize}" y="${pad + r * cellSize}" width="${cellSize}" height="${cellSize}"
        fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    `).join('');

    const edgesSvg = edges.map((e, i) => {
      const x1 = pad + e.x1 * cellSize;
      const y1 = pad + e.y1 * cellSize;
      const x2 = pad + e.x2 * cellSize;
      const y2 = pad + e.y2 * cellSize;
      return `
        <g class="perim-edge-group cursor-pointer" data-idx="${i}">
          <!-- Linea invisibile più spessa per facilitare il click / tocco su LIM -->
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="18" stroke-linecap="round" />
          <!-- Bordo visibile del lato del quadretto -->
          <line class="perim-edge-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
            stroke="#64748b" stroke-width="5" stroke-linecap="round" />
        </g>
      `;
    }).join('');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">
          ${askDouble
            ? `Un robot percorre il contorno di questa <strong>${shape.name}</strong>. Se <strong>raddoppi tutti i lati</strong>, quanti passi farà?`
            : `Conta i passi del robot lungo tutto il contorno (perimetro) di questa <strong>${shape.name}</strong>:`}
        </p>

        <div class="text-xs font-semibold text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-xl px-3 py-2 max-w-md mx-auto">
          💡 <strong>Aiuto interattivo:</strong> clicca ogni lato del bordo per colorarlo di <strong>rosso</strong>. Quando torni al punto di partenza tutto il perimetro diventerà <strong>verde</strong>!
        </div>

        <div class="flex flex-col items-center gap-2 p-4 rounded-2xl border border-slate-200 bg-slate-50">
          <svg id="perim-svg" viewBox="0 0 ${svgW} ${svgH}" class="max-w-full h-auto block select-none" style="max-height: 220px;">
            ${rectsSvg}
            ${edgesSvg}
          </svg>
          <div class="flex items-center justify-center gap-3 text-xs font-bold">
            <span id="perim-counter" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
              Lati cliccati: 0 
            </span>
            <button type="button" id="perim-reset-edges" class="px-3 py-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 cursor-pointer transition">
              ↺ Azzera contorno
            </button>
          </div>
          <div id="perim-complete-msg" class="hidden text-xs font-extrabold text-emerald-700">
            ✅ Giro completato! Hai colorato tutto il perimetro (${perim} passi).
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="perim-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <span class="font-bold text-slate-700">passi</span>
          <button type="button" id="perim-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="perim-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuova figura</button>
        </div>
        <div id="perim-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      const clickedEdges = new Set();
      const counterEl = document.getElementById('perim-counter');
      const completeEl = document.getElementById('perim-complete-msg');
      const edgeGroups = box.querySelectorAll('.perim-edge-group');

      const updateEdgesUI = () => {
        const isDone = clickedEdges.size === perim;
        counterEl.textContent = `Lati cliccati: ${clickedEdges.size}`;
        completeEl.classList.toggle('hidden', !isDone);

        edgeGroups.forEach((g) => {
          const idx = Number(g.dataset.idx);
          const line = g.querySelector('.perim-edge-line');
          if (isDone) {
            line.setAttribute('stroke', '#16a34a'); // verde quando si completa il giro
            line.setAttribute('stroke-width', '6');
          } else if (clickedEdges.has(idx)) {
            line.setAttribute('stroke', '#dc2626'); // rosso ogni lato cliccato
            line.setAttribute('stroke-width', '6');
          } else {
            line.setAttribute('stroke', '#64748b'); // grigio iniziale
            line.setAttribute('stroke-width', '5');
          }
        });
      };

      edgeGroups.forEach((g) => {
        g.onclick = () => {
          const idx = Number(g.dataset.idx);
          if (clickedEdges.has(idx)) {
            clickedEdges.delete(idx);
          } else {
            clickedEdges.add(idx);
          }
          updateEdgesUI();
        };
      });

      document.getElementById('perim-reset-edges').onclick = () => {
        clickedEdges.clear();
        updateEdgesUI();
      };

      document.getElementById('perim-new-btn').onclick = () => renderPalestraRighello();
      document.getElementById('perim-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('perim-input').value, 10);
        const fb = document.getElementById('perim-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = askDouble
            ? `Esatto! Il perimetro iniziale è ${perim} passi; raddoppiando tutti i lati diventa ${expected} passi.`
            : `Esatto! Il perimetro della ${shape.name} è proprio ${perim} passi.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = askDouble
            ? `Riprova! Prima conta tutti i lati esterni (${perim} passi), poi raddoppia il risultato.`
            : `Riprova! Usa l'aiuto interattivo cliccando ogni singolo lato del contorno per contarli tutti.`;
        }
      };
    }, 0);
  }

  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Righello e Perimetri</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="rig-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraRighelloMode === t.id ? 'bg-[#102a43] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;
  box.querySelectorAll('.rig-tab-btn').forEach((btn) => {
    btn.onclick = () => { palestraRighelloMode = btn.dataset.mode; renderPalestraRighello(); };
  });
}


function renderAnalogClockSVG(hours, minutes, label, accentColor = '#0f172a') {
  const h = hours % 12;
  const hourAngle = (h + minutes / 60) * 30;
  const minAngle = minutes * 6;

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? 74 : 79;
    const r2 = 84;
    const x1 = 100 + Math.cos(a) * r1;
    const y1 = 100 + Math.sin(a) * r1;
    const x2 = 100 + Math.cos(a) * r2;
    const y2 = 100 + Math.sin(a) * r2;
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
      stroke="${isHour ? '#0f172a' : '#94a3b8'}" stroke-width="${isHour ? 3 : 1.5}" stroke-linecap="round" />`;
  }

  let nums = '';
  for (let n = 1; n <= 12; n++) {
    const a = (n * 30 - 90) * (Math.PI / 180);
    const x = 100 + Math.cos(a) * 60;
    const y = 100 + Math.sin(a) * 60;
    nums += `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle"
      font-size="14" font-weight="800" fill="#0f172a">${n}</text>`;
  }

  return `
    <div class="flex flex-col items-center gap-2">
      <span class="text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-slate-100 text-slate-700">
        ${label}
      </span>
      <svg viewBox="0 0 200 200" class="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-sm">
        <circle cx="100" cy="100" r="92" fill="#ffffff" stroke="${accentColor}" stroke-width="5" />
        ${ticks}
        ${nums}
        <line x1="100" y1="100" x2="100" y2="54" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round"
          transform="rotate(${hourAngle} 100 100)" />
        <line x1="100" y1="100" x2="100" y2="32" stroke="#e11d48" stroke-width="4" stroke-linecap="round"
          transform="rotate(${minAngle} 100 100)" />
        <circle cx="100" cy="100" r="6" fill="#0f172a" />
        <circle cx="100" cy="100" r="2.5" fill="#ffffff" />
      </svg>
    </div>
  `;
}

function renderDigitalClockHTML(hours, minutes, label, accentClass = 'border-slate-700') {
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  return `
    <div class="flex flex-col items-center gap-2">
      <span class="text-xs font-extrabold uppercase tracking-wide px-3 py-1 rounded-full bg-slate-100 text-slate-700">
        ${label}
      </span>
      <div class="w-40 sm:w-48 h-28 sm:h-32 rounded-2xl bg-slate-900 border-4 ${accentClass} shadow-md flex items-center justify-center">
        <span class="font-mono text-4xl sm:text-5xl font-black tracking-wider text-emerald-400">
          ${hh}:${mm}
        </span>
      </div>
    </div>
  `;
}


/* =========================================================================
   AREA 11: Orologi (analogico/digitale: durata, fine, inizio) e altezze
========================================================================= */
let palestraTempoMode = 'orologio';   // 'orologio' | 'termometro'
let tempoClockTask = 'durata';        // 'durata' | 'fine' | 'inizio'
let isDigitalClock = false;
let currentTempoQ = null;
let currentPalazzoQ = null;
let showPalazzoHelp = false;

function generateTempoQuestion() {
  const startH = randInt(13, 18);
  const startM = pickRandom([0, 10, 15, 20, 30, 45]);
  const durM = pickRandom([20, 30, 40, 45, 60, 70, 75, 90, 105, 120]);
  const endTotal = startH * 60 + startM + durM;
  const endH = Math.floor(endTotal / 60);
  const endM = endTotal % 60;
  const options = shuffleArray([durM, durM + 10, Math.max(10, durM - 10), durM + 30]);
  return { startH, startM, durM, endH, endM, options, solved: false };
}

function generatePalazzoQuestion() {
  const floors = randInt(3, 8);
  const floorH = pickRandom([3, 4]);
  return { floors, floorH, expected: floors * floorH };
}

function formatDurationLabel(durM) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  if (durM === 15) return pick(['15 minuti', "un quarto d'ora"]);
  if (durM === 30) return pick(['30 minuti', "mezz'ora"]);
  if (durM === 45) return pick(['45 minuti', "tre quarti d'ora"]);
  if (durM === 60) return pick(['60 minuti', '1 ora']);
  if (durM === 120) return pick(['120 minuti', '2 ore']);

  if (durM > 60 && durM <= 90) {
    const h = Math.floor(durM / 60);
    const m = durM % 60;
    if (m === 15) {
      return pick([`${durM} minuti`, `${h} ora e 15 minuti`, `${h} ora e un quarto`]);
    }
    if (m === 30) {
      return pick([`${durM} minuti`, `${h} ora e 30 minuti`, `${h} ora e mezza`]);
    }
    return pick([`${durM} minuti`, `${h} ora e ${m} minuti`]);
  }

  return `${durM} minuti`;
}

function generateTempoQuestion() {
  // Ora di inizio (07:00 - 20:55) con minuti multipli di 5
  const startH = 7 + Math.floor(Math.random() * 14);
  const startM = Math.floor(Math.random() * 12) * 5;

  // Durate possibili: da 5 a 90 min (multipli di 5) + 120 min (2 ore)
  const durations = [];
  for (let d = 5; d <= 90; d += 5) durations.push(d);
  durations.push(120);

  const durM = durations[Math.floor(Math.random() * durations.length)];

  // Calcolo ora di fine
  const totalEnd = startH * 60 + startM + durM;
  const endH = Math.floor(totalEnd / 60) % 24;
  const endM = totalEnd % 60;

  // Generazione 4 opzioni uniche per l'esercizio "1. Quanto dura?"
  const opts = new Set([durM]);
  while (opts.size < 4) {
    const delta = (Math.floor(Math.random() * 6) + 1) * 5 * (Math.random() < 0.5 ? 1 : -1);
    const cand = durM + delta;
    if (cand >= 5 && cand <= 120 && cand !== durM) {
      opts.add(cand);
    }
  }
  const options = Array.from(opts).sort(() => Math.random() - 0.5);

  return {
    startH,
    startM,
    durM,
    durLabel: formatDurationLabel(durM), // etichetta fissata per la singola domanda
    endH,
    endM,
    options,
    solved: false,
  };
}

function renderMysteryClockPlaceholder(label, borderClass = 'border-slate-300') {
  return `
    <div class="flex flex-col items-center gap-2">
      <div class="w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-dashed ${borderClass} bg-slate-50 flex items-center justify-center shadow-inner">
        <span class="text-5xl font-black text-slate-300">?</span>
      </div>
      <span class="text-xs font-extrabold text-slate-600">${label}</span>
    </div>
  `;
}

function renderPalestraTempo(forceNew = false) {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'orologio', label: '🕒 Orologio e durate' },
    { id: 'termometro', label: '🏢 Altezze e piani' },
  ];

  let bodyHtml = '';
  if (palestraTempoMode === 'orologio') {
    if (!currentTempoQ || forceNew) {
      currentTempoQ = generateTempoQuestion();
    }
    const q = currentTempoQ;
    const { startH, startM, durM, endH, endM, options, solved } = q;
    const fmt = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const durLabel = q.durLabel || formatDurationLabel(durM);

    const taskTabs = [
      { id: 'durata', label: '1. Quanto dura?' },
      { id: 'fine', label: '2. Quando finisce?' },
      { id: 'inizio', label: '3. Quando è iniziata?' },
      { id: 'libero', label: '4. Orologio libero' }, // <--- AGGIUNGI SOLO QUESTA RIGA
    ];

    const subTabsHtml = `
      <div class="flex flex-wrap justify-center gap-2">
        ${taskTabs.map((t) => `
          <button type="button" data-task="${t.id}"
            class="tempo-task-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition border ${
              tempoClockTask === t.id
                ? 'bg-teal-700 border-teal-800 text-white shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }">${t.label}</button>
        `).join('')}
      </div>
    `;

    const toggleClockBtnHtml = `
      <div class="flex justify-center">
        <button type="button" id="toggle-clock-mode"
          class="px-4 py-2 rounded-xl border-2 border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs sm:text-sm font-bold cursor-pointer transition">
          ${isDigitalClock ? '🕰️ Passa agli orologi a lancette' : '🔢 Passa agli orologi digitali'}
        </button>
      </div>
    `;

    const startClockHtml = isDigitalClock
      ? renderDigitalClockHTML(startH, startM, 'Inizio attività', 'border-blue-500')
      : renderAnalogClockSVG(startH, startM, 'Inizio attività', '#2563eb');

    const endClockHtml = isDigitalClock
      ? renderDigitalClockHTML(endH, endM, 'Fine attività', 'border-emerald-500')
      : renderAnalogClockSVG(endH, endM, 'Fine attività', '#059669');

    if (tempoClockTask === 'durata') {
      // --- ESERCIZIO 1: QUANTO DURA? ---
      bodyHtml = `
        <div class="space-y-4 text-center">
          ${subTabsHtml}
          ${toggleClockBtnHtml}

          <div class="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 my-4">
            ${startClockHtml}
            <div class="hidden sm:flex text-3xl font-black text-slate-300">→</div>
            ${endClockHtml}
          </div>

          <p class="text-sm text-slate-600">
            L'attività inizia alle <strong class="text-slate-900">${fmt(startH, startM)}</strong> e finisce alle <strong class="text-slate-900">${fmt(endH, endM)}</strong>.
          </p>
          <p class="text-sm font-bold text-slate-800">Quanti <strong>minuti</strong> dura in tutto?</p>
          <div class="flex flex-wrap justify-center gap-3">
            ${options.map((opt) => `
              <button type="button" data-val="${opt}" class="tempo-opt-btn px-5 py-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 font-black text-base cursor-pointer transition">
                ${opt} min
              </button>`).join('')}
          </div>
          <button type="button" id="tempo-new-btn" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer">🔄 Nuovo orario</button>
          <div id="tempo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;
    } else if (tempoClockTask === 'fine') {
      // --- ESERCIZIO 2: QUANDO FINISCE? ---
      bodyHtml = `
        <div class="space-y-4 text-center">
          ${subTabsHtml}
          ${toggleClockBtnHtml}

          <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 my-4">
            ${startClockHtml}
            <div class="flex flex-col items-center gap-1 px-4 py-2 rounded-2xl bg-amber-50 border-2 border-amber-200">
              <span class="text-xs font-extrabold uppercase text-amber-800">Aggiungi</span>
              <span class="text-base sm:text-lg font-black text-amber-900">+ ${durLabel}</span>
            </div>
            ${solved ? endClockHtml : renderMysteryClockPlaceholder('Fine attività', 'border-emerald-400')}
          </div>

          <p class="text-sm text-slate-700">
            L'attività inizia alle <strong class="text-slate-900">${fmt(startH, startM)}</strong> e dura <strong class="text-amber-800">${durLabel}</strong>.<br>
            <strong class="text-slate-900">A che ora finisce?</strong>
          </p>

          <div class="flex flex-wrap items-center justify-center gap-2">
            <input id="tempo-h-input" type="number" min="0" max="23" placeholder="hh" class="w-16 h-12 text-center rounded-xl border-2 border-emerald-400 bg-emerald-50/40 font-black text-xl" />
            <span class="font-black text-2xl text-slate-700">:</span>
            <input id="tempo-m-input" type="number" min="0" max="59" placeholder="mm" class="w-16 h-12 text-center rounded-xl border-2 border-emerald-400 bg-emerald-50/40 font-black text-xl" />
            <button type="button" id="tempo-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
            <button type="button" id="tempo-new-btn" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuovo orario</button>
          </div>
          <div id="tempo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;
        } else if (tempoClockTask === 'inizio') {
      // --- ESERCIZIO 3: QUANDO È INIZIATA? ---

      bodyHtml = `
        <div class="space-y-4 text-center">
          ${subTabsHtml}
          ${toggleClockBtnHtml}

          <div class="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 my-4">
            ${solved ? startClockHtml : renderMysteryClockPlaceholder('Inizio attività', 'border-blue-400')}
            <div class="flex flex-col items-center gap-1 px-4 py-2 rounded-2xl bg-rose-50 border-2 border-rose-200">
              <span class="text-xs font-extrabold uppercase text-rose-800">Indietro di</span>
              <span class="text-base sm:text-lg font-black text-rose-900">− ${durLabel}</span>
            </div>
            ${endClockHtml}
          </div>

          <p class="text-sm text-slate-700">
            L'attività è finita alle <strong class="text-slate-900">${fmt(endH, endM)}</strong> ed è durata <strong class="text-rose-800">${durLabel}</strong>.<br>
            <strong class="text-slate-900">A che ora è iniziata?</strong>
          </p>

          <div class="flex flex-wrap items-center justify-center gap-2">
            <input id="tempo-h-input" type="number" min="0" max="23" placeholder="hh" class="w-16 h-12 text-center rounded-xl border-2 border-blue-400 bg-blue-50/40 font-black text-xl" />
            <span class="font-black text-2xl text-slate-700">:</span>
            <input id="tempo-m-input" type="number" min="0" max="59" placeholder="mm" class="w-16 h-12 text-center rounded-xl border-2 border-blue-400 bg-blue-50/40 font-black text-xl" />
            <button type="button" id="tempo-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
            <button type="button" id="tempo-new-btn" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuovo orario</button>
          </div>
          <div id="tempo-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;
    
            } else if (tempoClockTask === 'libero') {
      // --- 4. OROLOGIO LIBERO ---
      bodyHtml = `
        <div class="space-y-4 text-center">
          ${subTabsHtml}

          <div class="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-4 sm:p-5 flex flex-col items-center gap-4 shadow-sm">
            <div class="text-center">
              <h3 class="text-lg sm:text-xl font-black text-slate-900">Orologio Interattivo</h3>
              <p class="text-xs text-slate-500">Scegli un orario o sposta le lancette con i pulsanti!</p>
            </div>

            <!-- Orologio Analogico e Digitale affiancati -->
            <div class="flex flex-row flex-wrap items-center justify-center gap-5 sm:gap-10 w-full">
              <div id="big-analog-clock-container"></div>
              <div id="big-digital-clock-container"></div>
            </div>

            <!-- Combo Ore e Minuti (più compatta) -->
            <div class="w-full max-w-md bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-center gap-3">
              <span class="text-[11px] font-extrabold uppercase tracking-wide text-slate-600">
                Imposta:
              </span>
              <div class="flex items-center gap-1.5">
                <label for="combo-hours" class="text-xs font-bold text-slate-700">Ore</label>
                <select id="combo-hours" class="px-2.5 py-1 rounded-xl border-2 border-slate-300 bg-white text-sm font-bold text-slate-800 cursor-pointer"></select>
              </div>
              <span class="font-black text-lg text-slate-400">:</span>
              <div class="flex items-center gap-1.5">
                <label for="combo-minutes" class="text-xs font-bold text-slate-700">Minuti</label>
                <select id="combo-minutes" class="px-2.5 py-1 rounded-xl border-2 border-slate-300 bg-white text-sm font-bold text-slate-800 cursor-pointer"></select>
              </div>
            </div>

            <!-- Controlli Avanti / Indietro affiancati -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              <!-- ORE (1..12) -->
              <div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-3 flex flex-col items-center gap-2">
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    Sposta Ore
                  </span>
                  <select id="step-hours" class="px-2 py-0.5 rounded-lg border border-blue-300 bg-white text-xs font-bold text-blue-900 cursor-pointer">
                    <option value="1">1 ora</option>
                    <option value="2">2 ore</option>
                    <option value="3">3 ore</option>
                    <option value="4">4 ore</option>
                    <option value="5">5 ore</option>
                    <option value="6">6 ore</option>
                    <option value="7">7 ore</option>
                    <option value="8">8 ore</option>
                    <option value="9">9 ore</option>
                    <option value="10">10 ore</option>
                    <option value="11">11 ore</option>
                    <option value="12">12 ore</option>
                  </select>
                </div>
                <div class="flex items-center gap-2 w-full">
                  <button id="btn-hour-back" type="button" class="flex-1 py-1.5 px-3 rounded-xl bg-white border-2 border-blue-300 text-blue-800 font-extrabold text-xs hover:bg-blue-100 cursor-pointer">◀ Indietro</button>
                  <button id="btn-hour-fwd" type="button" class="flex-1 py-1.5 px-3 rounded-xl bg-blue-600 border-2 border-blue-600 text-white font-extrabold text-xs hover:bg-blue-700 cursor-pointer">Avanti ▶</button>
                </div>
              </div>

              <!-- MINUTI (1..10, 15..60) -->
              <div class="bg-rose-50/70 border border-rose-200 rounded-2xl p-3 flex flex-col items-center gap-2">
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                    Sposta Minuti
                  </span>
                  <select id="step-minutes" class="px-2 py-0.5 rounded-lg border border-rose-300 bg-white text-xs font-bold text-rose-900 cursor-pointer">
                    <option value="1">1 min</option>
                    <option value="2">2 min</option>
                    <option value="3">3 min</option>
                    <option value="4">4 min</option>
                    <option value="5" selected>5 min</option>
                    <option value="6">6 min</option>
                    <option value="7">7 min</option>
                    <option value="8">8 min</option>
                    <option value="9">9 min</option>
                    <option value="10">10 min</option>
                    <option value="15">15 min</option>
                    <option value="20">20 min</option>
                    <option value="25">25 min</option>
                    <option value="30">30 min</option>
                    <option value="35">35 min</option>
                    <option value="40">40 min</option>
                    <option value="45">45 min</option>
                    <option value="50">50 min</option>
                    <option value="55">55 min</option>
                    <option value="60">60 min</option>
                  </select>
                </div>
                <div class="flex items-center gap-2 w-full">
                  <button id="btn-min-back" type="button" class="flex-1 py-1.5 px-3 rounded-xl bg-white border-2 border-rose-300 text-rose-800 font-extrabold text-xs hover:bg-rose-100 cursor-pointer">◀ Indietro</button>
                  <button id="btn-min-fwd" type="button" class="flex-1 py-1.5 px-3 rounded-xl bg-rose-600 border-2 border-rose-600 text-white font-extrabold text-xs hover:bg-rose-700 cursor-pointer">Avanti ▶</button>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }


    setTimeout(() => {
      // Sotto-menu 3 esercizi
      box.querySelectorAll('.tempo-task-btn').forEach((btn) => {
        btn.onclick = () => {
          tempoClockTask = btn.dataset.task;
          renderPalestraTempo(true);
        };
      });

      const toggleClockBtn = document.getElementById('toggle-clock-mode');
      if (toggleClockBtn) {
        toggleClockBtn.onclick = () => {
          isDigitalClock = !isDigitalClock;
          renderPalestraTempo(false);
        };
      }

      document.getElementById('tempo-new-btn').onclick = () => renderPalestraTempo(true);

      // Gestione verifica Esercizio 1 (Quanto dura?)
      if (tempoClockTask === 'durata') {
        box.querySelectorAll('.tempo-opt-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('tempo-feedback');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (Number(btn.dataset.val) === durM) {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = `Esatto! Da ${fmt(startH, startM)} a ${fmt(endH, endM)} passano ${durM} minuti.`;
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = `Riprova! Conta prima fino all'ora piena e poi i minuti rimanenti.`;
            }
          };
        });
      }

      // Gestione verifica Esercizio 2 (Fine) ed Esercizio 3 (Inizio)
      const checkBtn = document.getElementById('tempo-check-btn');
      if (checkBtn) {
        checkBtn.onclick = () => {
          const hVal = parseInt(document.getElementById('tempo-h-input').value, 10);
          const mVal = parseInt(document.getElementById('tempo-m-input').value, 10);
          const isFine = tempoClockTask === 'fine';
          const targetH = isFine ? endH : startH;
          const targetM = isFine ? endM : startM;

          if (hVal === targetH && mVal === targetM) {
            q.solved = true;
            renderPalestraTempo(false);
            const fb2 = document.getElementById('tempo-feedback');
            fb2.classList.remove('hidden', 'bg-red-50', 'text-red-800');
            fb2.classList.add('bg-emerald-50', 'text-emerald-800');
            fb2.textContent = isFine
              ? `Esatto! ${fmt(startH, startM)} + ${durLabel} = ${fmt(endH, endM)}.`
              : `Bravissimo! ${fmt(endH, endM)} − ${durLabel} = ${fmt(startH, startM)}.`;
          } else {
            const fb = document.getElementById('tempo-feedback');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800');
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = isFine
              ? `Riprova! Aggiungi prima le ore (se ci sono) e poi i minuti a ${fmt(startH, startM)}.`
              : `Riprova! Torna indietro partendo da ${fmt(endH, endM)}: togli prima i minuti fino all'ora piena!`;
          }
        };
      }
    }, 0);
  } else {
    if (!currentPalazzoQ || forceNew) {
      currentPalazzoQ = generatePalazzoQuestion();
      showPalazzoHelp = false;
    }
    const { floors, floorH, expected } = currentPalazzoQ;

    const floorRowsHtml = Array.from({ length: floors }).map((_, i) => {
      const numPiano = i + 1;
      const isGround = i === 0;
      return `
        <div class="flex items-center justify-center gap-3">
          <div class="w-8 text-right text-sm font-black text-slate-700">${numPiano}</div>
          <div class="relative w-40 h-9 ${isGround ? 'bg-amber-200' : 'bg-amber-100'} border-x-2 border-t border-slate-700 flex items-center justify-around px-3 shadow-inner">
            ${isGround
              ? `
                <div class="w-5 h-5 rounded-sm bg-sky-200 border-2 border-slate-700"></div>
                <div class="w-7 h-7 self-end rounded-t-md bg-amber-800 border-2 border-b-0 border-slate-800"></div>
                <div class="w-5 h-5 rounded-sm bg-sky-200 border-2 border-slate-700"></div>
              `
              : `
                <div class="w-6 h-5 rounded-sm bg-sky-300 border-2 border-slate-700 shadow-sm"></div>
                <div class="w-6 h-5 rounded-sm bg-sky-300 border-2 border-slate-700 shadow-sm"></div>
                <div class="w-6 h-5 rounded-sm bg-sky-300 border-2 border-slate-700 shadow-sm"></div>
              `}
          </div>
          <div class="w-16 text-left text-xs font-extrabold ${showPalazzoHelp ? 'text-indigo-700' : 'invisible'}">
            ${floorH} m
          </div>
        </div>
      `;
    }).join('');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm text-slate-600">
          Un palazzo ha <strong>${floors} piani</strong>. Se ogni piano è alto circa <strong>${floorH} metri</strong>, quanto è alto il palazzo?
        </p>

        <div class="flex flex-col items-center py-2">
          <div class="flex items-center justify-center gap-3">
            <div class="w-8"></div>
            <div class="relative w-40 flex flex-col items-center -mb-[2px]">
              <svg viewBox="0 0 180 42" class="w-44 h-10 block">
                <rect x="128" y="4" width="16" height="22" rx="2" fill="#9a3412" stroke="#1e293b" stroke-width="2.5" />
                <rect x="125" y="2" width="22" height="5" rx="1" fill="#7c2d12" stroke="#1e293b" stroke-width="2" />
                <polygon points="4,40 90,4 176,40" fill="#be123c" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
                <line x1="2" y1="39" x2="178" y2="39" stroke="#881337" stroke-width="3" stroke-linecap="round" />
              </svg>
            </div>
            <div class="w-16"></div>
          </div>

          <div class="flex flex-col-reverse">
            ${floorRowsHtml}
          </div>

          <div class="flex items-center justify-center gap-3">
            <div class="w-8"></div>
            <div class="w-48 h-2.5 bg-emerald-600 rounded-full border border-emerald-800"></div>
            <div class="w-16"></div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="alt-input" type="number" placeholder="?" class="w-20 h-12 text-center rounded-xl border-2 border-amber-400 bg-amber-50/40 font-black text-xl" />
          <span class="font-bold text-slate-700">metri</span>
          <button type="button" id="alt-check-btn" class="px-5 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="alt-help-btn" class="px-4 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition ${
            showPalazzoHelp
              ? 'bg-indigo-600 border-indigo-700 text-white'
              : 'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-100'
          }">${showPalazzoHelp ? '🙈 Nascondi aiuto' : '❓ Aiuto'}</button>
          <button type="button" id="alt-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm cursor-pointer">🔄 Nuovo palazzo</button>
        </div>
        <div id="alt-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('alt-help-btn').onclick = () => {
        showPalazzoHelp = !showPalazzoHelp;
        renderPalestraTempo(false);
      };
      document.getElementById('alt-new-btn').onclick = () => renderPalestraTempo(true);
      document.getElementById('alt-check-btn').onclick = () => {
        const val = parseInt(document.getElementById('alt-input').value, 10);
        const fb = document.getElementById('alt-feedback');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === expected) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! ${floors} piani × ${floorH} m = circa ${expected} metri.`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Moltiplica il numero di piani (${floors}) per ${floorH}.`;
        }
      };
    }, 0);
  }

    box.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Orologi, Durate e Altezze</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="tempo-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraTempoMode === t.id ? 'bg-[#102a43] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  // Listener per le schede principali (Orologio e durate / Altezze e piani)
  box.querySelectorAll('.tempo-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraTempoMode = btn.dataset.mode;
      renderPalestraTempo();
    };
  });

  // Listener per le sotto-schede (1. Quanto dura? ... 4. Orologio libero)
  box.querySelectorAll('.tempo-task-btn').forEach((btn) => {
    btn.onclick = () => {
      tempoClockTask = btn.dataset.task;
      renderPalestraTempo();
    };
  });

  // Avvia l'orologio grande e simpatico quando siamo nella scheda 4
  if (palestraTempoMode === 'orologio' && tempoClockTask === 'libero') {
    initFreeClockWidget();
  }
}


let freeClockState = { hours: 10, minutes: 10 };

function renderCuteBigAnalogClockSVG(hours, minutes, label = 'GIORNO ☀️', accentColor = '#2563eb') {
  const h = hours % 12;
  const hourAngle = (h + minutes / 60) * 30;
  const minAngle = minutes * 6;

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? 73 : 78;
    const r2 = 84;
    const x1 = 100 + Math.cos(a) * r1;
    const y1 = 100 + Math.sin(a) * r1;
    const x2 = 100 + Math.cos(a) * r2;
    const y2 = 100 + Math.sin(a) * r2;
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
      stroke="${isHour ? '#1e293b' : '#cbd5e1'}" stroke-width="${isHour ? 3.5 : 1.5}" stroke-linecap="round" />`;
  }

  let nums = '';
  for (let n = 1; n <= 12; n++) {
    const a = (n * 30 - 90) * (Math.PI / 180);
    const x = 100 + Math.cos(a) * 58;
    const y = 100 + Math.sin(a) * 58;
    nums += `<text x="${x.toFixed(1)}" y="${(y + 5.5).toFixed(1)}" text-anchor="middle"
      font-size="15" font-weight="800" fill="#0f172a" font-family="sans-serif">${n}</text>`;
  }

  return `
    <div class="flex flex-col items-center gap-2">
      <span class="text-xs font-extrabold uppercase tracking-wide px-3.5 py-1 rounded-full bg-amber-100 text-amber-800">
        ${label}
      </span>
      <svg viewBox="0 0 200 200" class="w-60 h-60 sm:w-72 sm:h-72 drop-shadow-md select-none">
        <circle cx="38" cy="36" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="4" />
        <circle cx="162" cy="36" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="4" />
        <path d="M88 12 Q100 2 112 12" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" />
        <circle cx="100" cy="100" r="90" fill="#fffdf5" stroke="${accentColor}" stroke-width="6" />
        <circle cx="80" cy="116" r="3" fill="#cbd5e1" />
        <circle cx="120" cy="116" r="3" fill="#cbd5e1" />
        <ellipse cx="70" cy="122" rx="6" ry="3.5" fill="#fecdd3" opacity="0.7" />
        <ellipse cx="130" cy="122" rx="6" ry="3.5" fill="#fecdd3" opacity="0.7" />
        <path d="M88 123 Q100 133 112 123" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />
        ${ticks}
        ${nums}
        <g transform="rotate(${hourAngle} 100 100)" style="transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);">
          <line x1="100" y1="100" x2="100" y2="55" stroke="#1e40af" stroke-width="7.5" stroke-linecap="round" />
        </g>
        <g transform="rotate(${minAngle} 100 100)" style="transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);">
          <line x1="100" y1="100" x2="100" y2="30" stroke="#e11d48" stroke-width="4.5" stroke-linecap="round" />
        </g>
        <circle cx="100" cy="100" r="7" fill="#0f172a" />
        <circle cx="100" cy="100" r="3" fill="#facc15" />
      </svg>
    </div>
  `;
}

function initFreeClockWidget() {
  const comboH = document.getElementById('combo-hours');
  const comboM = document.getElementById('combo-minutes');
  if (!comboH || !comboM) return;

  comboH.innerHTML = '';
  for (let h = 0; h < 24; h++) {
    comboH.innerHTML += `<option value="${h}">${String(h).padStart(2, '0')}</option>`;
  }

  comboM.innerHTML = '';
  for (let m = 0; m < 60; m++) {
    comboM.innerHTML += `<option value="${m}">${String(m).padStart(2, '0')}</option>`;
  }

  const updateUI = () => {
    const { hours, minutes } = freeClockState;
    const label = hours >= 6 && hours < 18 ? 'GIORNO ☀️' : 'SERA / NOTTE 🌙';
    document.getElementById('big-analog-clock-container').innerHTML =
      renderCuteBigAnalogClockSVG(hours, minutes, label);
    document.getElementById('big-digital-clock-container').innerHTML =
      renderDigitalClockHTML(hours, minutes, 'Orario digitale', 'border-slate-700');
    comboH.value = hours;
    comboM.value = minutes;
  };

  const addTime = (dh, dm) => {
    let total = freeClockState.hours * 60 + freeClockState.minutes + dh * 60 + dm;
    total = ((total % 1440) + 1440) % 1440;
    freeClockState.hours = Math.floor(total / 60);
    freeClockState.minutes = total % 60;
    updateUI();
  };

  comboH.addEventListener('change', () => {
    freeClockState.hours = parseInt(comboH.value, 10);
    updateUI();
  });
  comboM.addEventListener('change', () => {
    freeClockState.minutes = parseInt(comboM.value, 10);
    updateUI();
  });

  document.getElementById('btn-hour-back').addEventListener('click', () => {
    addTime(-parseInt(document.getElementById('step-hours').value, 10), 0);
  });
  document.getElementById('btn-hour-fwd').addEventListener('click', () => {
    addTime(parseInt(document.getElementById('step-hours').value, 10), 0);
  });
  document.getElementById('btn-min-back').addEventListener('click', () => {
    addTime(0, -parseInt(document.getElementById('step-minutes').value, 10));
  });
  document.getElementById('btn-min-fwd').addEventListener('click', () => {
    addTime(0, parseInt(document.getElementById('step-minutes').value, 10));
  });

  updateUI();
}



/* =========================================================================
   AREA 12: Tangram (Drag & Drop + Rotazioni) e Rotazione 90° della griglia
========================================================================= */
function renderPalestraTangram(tab = 'tangram-figure') {
  const box = document.getElementById('palestra-content');

  box.innerHTML = `
    <div class="space-y-4">
      <!-- Selettore modalità -->
      <div class="flex flex-wrap items-center justify-center gap-2 pb-2 border-b border-slate-200">
        <button type="button" data-tab="tangram-figure"
          class="tang-tab-btn px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition border-2
          ${tab === 'tangram-figure' ? 'bg-[#102a43] text-white border-[#102a43]' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
          🧩 Ricostruisci la figura
        </button>
        <button type="button" data-tab="tangram-poligoni"
          class="tang-tab-btn px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition border-2
          ${tab === 'tangram-poligoni' ? 'bg-[#102a43] text-white border-[#102a43]' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
          📐 Costruisci poligoni
        </button>
        <button type="button" data-tab="rotazione-griglia"
          class="tang-tab-btn px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition border-2
          ${tab === 'rotazione-griglia' ? 'bg-[#102a43] text-white border-[#102a43]' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
          ↻ Rotazione 90° griglia
        </button>
      </div>
      <div id="tang-mode-area"></div>
    </div>
  `;

  box.querySelectorAll('.tang-tab-btn').forEach((btn) => {
    btn.onclick = () => renderPalestraTangram(btn.dataset.tab);
  });

  if (tab === 'rotazione-griglia') {
    renderTangramGridRotation();
  } else {
    renderTangramBoard(tab === 'tangram-poligoni' ? 'poligoni' : 'figure');
  }
}

/* --- MODALITÀ 1: Rotazione 90° della griglia (esercizio originale) --- */
function renderTangramGridRotation() {
  const area = document.getElementById('tang-mode-area');
  const size = 3;
  const symbol = pickRandom(['⭐', '🔺', '💎', '🚀', '🍀']);
  const r = randInt(0, 2);
  const c = randInt(0, 2);
  const targetIdx = c * size + (size - 1 - r);

  area.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Rotazione di 90° della Griglia</h3>
        <button type="button" id="tang-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova griglia</button>
      </div>
      <p class="text-sm text-slate-600">Se ruoti la griglia di sinistra di <strong>90° in senso orario</strong> (↻), in quale casella finisce il simbolo <strong>${symbol}</strong>? Cliccala sulla griglia vuota!</p>
      <div class="flex flex-wrap items-center justify-center gap-8">
        <div>
          <div class="text-xs font-extrabold text-slate-500 mb-2">Partenza</div>
          <div class="grid grid-cols-3 gap-1 p-2 rounded-2xl border-2 border-slate-300 bg-slate-100">
            ${Array.from({ length: 9 }).map((_, idx) => `
              <div class="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-2xl">
                ${idx === r * size + c ? symbol : ''}
              </div>`).join('')}
          </div>
        </div>
        <div class="text-3xl font-black text-slate-400">↻</div>
        <div>
          <div class="text-xs font-extrabold text-slate-500 mb-2">Dopo 90° orari</div>
          <div class="grid grid-cols-3 gap-1 p-2 rounded-2xl border-2 border-blue-400 bg-blue-50">
            ${Array.from({ length: 9 }).map((_, idx) => `
              <button type="button" data-idx="${idx}"
                class="tang-cell-btn w-12 h-12 rounded-lg bg-white hover:bg-blue-100 border border-blue-200 flex items-center justify-center text-2xl cursor-pointer transition">
              </button>`).join('')}
          </div>
        </div>
      </div>
      <div id="tang-feedback" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
    </div>
  `;

  document.getElementById('tang-new-btn').onclick = () => renderTangramGridRotation();
  area.querySelectorAll('.tang-cell-btn').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.idx);
      const fb = document.getElementById('tang-feedback');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (idx === targetIdx) {
        btn.textContent = symbol;
        btn.classList.add('bg-emerald-100', 'border-emerald-500');
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Ruotando di 90° in senso orario, ${symbol} si sposta proprio qui.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Immagina di girare il foglio come le lancette dell'orologio.`;
      }
    };
  });
}

/* --- MODALITÀ 2 & 3: Tavola Tangram interattiva (Drag & Drop + Ruota + Specchia + Soluzione) --- */
function renderTangramBoard(mode) {
  const area = document.getElementById('tang-mode-area');

  // Sagome SVG di riferimento + tracce interne di soluzione su viewBox 0 0 600 400
const templates = mode === 'figure'
  ? [
      {
        id: 'casa',
        name: 'Casa',
        tip: 'Usa 4 pezzi: il triangolo grande rosso per il tetto, il quadrato rosa a sinistra e i due triangolini a destra!',
        svg: '<polygon points="200,170 300,70 400,170 371,170 371,241 229,241 229,170" />',
        sol: `
          <polygon points="200,170 300,70 400,170" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="229,170 300,170 300,241 229,241" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="300,170 371,170 371,241" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="300,170 300,241 371,241" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'barca',
        name: 'Barca a vela',
        tip: 'Usa i due triangoli grandi per le vele; in basso usa il quadrato rosa al centro e i due triangolini ai lati per lo scafo!',
        svg: '<polygon points="295,85 295,226 154,226" /><polygon points="305,85 446,226 305,226" /><polygon points="194,236 407,236 336,307 265,307" />',
        sol: `
          <polygon points="295,85 295,226 154,226" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="305,85 446,226 305,226" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="194,236 265,236 265,307" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="265,236 336,236 336,307 265,307" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="336,236 407,236 336,307" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'freccia',
        name: 'Freccia',
        tip: 'Usa 4 pezzi: il triangolo grande rosso per la punta, i due triangolini per la parte alta dell\'asta e il quadrato rosa (ruotato di 45°) in basso!',
        svg: '<polygon points="300,80 400,180 336,180 336,322 265,322 265,180 200,180" />',
        sol: `
          <polygon points="300,80 400,180 200,180" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="265,180 336,180 265,251" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="336,180 336,251 265,251" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="265,251 336,251 336,322 265,322" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'pesce',
        name: 'Pesce',
        tip: 'Usa i due triangoli grandi per il corpo (uniti lungo il lato più lungo) e i due triangolini per la coda a destra!',
        svg: '<polygon points="280,100 380,200 280,300 180,200" /><polygon points="380,200 451,129 451,271" />',
        sol: `
          <polygon points="180,200 280,100 380,200" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="180,200 380,200 280,300" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="380,200 451,129 451,200" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="380,200 451,200 451,271" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
    ]
  : [
      {
        id: 'quadrato',
        name: 'Quadrato',
        tip: 'Ricomponi il quadrato usando tutti e 7 i pezzi del Tangram!',
        svg: '<rect x="200" y="100" width="200" height="200" />',
        sol: `
          <polygon points="200,100 400,100 300,200" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="200,100 300,200 200,300" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="400,100 400,200 350,150" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="350,150 400,200 350,250 300,200" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="300,200 350,250 250,250" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="200,300 250,250 350,250 300,300" fill="#06b6d4" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="400,200 400,300 300,300" fill="#10b981" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'triangolo',
        name: 'Triangolo',
        tip: 'Unisci i due triangoli grandi lungo uno dei lati obliqui per ottenere un triangolo perfetto.',
        svg: '<polygon points="300,129 441,270 159,270" />',
        sol: `
          <polygon points="300,129 300,270 159,270" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="300,129 441,270 300,270" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'rettangolo',
        name: 'Rettangolo',
        tip: 'Usa solo 3 pezzi: il quadrato rosa (ruotato di 45°) e i due triangoli piccoli uniti lungo il lato più lungo.',
        svg: '<rect x="229" y="165" width="142" height="71" />',
        sol: `
          <polygon points="229,165 300,165 300,236 229,236" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="300,165 371,165 300,236" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="371,165 371,236 300,236" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'rombo',
        name: 'Rombo',
        tip: 'Unisci i due triangoli grandi lungo il lato più lungo (ipotenusa): otterrai un rombo perfetto!',
        svg: '<polygon points="300,100 400,200 300,300 200,200" />',
        sol: `
          <polygon points="300,100 400,200 200,200" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="200,200 400,200 300,300" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'trapezio',
        name: 'Trapezio',
        tip: 'Usa 3 pezzi: il quadrato rosa al centro (ruotato di 45°) e i due triangoli piccoli ai suoi lati!',
        svg: '<polygon points="265,165 336,165 407,236 194,236" />',
        sol: `
          <polygon points="265,165 265,236 194,236" fill="#f59e0b" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="265,165 336,165 336,236 265,236" fill="#ec4899" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="336,165 407,236 336,236" fill="#8b5cf6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
      {
        id: 'parallelogramma',
        name: 'Parallelogramma',
        tip: 'Unisci i due triangoli grandi lungo uno dei lati più corti (cateti), uno dritto e uno capovolto!',
        svg: '<polygon points="250,150 450,150 350,250 150,250" />',
        sol: `
          <polygon points="250,150 450,150 350,250" fill="#ef4444" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
          <polygon points="250,150 350,250 150,250" fill="#3b82f6" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.5" />
        `,
      },
    ];

let currentIdx = 0;
let showSolution = false;
let showTip = false;


  const defaultPieces = () => [
    // 2 Triangoli grandi (base 200, altezza 100)
    { id: 'T1', label: 'Triangolo grande 1', color: '#ef4444', pts: '-100,-50 100,-50 0,50', x: 105, y: 75, rot: 0, flip: 1 },
    { id: 'T2', label: 'Triangolo grande 2', color: '#3b82f6', pts: '-100,-50 100,-50 0,50', x: 75, y: 215, rot: 270, flip: 1 },
    // Triangolo medio (cateti 100, ipotenusa ~141.4)
    { id: 'Tm', label: 'Triangolo medio', color: '#10b981', pts: '50,-50 50,50 -50,50', x: 515, y: 75, rot: 0, flip: 1 },
    // 2 Triangoli piccoli (base 100, altezza 50)
    { id: 't1', label: 'Triangolo piccolo 1', color: '#f59e0b', pts: '25,-50 25,50 -25,0', x: 525, y: 175, rot: 0, flip: 1 },
    { id: 't2', label: 'Triangolo piccolo 2', color: '#8b5cf6', pts: '0,-25 50,25 -50,25', x: 525, y: 255, rot: 0, flip: 1 },
    // Quadrato (diagonale 100, lato ~70.7)
    { id: 'Q', label: 'Quadrato', color: '#ec4899', pts: '0,-50 50,0 0,50 -50,0', x: 105, y: 335, rot: 0, flip: 1 },
    // Parallelogramma (base 100, altezza 50)
    { id: 'P', label: 'Parallelogramma', color: '#06b6d4', pts: '-25,-25 75,-25 25,25 -75,25', x: 505, y: 345, rot: 0, flip: 1 },
  ];

  let pieces = defaultPieces();
  let selectedId = pieces[0].id;

      function draw() {
    const tpl = templates[currentIdx];
    area.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="flex flex-wrap items-center justify-center gap-2">
          ${templates.map((t, i) => `
            <button type="button" data-tpl="${i}"
              class="tang-tpl-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition border
              ${i === currentIdx ? 'bg-fuchsia-600 text-white border-fuchsia-700' : 'bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200 hover:bg-fuchsia-100'}">
              ${t.name}
            </button>`).join('')}
        </div>

        <p class="text-xs sm:text-sm text-slate-600">
          Trascina i pezzi dentro la sagoma di <strong>${tpl.name}</strong>.
        </p>

        ${showTip ? `
          <div class="text-xs sm:text-sm text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-xl px-3 py-2 max-w-xl mx-auto">
            💬 <strong>Aiuto:</strong> ${tpl.tip}
          </div>
        ` : ''}

        <!-- Comandi sul pezzo selezionato + Pulsanti Aiuto e Soluzione -->
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button type="button" id="tang-rot-l" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold cursor-pointer">↺ Ruota −45°</button>
          <button type="button" id="tang-rot-r" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold cursor-pointer">↻ Ruota +45°</button>
          <button type="button" id="tang-tip-btn" class="px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition
            ${showTip ? 'bg-indigo-600 border-indigo-700 text-white' : 'bg-indigo-50 border-indigo-200 text-indigo-900 hover:bg-indigo-100'}">
            ${showTip ? '🙈 Nascondi aiuto' : '❓ Aiuto'}
          </button>
          <button type="button" id="tang-sol-btn" class="px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition
            ${showSolution ? 'bg-amber-400 border-amber-500 text-slate-900' : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'}">
            ${showSolution ? '🙈 Nascondi soluzione' : '💡 Soluzione'}
          </button>
          <button type="button" id="tang-reset" class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-900 text-xs font-bold cursor-pointer">🔄 Reset pezzi</button>
        </div>

        <!-- Area di lavoro SVG con Drag & Drop -->
        <div class="max-w-3xl mx-auto rounded-2xl border-2 border-slate-300 bg-slate-50 overflow-hidden shadow-inner">
          <svg id="tang-svg" viewBox="0 0 600 400" class="w-full h-auto block select-none touch-none">
            <!-- Sagoma obiettivo al centro -->
            <g fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6,4">
              ${tpl.svg}
            </g>
            <!-- Guida soluzione (visibile solo quando si clicca "Soluzione") -->
            <g id="tang-sol-layer" style="display: ${showSolution ? 'inline' : 'none'}; pointer-events: none;">
              ${tpl.sol}
            </g>
            <!-- I 7 pezzi trascinabili -->
            <g id="tang-pieces-layer">
              ${pieces.map((p) => `
                <g data-id="${p.id}" class="tang-piece cursor-grab active:cursor-grabbing"
                  transform="translate(${p.x}, ${p.y}) rotate(${p.rot})">
                  <polygon points="${p.pts}" fill="${p.color}" fill-opacity="0.92"
                    stroke="${p.id === selectedId ? '#0f172a' : '#ffffff'}"
                    stroke-width="${p.id === selectedId ? 3.5 : 2}" stroke-linejoin="round" />
                </g>`).join('')}
            </g>
          </svg>
        </div>
        <div class="text-[11px] text-slate-500">
          Suggerimento: clicca un pezzo per selezionarlo (bordo nero), poi usa i pulsanti in alto per ruotarlo.
        </div>
      </div>
    `;

    // Cambia sagoma (nasconde automaticamente aiuto e soluzione precedenti)
    area.querySelectorAll('.tang-tpl-btn').forEach((btn) => {
      btn.onclick = () => {
        currentIdx = Number(btn.dataset.tpl);
        showSolution = false;
        showTip = false;
        draw();
      };
    });

    // Toggle pulsante Aiuto
    document.getElementById('tang-tip-btn').onclick = () => {
      showTip = !showTip;
      draw();
    };

    // Toggle pulsante Soluzione
    document.getElementById('tang-sol-btn').onclick = () => {
      showSolution = !showSolution;
      draw();
    };

    const updateSelected = (fn) => {
      const p = pieces.find((x) => x.id === selectedId);
      if (p) {
        fn(p);
        draw();
      }
    };
    document.getElementById('tang-rot-l').onclick = () => updateSelected((p) => { p.rot = (p.rot - 45 + 360) % 360; });
    document.getElementById('tang-rot-r').onclick = () => updateSelected((p) => { p.rot = (p.rot + 45) % 360; });
    document.getElementById('tang-reset').onclick = () => {
      pieces = defaultPieces();
      selectedId = pieces[0].id;
      showSolution = false;
      showTip = false;
      draw();
    };

    // Drag & Drop tramite Pointer Events (funziona su PC, LIM e tablet)
    const svg = document.getElementById('tang-svg');
    let dragging = null;
    let offset = { x: 0, y: 0 };

    const getSvgPoint = (evt) => {
      const rect = svg.getBoundingClientRect();
      return {
        x: ((evt.clientX - rect.left) / rect.width) * 600,
        y: ((evt.clientY - rect.top) / rect.height) * 400,
      };
    };

    svg.querySelectorAll('.tang-piece').forEach((el) => {
      el.addEventListener('pointerdown', (evt) => {
        evt.preventDefault();
        const id = el.dataset.id;
        selectedId = id;
        const p = pieces.find((x) => x.id === id);
        if (!p) return;

        el.parentNode.appendChild(el);
        const pt = getSvgPoint(evt);
        offset = { x: pt.x - p.x, y: pt.y - p.y };
        dragging = { p, el };
        el.setPointerCapture(evt.pointerId);

        svg.querySelectorAll('.tang-piece polygon').forEach((poly) => {
          const isSel = poly.parentNode.dataset.id === selectedId;
          poly.setAttribute('stroke', isSel ? '#0f172a' : '#ffffff');
          poly.setAttribute('stroke-width', isSel ? '3.5' : '2');
        });
      });

      el.addEventListener('pointermove', (evt) => {
        if (!dragging || dragging.el !== el) return;
        const pt = getSvgPoint(evt);
        dragging.p.x = Math.max(25, Math.min(575, pt.x - offset.x));
        dragging.p.y = Math.max(25, Math.min(375, pt.y - offset.y));
        el.setAttribute('transform', `translate(${dragging.p.x}, ${dragging.p.y}) rotate(${dragging.p.rot})`);
      });

      el.addEventListener('pointerup', () => { dragging = null; });
      el.addEventListener('pointercancel', () => { dragging = null; });
    });
  }

  draw();
}


/* =========================================================================
   AREA 13: Bottega, Appello e Assemblaggio (Fattore limitante e 2 passaggi)
========================================================================= */
function renderPalestraBottega() {
  const box = document.getElementById('palestra-content');
  const mode = pickRandom(['libellule', 'appello', 'collana']);

  // Helper SVG per i pennelli in confezione (più grandi e ben visibili)
  const renderBrushPackSVG = (count, packNum) => {
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];
    const gap = Math.min(13, 88 / Math.max(count, 1));
    const startX = 60 - ((count - 1) * gap) / 2;
    const brushes = Array.from({ length: count }).map((_, i) => {
      const x = startX + i * gap;
      const col = colors[i % colors.length];
      return `
        <g transform="translate(${x.toFixed(1)}, 10)">
          <rect x="-3.4" y="18" width="6.8" height="44" rx="2.2" fill="${col}" stroke="#1e293b" stroke-width="1.2" />
          <rect x="-3.8" y="10" width="7.6" height="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.1" />
          <path d="M -3.8 10 Q 0 -2 3.8 10 Z" fill="#fef08a" stroke="#854d0e" stroke-width="1.1" />
        </g>`;
    }).join('');

    return `
      <div class="flex flex-col items-center bg-white rounded-2xl border border-slate-200 p-3 shadow-sm">
        <svg viewBox="0 0 120 115" class="w-32 h-32 sm:w-36 sm:h-36 block">
          ${brushes}
          <!-- Barattolo / Confezione -->
          <polygon points="10,60 110,60 100,108 20,108" fill="#e0f2fe" fill-opacity="0.92" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" />
          <line x1="13" y1="72" x2="107" y2="72" stroke="#38bdf8" stroke-width="2.5" />
          <text x="60" y="96" text-anchor="middle" font-size="18" font-weight="900" fill="#0369a1">${count}</text>
        </svg>
        <span class="text-xs font-bold text-slate-600 mt-1">Conf. ${packNum}</span>
      </div>`;
  };

  // Helper SVG per i singoli materiali della libellula
  const renderStickSVG = () => `
    <svg viewBox="0 0 12 38" class="w-3.5 h-10 inline-block">
      <rect x="2" y="2" width="8" height="34" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.4" />
      <line x1="6" y1="6" x2="6" y2="32" stroke="#b45309" stroke-width="1" stroke-linecap="round" />
    </svg>`;

  const renderBeadSVG = (color = '#facc15', stroke = '#a16207') => `
    <svg viewBox="0 0 24 24" class="w-6 h-6 inline-block">
      <circle cx="12" cy="12" r="9.5" fill="${color}" stroke="${stroke}" stroke-width="1.6" />
      <circle cx="9" cy="9" r="2.8" fill="#ffffff" fill-opacity="0.7" />
    </svg>`;

  const renderWingSVG = () => `
    <svg viewBox="0 0 36 22" class="w-9 h-6 inline-block">
      <ellipse cx="18" cy="11" rx="15" ry="7.5" fill="#bae6fd" fill-opacity="0.9" stroke="#0284c7" stroke-width="1.6" />
      <line x1="6" y1="11" x2="30" y2="11" stroke="#0284c7" stroke-width="1" stroke-opacity="0.6" />
    </svg>`;

  // Helper SVG per la singola farfallina della collana
  const renderButterflySVG = () => `
    <svg viewBox="0 0 36 28" class="w-9 h-7 inline-block">
      <ellipse cx="11" cy="10" rx="8" ry="6" transform="rotate(-22 11 10)" fill="#a855f7" stroke="#581c87" stroke-width="1.3" />
      <ellipse cx="25" cy="10" rx="8" ry="6" transform="rotate(22 25 10)" fill="#a855f7" stroke="#581c87" stroke-width="1.3" />
      <ellipse cx="12" cy="19" rx="6" ry="4.5" transform="rotate(18 12 19)" fill="#c084fc" stroke="#581c87" stroke-width="1.2" />
      <ellipse cx="24" cy="19" rx="6" ry="4.5" transform="rotate(-18 24 19)" fill="#c084fc" stroke="#581c87" stroke-width="1.2" />
      <rect x="16.5" y="6" width="3" height="17" rx="1.5" fill="#1e293b" />
    </svg>`;

  // Modello SVG di 1 libellula completa (più grande, con 4 perline gialle ben in risalto)
  const renderDragonflyModelSVG = () => `
    <svg viewBox="0 0 200 115" class="w-56 h-32 sm:w-64 sm:h-36 mx-auto block">
      <!-- 2 ali -->
      <ellipse cx="60" cy="48" rx="44" ry="15" transform="rotate(-14 60 48)" fill="#bae6fd" fill-opacity="0.9" stroke="#0284c7" stroke-width="2.5" />
      <ellipse cx="140" cy="48" rx="44" ry="15" transform="rotate(14 140 48)" fill="#bae6fd" fill-opacity="0.9" stroke="#0284c7" stroke-width="2.5" />
      <!-- 2 bastoncini (corpo) -->
      <rect x="93" y="12" width="14" height="46" rx="7" fill="#b45309" stroke="#451a03" stroke-width="2" />
      <rect x="93" y="58" width="14" height="46" rx="7" fill="#b45309" stroke="#451a03" stroke-width="2" />
      <!-- 4 perline gialle in risalto sul corpo -->
      <circle cx="100" cy="24" r="7.5" fill="#facc15" stroke="#854d0e" stroke-width="1.8" />
      <circle cx="100" cy="44" r="7.5" fill="#facc15" stroke="#854d0e" stroke-width="1.8" />
      <circle cx="100" cy="72" r="7.5" fill="#facc15" stroke="#854d0e" stroke-width="1.8" />
      <circle cx="100" cy="92" r="7.5" fill="#facc15" stroke="#854d0e" stroke-width="1.8" />
      <!-- Occhi -->
      <circle cx="95" cy="14" r="2.2" fill="#0f172a" />
      <circle cx="105" cy="14" r="2.2" fill="#0f172a" />
    </svg>`;

  // Modello SVG dinamico di 1 collana completa (con numero casuale di palline rosa, verdi e farfalline)
  const renderNecklaceModelSVG = (nRosa, nVerde, nFarf) => {
    const items = [
      ...Array.from({ length: nRosa }).map(() => 'rosa'),
      ...Array.from({ length: nVerde }).map(() => 'verde'),
      ...Array.from({ length: nFarf }).map(() => 'farf'),
    ];
    const total = items.length;
    const cx = 120;
    const cy = 22;
    const rx = 92;
    const ry = 76;

    const charmsSvg = items.map((type, idx) => {
      // Distribuisce gli elementi lungo la parte inferiore del filo (da 155° a 25°)
      const t = total === 1 ? 0.5 : idx / (total - 1);
      const deg = 158 - t * 136;
      const rad = (deg * Math.PI) / 180;
      const x = cx + Math.cos(rad) * rx;
      const y = cy + Math.sin(rad) * ry;

      if (type === 'rosa') {
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="#f472b6" stroke="#9d174d" stroke-width="2" />
          <circle cx="${(x - 2.8).toFixed(1)}" cy="${(y - 2.8).toFixed(1)}" r="2.5" fill="#ffffff" fill-opacity="0.7" />
        `;
      }
      if (type === 'verde') {
        return `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="#22c55e" stroke="#14532d" stroke-width="2" />
          <circle cx="${(x - 2.8).toFixed(1)}" cy="${(y - 2.8).toFixed(1)}" r="2.5" fill="#ffffff" fill-opacity="0.7" />
        `;
      }
      return `
        <g transform="translate(${(x - 16).toFixed(1)}, ${(y - 12).toFixed(1)})">
          <ellipse cx="10" cy="9" rx="7.5" ry="5.5" transform="rotate(-22 10 9)" fill="#a855f7" stroke="#581c87" stroke-width="1.3" />
          <ellipse cx="22" cy="9" rx="7.5" ry="5.5" transform="rotate(22 22 9)" fill="#a855f7" stroke="#581c87" stroke-width="1.3" />
          <ellipse cx="11" cy="17" rx="5.5" ry="4" transform="rotate(18 11 17)" fill="#c084fc" stroke="#581c87" stroke-width="1.2" />
          <ellipse cx="21" cy="17" rx="5.5" ry="4" transform="rotate(-18 21 17)" fill="#c084fc" stroke="#581c87" stroke-width="1.2" />
          <rect x="14.7" y="5" width="2.6" height="15" rx="1.3" fill="#1e293b" />
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 240 120" class="w-60 h-32 sm:w-72 sm:h-36 mx-auto block">
        <!-- Chiusura metallica in alto -->
        <circle cx="${cx}" cy="10" r="4" fill="#94a3b8" stroke="#334155" stroke-width="1.5" />
        <!-- Filo della collana -->
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#475569" stroke-width="3" />
        <!-- Ciondoli/palline sul filo -->
        ${charmsSvg}
      </svg>`;
  };

  if (mode === 'libellule') {
    const bast = randInt(3, 6) * 2;   // 2 bastoncini per libellula
    const perl = randInt(2, 5) * 4;   // 4 perline per libellula
    const ali = randInt(3, 7) * 2;    // 2 ali per libellula

    const maxFrom = {
      bastoncini: Math.floor(bast / 2),
      perline: Math.floor(perl / 4),
      ali: Math.floor(ali / 2),
    };
    const maxLib = Math.min(maxFrom.bastoncini, maxFrom.perline, maxFrom.ali);
    const limiter = Object.keys(maxFrom).find((k) => maxFrom[k] === maxLib);

    box.innerHTML = `
      <div class="space-y-4 text-center">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-lg font-extrabold text-slate-900">La fabbrica delle libellule</h3>
          <button type="button" id="bot-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova sfida</button>
        </div>

        <!-- Modello visivo di 1 libellula -->
        <div class="max-w-xl mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4">
          ${renderDragonflyModelSVG()}
          <div class="text-left text-sm text-slate-700 space-y-1">
            <div class="font-extrabold text-slate-900">Per 1 libellula servono:</div>
            <div>• <strong>2 bastoncini</strong></div>
            <div>• <strong>4 perline gialle</strong></div>
            <div>• <strong>2 ali</strong></div>
          </div>
        </div>

        <p class="text-sm text-slate-600">
          Sul banco hai: <strong>${bast} bastoncini</strong>, <strong>${perl} perline</strong>, <strong>${ali} ali</strong>.
        </p>

        <!-- Immagini dinamiche dei materiali disponibili -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
          <div class="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: bast }).map(() => renderStickSVG()).join('')}
            </div>
            <div class="text-sm font-extrabold text-amber-900 mt-2">${bast} bastoncini</div>
            <div class="bot-hint hidden text-xs font-bold text-amber-700 mt-1">Bastano per ${maxFrom.bastoncini}</div>
          </div>
          <div class="p-3 rounded-2xl bg-yellow-50 border border-yellow-300 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: perl }).map(() => renderBeadSVG('#facc15', '#a16207')).join('')}
            </div>
            <div class="text-sm font-extrabold text-yellow-900 mt-2">${perl} perline</div>
            <div class="bot-hint hidden text-xs font-bold text-yellow-700 mt-1">Bastano per ${maxFrom.perline}</div>
          </div>
          <div class="p-3 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: ali }).map(() => renderWingSVG()).join('')}
            </div>
            <div class="text-sm font-extrabold text-sky-900 mt-2">${ali} ali</div>
            <div class="bot-hint hidden text-xs font-bold text-sky-700 mt-1">Bastano per ${maxFrom.ali}</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-slate-700">
          <label>Quante libellule al massimo?
            <input id="bot-max-input" type="number" class="w-16 ml-1 px-2 py-1 rounded-lg border border-slate-300 text-center">
          </label>
          <label>Cosa finisce per primo?
            <select id="bot-lim-select" class="ml-1 px-2 py-1 rounded-lg border border-slate-300 bg-white">
              <option value="">Scegli...</option>
              <option value="bastoncini">Bastoncini</option>
              <option value="perline">Perline</option>
              <option value="ali">Ali</option>
            </select>
          </label>
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="bot-hint-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold cursor-pointer">💡 Mostra i passaggi</button>
          <button type="button" id="bot-check-btn" class="px-5 py-2 rounded-xl bg-[#102a43] hover:bg-slate-800 text-white text-sm font-bold cursor-pointer">Verifica</button>
        </div>
        <div id="bot-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    document.getElementById('bot-new-btn').onclick = () => renderPalestraBottega();
    document.getElementById('bot-hint-btn').onclick = () => {
      box.querySelectorAll('.bot-hint').forEach((el) => el.classList.remove('hidden'));
    };
    document.getElementById('bot-check-btn').onclick = () => {
      const val = Number(document.getElementById('bot-max-input').value);
      const lim = document.getElementById('bot-lim-select').value;
      const fb = document.getElementById('bot-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (val === maxLib && lim === limiter) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Puoi costruire al massimo ${maxLib} libellule e finiscono per primi: ${limiter}.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Controlla bene: dividi ogni materiale per quanto serve a 1 libellula e cerca il numero più piccolo!`;
      }
    };
  } else if (mode === 'collana') {
    const needRosa = randInt(2, 4);    // da 2 a 4 palline rosa per collana
    const needVerde = randInt(3, 5);   // da 3 a 5 palline verdi per collana
    const needFarf = randInt(1, 3);    // da 1 a 3 farfalline per collana

    const rosa = randInt(2, 5) * needRosa;
    const verde = randInt(2, 5) * needVerde;
    const farf = randInt(2, 6) * needFarf;

    const maxFrom = {
      rosa: Math.floor(rosa / needRosa),
      verde: Math.floor(verde / needVerde),
      farfalline: Math.floor(farf / needFarf),
    };
    const maxCollane = Math.min(maxFrom.rosa, maxFrom.verde, maxFrom.farfalline);
    const limiter = Object.keys(maxFrom).find((k) => maxFrom[k] === maxCollane);

    box.innerHTML = `
      <div class="space-y-4 text-center">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-lg font-extrabold text-slate-900">La fabbrica delle collane</h3>
          <button type="button" id="bot-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova sfida</button>
        </div>

        <!-- Modello visivo di 1 collana -->
        <div class="max-w-xl mx-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4">
          ${renderNecklaceModelSVG(needRosa, needVerde, needFarf)}
          <div class="text-left text-sm text-slate-700 space-y-1">
            <div class="font-extrabold text-slate-900">Per 1 collana servono:</div>
            <div>• <strong>${needRosa} palline rosa</strong></div>
            <div>• <strong>${needVerde} palline verdi</strong></div>
            <div>• <strong>${needFarf} ${needFarf === 1 ? 'farfallina' : 'farfalline'}</strong></div>
          </div>
        </div>

        <p class="text-sm text-slate-600">
          Sul banco hai: <strong>${rosa} palline rosa</strong>, <strong>${verde} palline verdi</strong>, <strong>${farf} farfalline</strong>.
        </p>

        <!-- Immagini dinamiche dei materiali disponibili -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
          <div class="p-3 rounded-2xl bg-pink-50 border border-pink-200 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: rosa }).map(() => renderBeadSVG('#f472b6', '#9d174d')).join('')}
            </div>
            <div class="text-sm font-extrabold text-pink-900 mt-2">${rosa} palline rosa</div>
            <div class="bot-hint hidden text-xs font-bold text-pink-700 mt-1">Bastano per ${maxFrom.rosa}</div>
          </div>
          <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: verde }).map(() => renderBeadSVG('#22c55e', '#14532d')).join('')}
            </div>
            <div class="text-sm font-extrabold text-emerald-900 mt-2">${verde} palline verdi</div>
            <div class="bot-hint hidden text-xs font-bold text-emerald-700 mt-1">Bastano per ${maxFrom.verde}</div>
          </div>
          <div class="p-3 rounded-2xl bg-purple-50 border border-purple-200 flex flex-col items-center justify-between">
            <div class="flex flex-wrap justify-center gap-1 min-h-[76px] items-center">
              ${Array.from({ length: farf }).map(() => renderButterflySVG()).join('')}
            </div>
            <div class="text-sm font-extrabold text-purple-900 mt-2">${farf} farfalline</div>
            <div class="bot-hint hidden text-xs font-bold text-purple-700 mt-1">Bastano per ${maxFrom.farfalline}</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3 text-sm font-bold text-slate-700">
          <label>Quante collane al massimo?
            <input id="bot-max-input" type="number" class="w-16 ml-1 px-2 py-1 rounded-lg border border-slate-300 text-center">
          </label>
          <label>Cosa finisce per primo?
            <select id="bot-lim-select" class="ml-1 px-2 py-1 rounded-lg border border-slate-300 bg-white">
              <option value="">Scegli...</option>
              <option value="rosa">Palline rosa</option>
              <option value="verde">Palline verdi</option>
              <option value="farfalline">Farfalline</option>
            </select>
          </label>
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="bot-hint-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold cursor-pointer">💡 Mostra i passaggi</button>
          <button type="button" id="bot-check-btn" class="px-5 py-2 rounded-xl bg-[#102a43] hover:bg-slate-800 text-white text-sm font-bold cursor-pointer">Verifica</button>
        </div>
        <div id="bot-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    document.getElementById('bot-new-btn').onclick = () => renderPalestraBottega();
    document.getElementById('bot-hint-btn').onclick = () => {
      box.querySelectorAll('.bot-hint').forEach((el) => el.classList.remove('hidden'));
    };
    document.getElementById('bot-check-btn').onclick = () => {
      const val = Number(document.getElementById('bot-max-input').value);
      const lim = document.getElementById('bot-lim-select').value;
      const fb = document.getElementById('bot-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (val === maxCollane && lim === limiter) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Esatto! Puoi costruire al massimo ${maxCollane} collane e finiscono per primi: ${limiter}.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Controlla bene: dividi ogni materiale per quanto serve a 1 collana e cerca il numero più piccolo!`;
      }
    };
  } else {
    const total = randInt(18, 25);
    const absent = randInt(2, 6);
    const present = total - absent;
    const packs = randInt(2, 4);
    const perPack = randInt(5, 8);
    const brushes = packs * perPack;
    const diff = brushes - present;

    box.innerHTML = `
      <div class="space-y-4 text-center">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-lg font-extrabold text-slate-900">Appello e pennelli</h3>
          <button type="button" id="bot-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova sfida</button>
        </div>
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-lg mx-auto text-sm text-slate-700 space-y-1">
          <p>In classe ci sono <strong>${total} alunni</strong>. Oggi <strong>${absent} sono assenti</strong>.</p>
          <p>Sul tavolo ci sono <strong>${packs} confezioni</strong> da <strong>${perPack} pennelli</strong> ciascuna.</p>
        </div>

        <!-- Immagini dinamiche delle confezioni di pennelli -->
        <div class="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto py-1">
          ${Array.from({ length: packs }).map((_, i) => renderBrushPackSVG(perPack, i + 1)).join('')}
        </div>

        <div id="bot-appello-hint" class="hidden text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2 max-w-md mx-auto">
          Passaggio 1: ${total} − ${absent} = ${present} presenti.<br>
          Passaggio 2: ${packs} × ${perPack} = ${brushes} pennelli.
        </div>
        <p class="text-sm font-bold text-slate-800">I pennelli bastano per tutti i presenti?</p>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" data-ans="si" class="bot-ans-btn px-4 py-2 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-100 text-sm font-bold cursor-pointer">Sì, bastano (o avanzano)</button>
          <button type="button" data-ans="no" class="bot-ans-btn px-4 py-2 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-100 text-sm font-bold cursor-pointer">No, ne mancano</button>
        </div>
        <button type="button" id="bot-hint-btn" class="px-4 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Mostra i passaggi</button>
        <div id="bot-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    document.getElementById('bot-new-btn').onclick = () => renderPalestraBottega();
    document.getElementById('bot-hint-btn').onclick = () => {
      document.getElementById('bot-appello-hint').classList.remove('hidden');
    };
    box.querySelectorAll('.bot-ans-btn').forEach((btn) => {
      btn.onclick = () => {
        const isEnough = diff >= 0;
        const ok = (btn.dataset.ans === 'si' && isEnough) || (btn.dataset.ans === 'no' && !isEnough);
        const fb = document.getElementById('bot-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (ok) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = isEnough
            ? `Esatto! Presenti: ${present}, pennelli: ${brushes} (ne avanzano ${diff}).`
            : `Esatto! Presenti: ${present}, pennelli: ${brushes} (ne mancano ${Math.abs(diff)}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = `Riprova! Calcola prima quanti sono i presenti e quanti i pennelli in totale.`;
        }
      };
    });
  }
}





/* =========================================================================
   AREA 14: Sartoria, Cucina e Grafici (Proporzionalità e scale diverse)
========================================================================= */
let palestraSartoriaMode = 'oggetti'; // 'oggetti' | 'tabella'

function renderPalestraSartoria() {
  const box = document.getElementById('palestra-content');

  // --- Helper SVG per gli oggetti reali ---
  const renderShirtSVG = (buttonsCount) => {
    const btns = Array.from({ length: buttonsCount }).map((_, i) => {
      const y = 34 + (i * 38) / Math.max(buttonsCount - 1, 1);
      return `<circle cx="40" cy="${y.toFixed(1)}" r="3.6" fill="#f59e0b" stroke="#78350f" stroke-width="1.2" />`;
    }).join('');
    return `
      <svg viewBox="0 0 80 88" class="w-28 h-28 sm:w-32 sm:h-32 inline-block drop-shadow-sm">
        <!-- Camicia -->
        <path d="M24,14 L12,24 L4,44 L18,48 L22,34 L22,82 L58,82 L58,34 L62,48 L76,44 L68,24 L56,14 L48,10 Q40,18 32,10 Z"
          fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Colletto -->
        <path d="M32,10 L40,22 L28,24 Z M48,10 L40,22 L52,24 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" stroke-linejoin="round" />
        <!-- Bottoni -->
        <line x1="40" y1="22" x2="40" y2="82" stroke="#7dd3fc" stroke-width="1.5" />
        ${btns}
      </svg>`;
  };

  const renderChalksRulerSVG = (count, cmEach) => {
    const totalCm = count * cmEach;
    const pxPerCm = Math.min(28, 300 / Math.max(totalCm, 1));
    const padX = 18;
    const w = padX * 2 + totalCm * pxPerCm;
    const chalkColors = ['#fef08a', '#bae6fd', '#fbcfe8', '#bbf7d0'];

    let chalks = '';
    for (let i = 0; i < count; i++) {
      const x = padX + i * cmEach * pxPerCm;
      const cw = cmEach * pxPerCm - 2;
      chalks += `
        <rect x="${x + 1}" y="12" width="${Math.max(8, cw)}" height="22" rx="4"
          fill="${chalkColors[i % chalkColors.length]}" stroke="#475569" stroke-width="1.6" />
        <text class="chalk-measure hidden" x="${x + 1 + cw / 2}" y="27" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1e293b">${cmEach} cm</text>
      `;
    }

    let ticks = '';
    const stepLabel = totalCm > 16 ? 2 : 1;
    for (let cm = 0; cm <= totalCm; cm++) {
      const x = padX + cm * pxPerCm;
      const showNum = cm % stepLabel === 0 || cm === totalCm;
      ticks += `<line x1="${x}" y1="40" x2="${x}" y2="${showNum ? 52 : 46}" stroke="#0f172a" stroke-width="${showNum ? 1.8 : 1}" />`;
      if (showNum) {
        ticks += `<text x="${x}" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${cm}</text>`;
      }
    }

    return `
      <svg viewBox="0 0 ${w} 74" class="w-full max-w-lg h-auto mx-auto block">
        ${chalks}
        <rect x="${padX - 6}" y="40" width="${totalCm * pxPerCm + 12}" height="30" rx="4" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8" />
        <line x1="${padX}" y1="40" x2="${padX + totalCm * pxPerCm}" y2="40" stroke="#0f172a" stroke-width="1.8" />
        ${ticks}
      </svg>`;
  };

  const renderCakeEggsSVG = (eggsCount) => {
    const eggs = Array.from({ length: eggsCount }).map((_, i) => {
      const cols = Math.min(eggsCount, 3);
      const col = i % 3;
      const row = Math.floor(i / 3);
      const startX = 50 - ((cols - 1) * 20) / 2;
      const ex = startX + col * 20;
      const ey = row === 0 ? 86 : 104;
      return `
        <g>
          <ellipse cx="${ex}" cy="${ey}" rx="7.2" ry="9.2" fill="#fef3c7" stroke="#92400e" stroke-width="1.6" />
          <ellipse cx="${ex - 2}" cy="${ey - 3}" rx="2" ry="2.8" fill="#ffffff" fill-opacity="0.7" />
        </g>`;
    }).join('');
    return `
      <svg viewBox="0 0 100 118" class="w-28 h-32 sm:w-32 sm:h-36 inline-block drop-shadow-sm">
        <!-- Piatto -->
        <ellipse cx="50" cy="68" rx="42" ry="7" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8" />
        <!-- Base torta (Pan di Spagna) -->
        <rect x="16" y="34" width="68" height="32" rx="6" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.2" />
        <!-- Strato di crema interno -->
        <rect x="17" y="48" width="66" height="6" fill="#fef08a" stroke="#ca8a04" stroke-width="0.8" />
        <!-- Glassa colante -->
        <path d="M16,42 Q24,51 32,42 T48,42 T64,42 T84,42 L84,32 Q84,28 78,28 L22,28 Q16,28 16,32 Z"
          fill="#fdf2f8" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round" />
        <!-- Codette colorate -->
        <rect x="28" y="32" width="5" height="2" rx="1" transform="rotate(-18 28 32)" fill="#ef4444" />
        <rect x="40" y="35" width="5" height="2" rx="1" transform="rotate(22 40 35)" fill="#3b82f6" />
        <rect x="58" y="31" width="5" height="2" rx="1" transform="rotate(-12 58 31)" fill="#10b981" />
        <rect x="70" y="35" width="5" height="2" rx="1" transform="rotate(15 70 35)" fill="#f59e0b" />
        <!-- Panna montata -->
        <ellipse cx="50" cy="28" rx="12" ry="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
        <!-- Fogliolina e ciliegina -->
        <path d="M51,18 Q60,12 62,18 Q56,22 51,18 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2" />
        <circle cx="50" cy="20" r="6.5" fill="#e11d48" stroke="#881337" stroke-width="1.5" />
        <circle cx="48" cy="18" r="2" fill="#ffffff" fill-opacity="0.7" />
        <!-- Uova sotto la torta -->
        ${eggs}
      </svg>`;
  };

  const tabsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-lg font-extrabold text-slate-900">Sartoria, cucina e proporzioni</h3>
      <div class="flex flex-wrap gap-1.5">
        <button type="button" data-mode="oggetti"
          class="sar-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
            palestraSartoriaMode === 'oggetti' ? 'bg-[#102a43] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }">👕 Oggetti reali</button>
        <button type="button" data-mode="tabella"
          class="sar-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
            palestraSartoriaMode === 'tabella' ? 'bg-[#102a43] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }">📊 Con la tabella</button>
      </div>
    </div>
  `;

  if (palestraSartoriaMode === 'oggetti') {
    const scenarios = [
      { id: 'camicie', item: 'camicie', unit: 'bottoni', baseQty: 2, perOne: randInt(3, 6), mult: randInt(2, 3) },
      { id: 'gessetti', item: 'gessetti', unit: 'cm', baseQty: 3, perOne: randInt(2, 5), mult: randInt(2, 3) },
      { id: 'torte', item: 'torte', unit: 'uova', baseQty: 2, perOne: randInt(2, 5), mult: randInt(2, 3) },
    ];
    const s = pickRandom(scenarios);
    const baseTotal = s.baseQty * s.perOne;
    const targetQty = s.baseQty * s.mult;
    const targetTotal = targetQty * s.perOne;

    let visualHtml = '';
    if (s.id === 'camicie') {
      visualHtml = `
        <div class="flex flex-wrap justify-center gap-6 p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto">
          ${Array.from({ length: s.baseQty }).map(() => renderShirtSVG(s.perOne)).join('')}
        </div>`;
    } else if (s.id === 'gessetti') {
      visualHtml = `
        <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto">
          ${renderChalksRulerSVG(s.baseQty, s.perOne)}
        </div>`;
    } else {
      visualHtml = `
        <div class="flex flex-wrap justify-center gap-6 p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto">
          ${Array.from({ length: s.baseQty }).map(() => renderCakeEggsSVG(s.perOne)).join('')}
        </div>`;
    }

    box.innerHTML = `
      <div class="space-y-4 text-center">
        ${tabsHtml}
        <p class="text-sm text-slate-600">
          Osserva l'immagine: <strong>${s.baseQty} ${s.item}</strong> = <strong>${baseTotal} ${s.unit}</strong>.<br>
          Quanti <strong>${s.unit}</strong> servono per <strong>${targetQty} ${s.item}</strong>?
        </p>
        ${visualHtml}
        <div id="sar-obj-hint" class="hidden text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 max-w-md mx-auto">
          Per <strong>1 ${s.item === 'gessetti' ? 'gessetto' : s.item.slice(0, -1)}</strong> servono <strong>${s.perOne} ${s.unit}</strong>.
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <input id="sar-input" type="number" placeholder="?" class="w-20 h-11 text-center rounded-xl border-2 border-blue-400 bg-blue-50/40 font-black text-lg" />
          <span class="font-bold text-slate-700">${s.unit}</span>
          <button type="button" id="sar-hint-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="sar-check-btn" class="px-5 py-2 rounded-xl bg-[#102a43] hover:bg-slate-800 text-white text-sm font-bold cursor-pointer">Verifica</button>
          <button type="button" id="sar-new-btn" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova sfida</button>
        </div>
        <div id="sar-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    document.getElementById('sar-new-btn').onclick = () => renderPalestraSartoria();
    document.getElementById('sar-hint-btn').onclick = () => {
      document.getElementById('sar-obj-hint').classList.toggle('hidden');
      box.querySelectorAll('.chalk-measure').forEach((el) => el.classList.toggle('hidden'));
    };
    document.getElementById('sar-check-btn').onclick = () => {
      const val = Number(document.getElementById('sar-input').value);
      const fb = document.getElementById('sar-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (val === targetTotal) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Bravissimo! ${targetQty} ${s.item} corrispondono proprio a ${targetTotal} ${s.unit}.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Da ${s.baseQty} a ${targetQty} moltiplichi per ${s.mult}.`;
      }
    };
  } else {
    // Secondo esercizio: stessa logica con tabella ma OGGETTI DIVERSI
    const tableScenarios = [
      { item: 'astucci', unit: 'matite', baseQty: 2, perOne: randInt(4, 8), mult: randInt(2, 4) },
      { item: 'scatole', unit: 'biscotti', baseQty: 3, perOne: randInt(4, 9), mult: randInt(2, 3) },
      { item: 'biciclette', unit: 'ruote', baseQty: 2, perOne: 2, mult: randInt(2, 5) },
      { item: 'quaderni', unit: 'euro', baseQty: 2, perOne: randInt(2, 5), mult: randInt(2, 4) },
    ];
    const s = pickRandom(tableScenarios);
    const baseTotal = s.baseQty * s.perOne;
    const targetQty = s.baseQty * s.mult;
    const targetTotal = targetQty * s.perOne;

    box.innerHTML = `
      <div class="space-y-4 text-center">
        ${tabsHtml}
        <p class="text-sm text-slate-600">
          Osserva la tabella: se <strong>${s.baseQty} ${s.item}</strong> = <strong>${baseTotal} ${s.unit}</strong>, quanto servono per <strong>${targetQty} ${s.item}</strong>?
        </p>
        <table class="mx-auto border-collapse text-sm font-bold">
          <thead>
            <tr class="bg-slate-100 text-slate-700">
              <th class="border border-slate-300 px-5 py-2">${s.item}</th>
              <th class="border border-slate-300 px-5 py-2">${s.unit}</th>
            </tr>
          </thead>
          <tbody>
            <tr id="sar-hint-row" class="hidden bg-amber-50 text-amber-900">
              <td class="border border-slate-300 px-5 py-2">1</td>
              <td class="border border-slate-300 px-5 py-2">${s.perOne}</td>
            </tr>
            <tr class="bg-white">
              <td class="border border-slate-300 px-5 py-2">${s.baseQty}</td>
              <td class="border border-slate-300 px-5 py-2">${baseTotal}</td>
            </tr>
            <tr class="bg-blue-50 text-blue-900">
              <td class="border border-slate-300 px-5 py-2">${targetQty}</td>
              <td class="border border-slate-300 px-5 py-2">
                <input id="sar-input" type="number" class="w-16 px-2 py-1 rounded border border-blue-300 text-center bg-white">
              </td>
            </tr>
          </tbody>
        </table>
        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="sar-hint-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold cursor-pointer">💡 Evidenzia 1 unità</button>
          <button type="button" id="sar-check-btn" class="px-5 py-2 rounded-xl bg-[#102a43] hover:bg-slate-800 text-white text-sm font-bold cursor-pointer">Verifica</button>
          <button type="button" id="sar-new-btn" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuova tabella</button>
        </div>
        <div id="sar-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    document.getElementById('sar-new-btn').onclick = () => renderPalestraSartoria();
    document.getElementById('sar-hint-btn').onclick = () => {
      document.getElementById('sar-hint-row').classList.remove('hidden');
    };
    document.getElementById('sar-check-btn').onclick = () => {
      const val = Number(document.getElementById('sar-input').value);
      const fb = document.getElementById('sar-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (val === targetTotal) {
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = `Bravissimo! ${targetQty} ${s.item} corrispondono proprio a ${targetTotal} ${s.unit}.`;
      } else {
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = `Riprova! Da ${s.baseQty} a ${targetQty} moltiplichi per ${s.mult}.`;
      }
    };
  }

  box.querySelectorAll('.sar-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraSartoriaMode = btn.dataset.mode;
      renderPalestraSartoria();
    };
  });
}



/* =========================================================================
   AREA 15: Indovinelli Matematici (Uguaglianze aperte e linea del tempo età)
========================================================================= */
function renderPalestraIndovinelli() {
  const box = document.getElementById('palestra-content');
  const a = randInt(5, 14);
  const b = randInt(2, 8);
  const rightBase = randInt(a + b + 2, 26);
  const target = rightBase - (a + b);

  box.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-lg font-extrabold text-slate-900">Carte con le macchie</h3>
        <button type="button" id="ind-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer">🔄 Nuovo indovinello</button>
      </div>
      <p class="text-sm text-slate-600">Quale numero si nasconde sotto la macchia per tenere la bilancia in equilibrio?</p>
      <div class="flex flex-wrap items-center justify-center gap-3 text-2xl sm:text-3xl font-black text-slate-900 p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 max-w-xl mx-auto">
        <span>${a} + ${b}</span>
        <span class="text-blue-600">=</span>
        <span>${rightBase} −</span>
        <input id="ind-input" type="number" placeholder="?" class="w-16 h-12 rounded-xl border-2 border-dashed border-purple-500 bg-purple-50 text-center text-purple-900">
      </div>
      <div id="ind-hint" class="hidden text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-2 max-w-md mx-auto">
        A sinistra il totale è ${a + b}. Quanto devi togliere da ${rightBase} per ottenere ${a + b}?
      </div>
      <div class="flex justify-center gap-2">
        <button type="button" id="ind-hint-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-bold cursor-pointer">💡 Aiuto</button>
        <button type="button" id="ind-check-btn" class="px-5 py-2 rounded-xl bg-[#102a43] hover:bg-slate-800 text-white text-sm font-bold cursor-pointer">Controlla bilancia</button>
      </div>
      <div id="ind-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
    </div>
  `;

  document.getElementById('ind-new-btn').onclick = () => renderPalestraIndovinelli();
  document.getElementById('ind-hint-btn').onclick = () => {
    document.getElementById('ind-hint').classList.remove('hidden');
  };
  document.getElementById('ind-check-btn').onclick = () => {
    const val = Number(document.getElementById('ind-input').value);
    const fb = document.getElementById('ind-fb');
    fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
    if (val === target) {
      fb.classList.add('bg-emerald-50', 'text-emerald-800');
      fb.textContent = `Bilancia in equilibrio! ${a} + ${b} = ${a + b} e ${rightBase} − ${target} = ${a + b}.`;
    } else {
      fb.classList.add('bg-red-50', 'text-red-800');
      fb.textContent = `La bilancia si inclina! Riprova a bilanciare entrambi i lati su ${a + b}.`;
    }
  };
}

/* =========================================================================
   AREA 16: Laboratorio del Caso e Quantificatori (Probabilità V/F e INVALSI)
========================================================================= */
let palestraCasoMode = 'sacchetto'; // 'sacchetto' | 'verifica'
let _casoVerificaQueue = [];
let _casoCurrentVerify = 'pacchetti';

function renderPalestraCaso(forceNextVerify = false) {
  const box = document.getElementById('palestra-content');

  // --- Due soli sottomenù principali ---
  const tabs = [
    { id: 'sacchetto', label: '🎒 Sacchetto' },
    { id: 'verifica', label: '🎯 Verifica' },
  ];

  const tabsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
      <h3 class="text-lg font-extrabold text-slate-900">Laboratorio del Caso</h3>
      <div class="flex flex-wrap gap-2">
        ${tabs.map((t) => `
          <button type="button" data-mode="${t.id}"
            class="caso-tab-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
              palestraCasoMode === t.id ? 'bg-[#102a43] text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">${t.label}</button>`).join('')}
      </div>
    </div>
  `;

  // --- Helper SVG realistici e colorati ---
  const renderGiftBoxSVG = (color = '#f43f5e', ribbon = '#fde047') => `
    <svg viewBox="0 0 60 60" class="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-sm">
      <rect x="8" y="22" width="44" height="32" rx="4" fill="${color}" stroke="#1e293b" stroke-width="2" />
      <rect x="5" y="14" width="50" height="10" rx="2" fill="${color}" stroke="#1e293b" stroke-width="2" />
      <rect x="25" y="14" width="10" height="40" fill="${ribbon}" stroke="#1e293b" stroke-width="1.5" />
      <path d="M30,14 C18,2 10,12 22,14 M30,14 C42,2 50,12 38,14" fill="${ribbon}" stroke="#1e293b" stroke-width="1.8" />
    </svg>`;

  const renderCandySVG = (color = '#ef4444', stroke = '#991b1b') => `
    <svg viewBox="0 0 56 28" class="w-12 h-6 inline-block drop-shadow-sm">
      <polygon points="2,6 16,14 2,22" fill="${color}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" />
      <polygon points="54,6 40,14 54,22" fill="${color}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" />
      <ellipse cx="28" cy="14" rx="14" ry="10" fill="${color}" stroke="${stroke}" stroke-width="1.8" />
      <ellipse cx="24" cy="10" rx="4" ry="2" fill="#ffffff" fill-opacity="0.6" />
    </svg>`;

  const renderCarSVG = (color = '#3b82f6') => `
    <svg viewBox="0 0 70 40" class="w-14 h-9 inline-block drop-shadow-sm">
      <path d="M12,24 L18,10 L48,10 L56,22 L66,24 L66,32 L6,32 L6,24 Z" fill="${color}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />
      <rect x="20" y="13" width="12" height="9" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.2" />
      <rect x="35" y="13" width="11" height="9" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.2" />
      <circle cx="18" cy="32" r="6" fill="#334155" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="18" cy="32" r="2.2" fill="#cbd5e1" />
      <circle cx="52" cy="32" r="6" fill="#334155" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="52" cy="32" r="2.2" fill="#cbd5e1" />
    </svg>`;

  const renderBallSVG = () => `
    <svg viewBox="0 0 40 40" class="w-10 h-10 inline-block drop-shadow-sm">
      <circle cx="20" cy="20" r="17" fill="#fb923c" stroke="#9a3412" stroke-width="2" />
      <path d="M6,14 Q20,24 34,14 M6,26 Q20,16 34,26" fill="none" stroke="#9a3412" stroke-width="1.8" />
      <circle cx="14" cy="11" r="3" fill="#ffffff" fill-opacity="0.5" />
    </svg>`;

  const renderDollSVG = () => `
    <svg viewBox="0 0 44 54" class="w-10 h-12 inline-block drop-shadow-sm">
      <path d="M12,48 L22,22 L32,48 Z" fill="#ec4899" stroke="#831843" stroke-width="2" stroke-linejoin="round" />
      <circle cx="22" cy="14" r="9" fill="#fde68a" stroke="#92400e" stroke-width="1.8" />
      <path d="M13,14 Q22,2 31,14" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="19" cy="14" r="1.2" fill="#0f172a" />
      <circle cx="25" cy="14" r="1.2" fill="#0f172a" />
      <path d="M19,18 Q22,20.5 25,18" fill="none" stroke="#9f1239" stroke-width="1.3" stroke-linecap="round" />
    </svg>`;

  const renderWheelSVG = () => `
    <svg viewBox="0 0 220 220" class="w-48 h-48 sm:w-56 sm:h-56 mx-auto drop-shadow-md">
      <path d="M110,110 L110,18 A92,92 0 0,1 202,110 Z" fill="#ef4444" stroke="#ffffff" stroke-width="3" />
      <path d="M110,110 L18,110 A92,92 0 0,1 110,18 Z" fill="#ef4444" stroke="#ffffff" stroke-width="3" />
      <path d="M110,110 L202,110 A92,92 0 0,1 110,202 Z" fill="#3b82f6" stroke="#ffffff" stroke-width="3" />
      <path d="M110,110 L110,202 A92,92 0 0,1 18,110 Z" fill="#facc15" stroke="#ffffff" stroke-width="3" />
      <circle cx="110" cy="110" r="92" fill="none" stroke="#1e293b" stroke-width="5" />
      <circle cx="110" cy="110" r="12" fill="#1e293b" />
      <circle cx="110" cy="110" r="5" fill="#ffffff" />
      <polygon points="110,2 100,26 120,26" fill="#0f172a" stroke="#ffffff" stroke-width="2" />
      <text x="64" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">ROSSO</text>
      <text x="156" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">ROSSO</text>
      <text x="154" y="156" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">BLU</text>
      <text x="66" y="156" text-anchor="middle" font-size="13" font-weight="900" fill="#1e293b">GIALLO</text>
    </svg>`;

  let bodyHtml = '';

  /* ===================================================================
     SOTTOMENÙ 1: SACCHETTO (palline + oggetti random per i concetti)
  =================================================================== */
  if (palestraCasoMode === 'sacchetto') {
    const bagItems = [
      {
        targetLabel: 'pallina nera',
        otherLabel: 'pallina bianca',
        targetPlural: 'palline nere',
        otherPlural: 'bianche',
        renderTarget: () => `<span class="w-9 h-9 rounded-full bg-slate-900 border-2 border-slate-700 inline-block shadow-inner"></span>`,
        renderOther: () => `<span class="w-9 h-9 rounded-full bg-white border-2 border-slate-400 inline-block shadow-inner"></span>`,
      },
      {
        targetLabel: 'caramella rossa',
        otherLabel: 'caramella gialla',
        targetPlural: 'caramelle rosse',
        otherPlural: 'gialle',
        renderTarget: () => renderCandySVG('#ef4444', '#991b1b'),
        renderOther: () => renderCandySVG('#facc15', '#a16207'),
      },
      {
        targetLabel: 'macchinina blu',
        otherLabel: 'macchinina rossa',
        targetPlural: 'macchinine blu',
        otherPlural: 'rosse',
        renderTarget: () => renderCarSVG('#3b82f6'),
        renderOther: () => renderCarSVG('#ef4444'),
      },
      {
        targetLabel: 'stella d’oro',
        otherLabel: 'stella d’argento',
        targetPlural: 'stelle d’oro',
        otherPlural: 'd’argento',
        renderTarget: () => `<span class="text-3xl leading-none">⭐</span>`,
        renderOther: () => `<span class="text-3xl leading-none opacity-60 grayscale">⭐</span>`,
      },
      {
        targetLabel: 'mela rossa',
        otherLabel: 'mela verde',
        targetPlural: 'mele rosse',
        otherPlural: 'verdi',
        renderTarget: () => `<span class="text-3xl leading-none">🍎</span>`,
        renderOther: () => `<span class="text-3xl leading-none">🍏</span>`,
      },
    ];

    const theme = pickRandom(bagItems);
    const tCount = pickRandom([0, 2, 4, 5, 6]);
    const oCount = pickRandom([0, 2, 3, 4]);
    const safeT = tCount === 0 && oCount === 0 ? 4 : tCount;
    const safeO = tCount === 0 && oCount === 0 ? 0 : oCount;
    const correct = safeT === 0 ? 'impossibile' : safeO === 0 ? 'certo' : 'possibile';

    const itemsInBag = shuffleArray([
      ...Array.from({ length: safeT }).map(() => theme.renderTarget()),
      ...Array.from({ length: safeO }).map(() => theme.renderOther()),
    ]);

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base text-slate-600">
          Nel sacchetto ci sono questi oggetti. Senza guardare, pescare una <strong>${theme.targetLabel}</strong> è:
        </p>
        <div class="flex flex-wrap justify-center items-center gap-2.5 p-5 rounded-2xl bg-slate-100 border-2 border-slate-300 max-w-md mx-auto">
          ${itemsInBag.join('')}
        </div>
        <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-md mx-auto">
          Ci sono <strong>${safeT} ${theme.targetPlural}</strong> e <strong>${safeO} ${theme.otherPlural}</strong>:
          se ci sono solo ${theme.targetPlural} è <strong>certo</strong>; se non ce n’è nessuna è <strong>impossibile</strong>; se ci sono entrambi i tipi è <strong>possibile</strong>.
        </div>
        <div class="flex flex-wrap justify-center gap-3">
          <button type="button" data-ans="certo" class="caso-btn px-4 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-bold text-sm cursor-pointer hover:bg-emerald-100">Certo</button>
          <button type="button" data-ans="possibile" class="caso-btn px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-900 font-bold text-sm cursor-pointer hover:bg-amber-100">Possibile</button>
          <button type="button" data-ans="impossibile" class="caso-btn px-4 py-2 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-900 font-bold text-sm cursor-pointer hover:bg-rose-100">Impossibile</button>
        </div>
        <div class="flex justify-center gap-2">
          <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="caso-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuovo sacchetto</button>
        </div>
        <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>`;

    setTimeout(() => {
      document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
      document.getElementById('caso-new-btn').onclick = () => renderPalestraCaso();
      box.querySelectorAll('.caso-btn').forEach((btn) => {
        btn.onclick = () => {
          const fb = document.getElementById('caso-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (btn.dataset.ans === correct) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Con ${safeT} ${theme.targetPlural} e ${safeO} ${theme.otherPlural}, pescare una ${theme.targetLabel} è ${correct}.`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Conta bene cosa c’è dentro il sacchetto.`;
          }
        };
      });
    }, 0);

  /* ===================================================================
     SOTTOMENÙ 2: VERIFICA (tutti gli esercizi richiamati random)
  =================================================================== */
  } else {
    const verifyPool = ['pacchetti', 'caramelle', 'giocattoli', 'giorni', 'ruota', 'numeri', 'frutta', 'dado'];

    if (forceNextVerify || !_casoCurrentVerify || !verifyPool.includes(_casoCurrentVerify)) {
      if (_casoVerificaQueue.length === 0) {
        _casoVerificaQueue = shuffleArray([...verifyPool]);
      }
      _casoCurrentVerify = _casoVerificaQueue.shift();
    }

    const active = _casoCurrentVerify;
    const nextBtnHtml = `<button type="button" id="caso-next-verify-btn" class="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-900 text-xs font-extrabold cursor-pointer">🔄 Nuovo esercizio</button>`;

    /* --- A. PACCHETTI --- */
    if (active === 'pacchetti') {
      const giftColors = ['#f43f5e', '#3b82f6', '#10b981', '#a855f7', '#f59e0b'];
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🎁 Esercizio: Pacchetti</div>
          <p class="text-sm text-slate-700 max-w-xl mx-auto">
            In una cesta ci sono <strong>10 pacchetti chiusi</strong>. <strong>Solo un pacchetto</strong> contiene una macchinina. Giulia prende un pacchetto dalla cesta senza guardare.
          </p>
          <div class="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-300 max-w-xl mx-auto">
            <div class="grid grid-cols-5 gap-2 justify-items-center">
              ${Array.from({ length: 10 }).map((_, i) => renderGiftBoxSVG(giftColors[i % giftColors.length], '#fef08a')).join('')}
            </div>
            <div class="mt-2 flex items-center justify-center gap-2 text-xs font-bold text-amber-900">
              ${renderCarSVG('#ef4444')} <span>(1 macchinina nascosta in uno dei 10 pacchetti)</span>
            </div>
          </div>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            La macchinina c'è nella cesta, ma i pacchetti sono 10: può succedere che Giulia la prenda, ma non è sicuro!
          </div>
          <p class="text-sm font-bold text-slate-800">Una sola delle seguenti affermazioni è vera. Quale?</p>
          <div class="flex flex-col gap-2 max-w-lg mx-auto text-left">
            <button type="button" data-ok="false" class="pkg-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              A. È <strong>certo</strong> che Giulia prenda il pacchetto che contiene la macchinina.
            </button>
            <button type="button" data-ok="true" class="pkg-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              B. È <strong>possibile</strong> che Giulia prenda il pacchetto che contiene la macchinina.
            </button>
            <button type="button" data-ok="false" class="pkg-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              C. È <strong>impossibile</strong> che Giulia prenda il pacchetto che contiene la macchinina.
            </button>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        box.querySelectorAll('.pkg-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('caso-fb');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (btn.dataset.ok === 'true') {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = 'Esatto! B – È possibile: la macchinina è presente nella cesta, ma non è garantito che venga estratto proprio quel pacchetto.';
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = 'Riprova! Ricorda che "possibile" non significa "certo" né "impossibile".';
            }
          };
        });
      }, 0);

    /* --- B. CARAMELLE --- */
    } else if (active === 'caramelle') {
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🍬 Esercizio: Caramelle</div>
          <p class="text-sm text-slate-700">
            In un sacchetto ci sono <strong>5 caramelle rosse</strong>, <strong>3 caramelle gialle</strong> e <strong>nessuna caramella verde</strong>.<br>
            Un bambino prende una caramella senza guardare.
          </p>
          <div class="p-4 rounded-2xl bg-slate-50 border-2 border-slate-300 max-w-lg mx-auto flex flex-wrap justify-center gap-2">
            ${Array.from({ length: 5 }).map(() => renderCandySVG('#ef4444', '#991b1b')).join('')}
            ${Array.from({ length: 3 }).map(() => renderCandySVG('#facc15', '#a16207')).join('')}
          </div>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            Ci sono rosse e gialle (quindi possono uscire), mentre di verdi non ce ne sono proprio (0)!
          </div>
          <div class="space-y-2.5 max-w-lg mx-auto text-sm font-bold text-slate-800">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>1. Prendere una caramella <span class="text-red-600">rossa</span>:</span>
              <select id="car-1" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>2. Prendere una caramella <span class="text-emerald-600">verde</span>:</span>
              <select id="car-2" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>3. Prendere una caramella <span class="text-amber-600">gialla</span>:</span>
              <select id="car-3" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="car-check-btn" class="px-5 py-2 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white text-sm font-bold cursor-pointer">Verifica</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        document.getElementById('car-check-btn').onclick = () => {
          const a1 = document.getElementById('car-1').value;
          const a2 = document.getElementById('car-2').value;
          const a3 = document.getElementById('car-3').value;
          const fb = document.getElementById('caso-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (a1 === 'possibile' && a2 === 'impossibile' && a3 === 'possibile') {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = 'Esatto! Rossa: possibile, Verde: impossibile, Gialla: possibile!';
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = 'Controlla bene ogni colore: ci sono solo rosse e gialle nel sacchetto.';
          }
        };
      }, 0);

    /* --- C. GIOCATTOLI --- */
    } else if (active === 'giocattoli') {
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🧸 Esercizio: Giocattoli</div>
          <p class="text-sm text-slate-700">
            In una scatola ci sono <strong>4 macchinine</strong>, <strong>2 palline</strong> e <strong>3 bambole</strong>. Luca prende un giocattolo senza guardare.
          </p>
          <div class="p-4 rounded-2xl bg-indigo-50/60 border-2 border-indigo-200 max-w-xl mx-auto flex flex-wrap justify-center items-center gap-3">
            ${Array.from({ length: 4 }).map(() => renderCarSVG('#3b82f6')).join('')}
            ${Array.from({ length: 2 }).map(() => renderBallSVG()).join('')}
            ${Array.from({ length: 3 }).map(() => renderDollSVG()).join('')}
          </div>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            Nella scatola sono presenti tutti e 3 i tipi di giocattoli: nessuno è "certo" e nessuno è "impossibile"!
          </div>
          <p class="text-sm font-bold text-slate-800">Quale affermazione è corretta?</p>
          <div class="flex flex-col gap-2 max-w-md mx-auto text-left">
            <button type="button" data-ok="false" class="toy-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              A. È certo che prenda una bambola.
            </button>
            <button type="button" data-ok="true" class="toy-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              B. È possibile che prenda una macchinina.
            </button>
            <button type="button" data-ok="false" class="toy-btn px-4 py-2.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold cursor-pointer">
              C. È impossibile che prenda una pallina.
            </button>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        box.querySelectorAll('.toy-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('caso-fb');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (btn.dataset.ok === 'true') {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = 'Esatto! B – È possibile che prenda una macchinina perché nella scatola ce ne sono 4 insieme ad altri giochi.';
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = 'Riprova! Ci sono giocattoli di tre tipi diversi nella scatola.';
            }
          };
        });
      }, 0);

    /* --- D. GIORNI DELLA SETTIMANA (aggiunto) --- */
    } else if (active === 'giorni') {
      const daysQ = pickRandom([
        { prompt: 'Oggi è lunedì. Domani sarà martedì.', ans: 'certo', why: 'Dopo lunedì viene sempre martedì!' },
        { prompt: 'Scegliendo un giorno a caso della settimana, è domenica.', ans: 'possibile', why: 'Domenica è uno dei 7 giorni della settimana.' },
        { prompt: 'Oggi è mercoledì. Domani sarà sabato.', ans: 'impossibile', why: 'Dopo mercoledì viene giovedì, non sabato!' },
        { prompt: 'Un giorno della settimana dura 24 ore.', ans: 'certo', why: 'Tutti i giorni durano esattamente 24 ore.' },
      ]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">📅 Esercizio: Giorni</div>
          <p class="text-sm sm:text-base font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-2xl p-4 max-w-md mx-auto">
            "${daysQ.prompt}"
          </p>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            Pensa all’ordine dei 7 giorni della settimana: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica.
          </div>
          <div class="flex flex-wrap justify-center gap-3">
            <button type="button" data-ans="certo" class="day-btn px-4 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-bold text-sm cursor-pointer hover:bg-emerald-100">Certo</button>
            <button type="button" data-ans="possibile" class="day-btn px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-900 font-bold text-sm cursor-pointer hover:bg-amber-100">Possibile</button>
            <button type="button" data-ans="impossibile" class="day-btn px-4 py-2 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-900 font-bold text-sm cursor-pointer hover:bg-rose-100">Impossibile</button>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        box.querySelectorAll('.day-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('caso-fb');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (btn.dataset.ans === daysQ.ans) {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = `Esatto! È ${daysQ.ans}. ${daysQ.why}`;
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = `Riprova! Pensa bene all’ordine dei giorni della settimana.`;
            }
          };
        });
      }, 0);

    /* --- E. LA RUOTA DELLA FORTUNA --- */
    } else if (active === 'ruota') {
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🎡 Esercizio: Ruota</div>
          <p class="text-sm text-slate-700">
            La ruota è divisa in quattro settori: <strong>2 rossi</strong>, <strong>1 blu</strong> e <strong>1 giallo</strong>.<br>
            Se fai girare la ruota, indica se ogni evento è <strong>certo</strong>, <strong>possibile</strong> o <strong>impossibile</strong>:
          </p>
          ${renderWheelSVG()}
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            I colori presenti sono rosso, blu e giallo. Non esiste alcun settore verde sulla ruota!
          </div>
          <div class="space-y-2.5 max-w-lg mx-auto text-sm font-bold text-slate-800">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>1. La freccia si ferma sul rosso:</span>
              <select id="whl-1" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>2. La freccia si ferma sul verde:</span>
              <select id="whl-2" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>3. Si ferma su uno dei 4 settori presenti:</span>
              <select id="whl-3" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">Scegli...</option><option value="certo">certo</option><option value="possibile">possibile</option><option value="impossibile">impossibile</option>
              </select>
            </div>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="whl-check-btn" class="px-5 py-2 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white text-sm font-bold cursor-pointer">Verifica</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        document.getElementById('whl-check-btn').onclick = () => {
          const a1 = document.getElementById('whl-1').value;
          const a2 = document.getElementById('whl-2').value;
          const a3 = document.getElementById('whl-3').value;
          const fb = document.getElementById('caso-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (a1 === 'possibile' && a2 === 'impossibile' && a3 === 'certo') {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = 'Esatto! 1. possibile, 2. impossibile (manca il verde), 3. certo!';
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = 'Riprova! Osserva bene quali colori compaiono nella ruota.';
          }
        };
      }, 0);

    /* --- F. FRUTTA (nuovo esercizio) --- */
    } else if (active === 'frutta') {
      const apples = randInt(3, 5);
      const bananas = randInt(1, 3);
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🍎 Esercizio: Frutta</div>
          <p class="text-sm text-slate-700">
            In un cestino ci sono <strong>${apples} mele</strong> e <strong>${bananas} banane</strong> (nessuna pera).<br>
            Se prendi un frutto a occhi chiusi, pescare una <strong>pera</strong> è:
          </p>
          <div class="p-4 rounded-2xl bg-lime-50 border-2 border-lime-200 max-w-md mx-auto flex flex-wrap justify-center gap-2 text-3xl">
            ${'🍎'.repeat(apples)}${'🍌'.repeat(bananas)}
          </div>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            Guarda dentro il cestino: ci sono mele e banane, ma quante pere vedi? Zero!
          </div>
          <div class="flex flex-wrap justify-center gap-3">
            <button type="button" data-ans="certo" class="fru-btn px-4 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-bold text-sm cursor-pointer hover:bg-emerald-100">Certo</button>
            <button type="button" data-ans="possibile" class="fru-btn px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-900 font-bold text-sm cursor-pointer hover:bg-amber-100">Possibile</button>
            <button type="button" data-ans="impossibile" class="fru-btn px-4 py-2 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-900 font-bold text-sm cursor-pointer hover:bg-rose-100">Impossibile</button>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        box.querySelectorAll('.fru-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('caso-fb');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (btn.dataset.ans === 'impossibile') {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = 'Esatto! È impossibile perché nel cestino non ci sono pere!';
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = 'Riprova! Nel cestino ci sono solo mele e banane.';
            }
          };
        });
      }, 0);

    /* --- G. IL DADO (nuovo esercizio) --- */
    } else if (active === 'dado') {
      const diceQ = pickRandom([
        { prompt: 'Lanciando un dado normale (con i numeri da 1 a 6), esce un numero minore di 7.', ans: 'certo', why: 'Tutti i numeri del dado (1, 2, 3, 4, 5, 6) sono minori di 7!' },
        { prompt: 'Lanciando un dado normale (da 1 a 6), esce il numero 8.', ans: 'impossibile', why: 'Sul dado normale il numero più grande è 6!' },
        { prompt: 'Lanciando un dado normale (da 1 a 6), esce il numero 4.', ans: 'possibile', why: 'Il 4 è una delle 6 facce del dado.' },
      ]);
      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🎲 Esercizio: Il Dado</div>
          <div class="text-5xl">🎲</div>
          <p class="text-sm sm:text-base font-bold text-slate-800 max-w-md mx-auto">${diceQ.prompt}</p>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            Su un dado normale ci sono solo i numeri: <strong>1, 2, 3, 4, 5, 6</strong>.
          </div>
          <div class="flex flex-wrap justify-center gap-3">
            <button type="button" data-ans="certo" class="dice-btn px-4 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-bold text-sm cursor-pointer hover:bg-emerald-100">Certo</button>
            <button type="button" data-ans="possibile" class="dice-btn px-4 py-2 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-900 font-bold text-sm cursor-pointer hover:bg-amber-100">Possibile</button>
            <button type="button" data-ans="impossibile" class="dice-btn px-4 py-2 rounded-xl bg-rose-50 border-2 border-rose-300 text-rose-900 font-bold text-sm cursor-pointer hover:bg-rose-100">Impossibile</button>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        box.querySelectorAll('.dice-btn').forEach((btn) => {
          btn.onclick = () => {
            const fb = document.getElementById('caso-fb');
            fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
            if (btn.dataset.ans === diceQ.ans) {
              fb.classList.add('bg-emerald-50', 'text-emerald-800');
              fb.textContent = `Esatto! È ${diceQ.ans}. ${diceQ.why}`;
            } else {
              fb.classList.add('bg-red-50', 'text-red-800');
              fb.textContent = `Riprova! Ricorda quali numeri ci sono su un dado normale.`;
            }
          };
        });
      }, 0);

    /* --- H. INDOVINA IL NUMERO --- */
    } else {
      const numsSet = new Set();
      while (numsSet.size < 3) {
        numsSet.add(randInt(0, 20));
      }
      const cards = Array.from(numsSet).sort((a, b) => a - b);
      const allEven = cards.every((n) => n % 2 === 0);
      const allOdd = cards.every((n) => n % 2 !== 0);

      const askPresent = Math.random() < 0.7;
      let absentNum = randInt(0, 20);
      while (cards.includes(absentNum)) absentNum = randInt(0, 20);
      const q1Num = askPresent ? pickRandom(cards) : absentNum;
      const q1Text = `È possibile pescare il numero ${q1Num}.`;
      const q1Ans = askPresent ? 'V' : 'F';

      const askEven = Math.random() < 0.5;
      const q2Text = askEven ? 'È certo pescare un numero pari.' : 'È certo pescare un numero dispari.';
      const q2Ans = (askEven ? allEven : allOdd) ? 'V' : 'F';

      const askAbsent = Math.random() < 0.7;
      let absentNum2 = randInt(0, 20);
      while (cards.includes(absentNum2)) absentNum2 = randInt(0, 20);
      const q3Num = askAbsent ? absentNum2 : pickRandom(cards);
      const q3Text = `È impossibile pescare il numero ${q3Num}.`;
      const q3Ans = askAbsent ? 'V' : 'F';

      const parityHelp = allEven
        ? 'sono <strong>tutti pari</strong>'
        : allOdd
          ? 'sono <strong>tutti dispari</strong>'
          : 'sono <strong>sia pari che dispari</strong>';

      bodyHtml = `
        <div class="space-y-4 text-center">
          <div class="text-xs font-extrabold uppercase tracking-wide text-teal-700">🔢 Esercizio: Numeri</div>
          <p class="text-sm text-slate-700">
            In un sacchetto ci sono tre cartoncini con i numeri <strong>${cards[0]}</strong>, <strong>${cards[1]}</strong> e <strong>${cards[2]}</strong>.<br>
            Pesco un cartoncino senza guardare. Indica se le affermazioni sono <strong>Vere (V)</strong> o <strong>False (F)</strong>.
          </p>
          <div class="flex justify-center gap-4 p-4 rounded-2xl bg-slate-100 border-2 border-slate-300 max-w-md mx-auto">
            ${cards.map((n) => `
              <div class="w-16 h-20 rounded-xl bg-white border-4 border-indigo-500 shadow-md flex items-center justify-center text-3xl font-black text-indigo-900">
                ${n}
              </div>`).join('')}
          </div>
          <div id="caso-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
            I numeri nel sacchetto (${cards.join(', ')}) ${parityHelp}. Controlla se il numero richiesto è presente oppure no!
          </div>
          <div class="space-y-2.5 max-w-lg mx-auto text-sm font-bold text-slate-800">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>• ${q1Text}</span>
              <select id="num-1" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">V / F</option><option value="V">Vero</option><option value="F">Falso</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>• ${q2Text}</span>
              <select id="num-2" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">V / F</option><option value="V">Vero</option><option value="F">Falso</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <span>• ${q3Text}</span>
              <select id="num-3" class="px-2 py-1 rounded-lg border border-slate-300 bg-white">
                <option value="">V / F</option><option value="V">Vero</option><option value="F">Falso</option>
              </select>
            </div>
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="caso-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="num-check-btn" class="px-5 py-2 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white text-sm font-bold cursor-pointer">Verifica</button>
            ${nextBtnHtml}
          </div>
          <div id="caso-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
        </div>`;

      setTimeout(() => {
        document.getElementById('caso-help-btn').onclick = () => document.getElementById('caso-help').classList.toggle('hidden');
        document.getElementById('caso-next-verify-btn').onclick = () => renderPalestraCaso(true);
        document.getElementById('num-check-btn').onclick = () => {
          const a1 = document.getElementById('num-1').value;
          const a2 = document.getElementById('num-2').value;
          const a3 = document.getElementById('num-3').value;
          const fb = document.getElementById('caso-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (a1 === q1Ans && a2 === q2Ans && a3 === q3Ans) {
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Tutte le risposte sono corrette (${q1Ans}, ${q2Ans}, ${q3Ans})!`;
          } else {
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `Riprova! Osserva bene i tre cartoncini (${cards.join(', ')}) e controlla il suggerimento.`;
          }
        };
      }, 0);
    }
  }

  box.innerHTML = `<div class="space-y-4">${tabsHtml}${bodyHtml}</div>`;
  box.querySelectorAll('.caso-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraCasoMode = btn.dataset.mode;
      renderPalestraCaso(palestraCasoMode === 'verifica');
    };
  });
}




/* =========================================================================
   AREA 17: Detective dei Dati (Caccia al numero & Retta macchiata INVALSI)
========================================================================= */
let palestraCacciaMode = 'retta-macchiata'; // 'retta-macchiata' | 'caccia'

function renderPalestraCaccia() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'retta-macchiata', label: '🖋️ Retta macchiata' },
    { id: 'caccia', label: '🔍 Caccia al numero' },
  ];

  const tabsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
      <h3 class="text-lg font-extrabold text-slate-900">Detective dei Dati</h3>
      <div class="flex flex-wrap gap-1.5">
        ${tabs.map((t) => `
          <button type="button" data-mode="${t.id}"
            class="cac-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
              palestraCacciaMode === t.id
                ? 'bg-[#102a43] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">${t.label}</button>`).join('')}
      </div>
    </div>
  `;

  let bodyHtml = '';

  /* -------------------------------------------------------------------
     1. RETTA MACCHIATA (stile quesito D6 INVALSI, numeri random 1–199)
  ------------------------------------------------------------------- */
  if (palestraCacciaMode === 'retta-macchiata') {
    const step = pickRandom([1, 2, 5, 10]);
    const tickCount = 8; // 8 tacche sulla retta
    const maxStart = Math.max(1, 199 - step * (tickCount - 1));
    const rawStart = randInt(1, maxStart);
    // Arrotonda leggermente l'inizio per avere numeri più leggibili con passo 5 o 10
    const start = step >= 5 ? Math.max(step, Math.floor(rawStart / step) * step) : rawStart;
    const ticks = Array.from({ length: tickCount }, (_, i) => start + i * step);

    // Sceglie una tacca da nascondere con la macchia (non ai bordi estremi)
    const blotIdx = randInt(2, tickCount - 3);
    const answer = ticks[blotIdx];

    // Quali etichette numeriche mostrare come riferimento (stile D6: solo alcune tacche)
    const visibleIndices = new Set([1, tickCount - 1]);
    if (blotIdx + 1 < tickCount) visibleIndices.add(blotIdx + 1);
    if (blotIdx - 2 >= 0) visibleIndices.add(blotIdx - 2);
    visibleIndices.delete(blotIdx);

    // Genera 3 opzioni (A, B, C) plausibili e ordinate
    const optSet = new Set([answer]);
    const deltas = shuffleArray([-step, step, -1, 1, -2 * step, 2 * step, step - 1, -(step - 1)]);
    for (const d of deltas) {
      if (optSet.size >= 3) break;
      const cand = answer + d;
      if (cand >= 1 && cand <= 199) optSet.add(cand);
    }
    const options = Array.from(optSet).sort((a, b) => a - b);
    const letters = ['A', 'B', 'C'];

    // Calcola la posizione SVG di ogni tacca
    const svgWidth = 640;
    const startX = 48;
    const endX = svgWidth - 48;
    const spacing = (endX - startX) / (tickCount - 1);
    const lineY = 48;

    const svgTicks = ticks.map((val, i) => {
      const x = startX + i * spacing;
      if (i === blotIdx) {
        // Tacca + macchia d'inchiostro nera
        return `
          <line x1="${x}" y1="${lineY - 14}" x2="${x}" y2="${lineY + 14}" stroke="#475569" stroke-width="2.5" />
          <g transform="translate(${x}, ${lineY + 34})">
            <path d="M-18,-6 C-24,-14 -12,-22 -4,-16 C4,-24 18,-18 16,-8 C26,-2 22,12 10,12 C6,22 -8,22 -12,12 C-24,14 -28,2 -18,-6 Z" fill="#1e293b" />
            <circle cx="-22" cy="-12" r="2.2" fill="#1e293b" />
            <circle cx="22" cy="14" r="2" fill="#1e293b" />
            <circle cx="14" cy="-18" r="1.8" fill="#1e293b" />
            <text x="0" y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">?</text>
          </g>
        `;
      }
      const label = visibleIndices.has(i)
        ? `<text x="${x}" y="${lineY + 42}" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">${val}</text>`
        : '';
      return `
        <line x1="${x}" y1="${lineY - 14}" x2="${x}" y2="${lineY + 14}" stroke="#475569" stroke-width="2.5" />
        ${label}
      `;
    }).join('');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">Osserva questa retta dei numeri. La macchia nasconde un numero. Quale?</p>

        <div class="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 max-w-2xl mx-auto">
          <svg viewBox="0 0 ${svgWidth} 120" class="w-full h-auto max-h-32">
            <!-- Linea principale con freccia -->
            <line x1="16" y1="${lineY}" x2="${svgWidth - 18}" y2="${lineY}" stroke="#475569" stroke-width="3" />
            <polygon points="${svgWidth - 10},${lineY} ${svgWidth - 24},${lineY - 7} ${svgWidth - 24},${lineY + 7}" fill="#475569" />
            ${svgTicks}
          </svg>
        </div>

        <div id="retta-mac-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-lg mx-auto">
          💡 Ragiona così: osserva due numeri vicini già scritti sulla retta e conta quante tacche li separano. Ogni salto verso destra vale <strong>+${step}</strong>!
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-md mx-auto">
          ${options.map((opt, idx) => `
            <button type="button" data-val="${opt}"
              class="retta-mac-opt px-4 py-3 rounded-xl border-2 border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 text-slate-900 font-extrabold text-base cursor-pointer transition shadow-xs">
              ${letters[idx]}. <span class="ml-1">${opt}</span>
            </button>`).join('')}
        </div>

        <div class="flex flex-wrap justify-center gap-2 pt-1">
          <button type="button" id="retta-mac-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="retta-mac-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova retta</button>
        </div>

        <div id="cac-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    setTimeout(() => {
      document.getElementById('retta-mac-help-btn').onclick = () => {
        document.getElementById('retta-mac-help').classList.toggle('hidden');
      };
      document.getElementById('retta-mac-new-btn').onclick = () => renderPalestraCaccia();

      box.querySelectorAll('.retta-mac-opt').forEach((btn) => {
        btn.onclick = () => {
          const val = Number(btn.dataset.val);
          const fb = document.getElementById('cac-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (val === answer) {
            btn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-600');
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Esatto! Il numero nascosto dalla macchia è ${answer} (ogni tacca vale +${step}).`;
          } else {
            btn.classList.add('opacity-50', 'bg-slate-200');
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `${val} non è il numero giusto. Clicca "Aiuto" per scoprire quanto vale ogni tacca!`;
          }
        };
      });
    }, 0);

  /* -------------------------------------------------------------------
     2. CACCIA AL NUMERO (originale)
  ------------------------------------------------------------------- */
  } else {
    const maxN = 100;
    const secret = randInt(2, maxN - 1);
    const isOdd = secret % 2 === 1;
    const low = Math.max(1, secret - randInt(1, 3));
    const high = Math.min(maxN, secret + randInt(1, 3));
    const extraHint = `La somma delle sue cifre è ${String(secret).split('').reduce((acc, d) => acc + Number(d), 0)}`;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <div class="flex flex-wrap items-center justify-end gap-2">
          <button type="button" id="cac-help-btn" class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="cac-new-btn" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuovo caso</button>
        </div>
        <div class="text-sm text-slate-700 bg-indigo-50 border border-indigo-200 rounded-2xl p-3 max-w-lg mx-auto text-left space-y-1">
          <div>🔍 È un numero <strong>${isOdd ? 'dispari' : 'pari'}</strong></div>
          <div>🔍 È <strong>maggiore di ${low}</strong> e <strong>minore di ${high}</strong></div>
          <div>🔍 ${extraHint}</div>
        </div>
        <div id="cac-help" class="hidden text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 max-w-md mx-auto">
          Guarda solo i numeri compresi tra <strong>${low + 1}</strong> e <strong>${high - 1}</strong>, scegli quelli <strong>${isOdd ? 'dispari' : 'pari'}</strong> e somma le loro cifre!
        </div>
        <p class="text-xs text-slate-500">Clicca il numero misterioso tra 1 e ${maxN}:</p>
        <div class="grid grid-cols-5 sm:grid-cols-10 gap-2 max-w-xl mx-auto">
          ${Array.from({ length: maxN }).map((_, i) => {
            const n = i + 1;
            return `<button type="button" data-num="${n}" class="cac-btn py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-indigo-100 font-extrabold text-slate-800 cursor-pointer transition">${n}</button>`;
          }).join('')}
        </div>
        <div id="cac-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    setTimeout(() => {
      document.getElementById('cac-help-btn').onclick = () => document.getElementById('cac-help').classList.toggle('hidden');
      document.getElementById('cac-new-btn').onclick = () => renderPalestraCaccia();
      box.querySelectorAll('.cac-btn').forEach((btn) => {
        btn.onclick = () => {
          const n = Number(btn.dataset.num);
          const fb = document.getElementById('cac-fb');
          fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
          if (n === secret) {
            btn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-600');
            fb.classList.add('bg-emerald-50', 'text-emerald-800');
            fb.textContent = `Catturato! Il numero misterioso era proprio ${secret}.`;
          } else {
            btn.classList.add('opacity-40', 'bg-slate-200');
            fb.classList.add('bg-red-50', 'text-red-800');
            fb.textContent = `${n} non rispetta tutti gli indizi. Riprova!`;
          }
        };
      });
    }, 0);
  }

  box.innerHTML = `<div class="space-y-4">${tabsHtml}${bodyHtml}</div>`;
  box.querySelectorAll('.cac-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraCacciaMode = btn.dataset.mode;
      renderPalestraCaccia();
    };
  });
}
/* =========================================================================
   AREA 18: Costruzioni impossibili
   Doppio menu:
   1) Simmetria assiale (4 attività random con "Aiuto" + rotazione 3D libro)
   2) Mattoncini impossibili (stile INVALSI: quale costruzione NON si può fare?)
========================================================================= */
let palestraCostruzioniSection = 'simmetria'; // 'simmetria' | 'mattoncini'
let palestraCostruzioniMode = 'macchie';      // 'macchie' | 'oggetti' | 'quadretti' | 'figure'
let palestraMattonciniMode = 'quale-no';      // 'quale-no' | 'quanti-mancano'

function renderPalestraCostruzioni() {
  const box = document.getElementById('palestra-content');

  // Menu principale (2 sezioni)
  const mainMenuHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-200">
      <h3 class="text-lg font-extrabold text-slate-900">Costruzioni impossibili</h3>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-section="simmetria"
          class="cost-sec-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            palestraCostruzioniSection === 'simmetria'
              ? 'bg-[#102a43] text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }">
          🪞 Simmetria assiale
        </button>
        <button type="button" data-section="mattoncini"
          class="cost-sec-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition ${
            palestraCostruzioniSection === 'mattoncini'
              ? 'bg-[#102a43] text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }">
          🧱 Mattoncini impossibili
        </button>
      </div>
    </div>
  `;

  let subMenuHtml = '';
  let bodyHtml = '';
  const letters = ['A', 'B', 'C'];

  /* ===================================================================
     SEZIONE A: SIMMETRIA ASSIALE (4 attività, senza "Asse esterno")
  =================================================================== */
  if (palestraCostruzioniSection === 'simmetria') {
    const tabs = [
      { id: 'macchie', label: '🎨 Macchie simmetriche' },
      { id: 'oggetti', label: '🦋 Animali e oggetti' },
      { id: 'quadretti', label: '🔲 Quadretti simmetrici' },
      { id: 'figure', label: '🔷 Figure geometriche' },
    ];

    if (!tabs.some((t) => t.id === palestraCostruzioniMode)) {
      palestraCostruzioniMode = 'macchie';
    }

    subMenuHtml = `
      <div class="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pb-2 border-b border-slate-100">
        ${tabs.map((t) => `
          <button type="button" data-mode="${t.id}"
            class="cost-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
              palestraCostruzioniMode === t.id
                ? 'bg-teal-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">${t.label}</button>`).join('')}
      </div>
    `;

        /* --- 1. MACCHIE SIMMETRICHE (con rotazione 3D a pagina di libro) --- */
    if (palestraCostruzioniMode === 'macchie') {
      const names = ['Piera', 'Marco', 'Giulia', 'Luca', 'Sara'];
      const childName = pickRandom(names);
      const palette = shuffleArray(['#475569', '#94a3b8', '#0f172a', '#2563eb', '#dc2626', '#059669']).slice(0, 3);
      const blobs = [
        { x: randInt(16, 40), y: randInt(18, 34), r: randInt(10, 14), color: palette[0], kind: 'big' },
        { x: randInt(54, 82), y: randInt(44, 60), r: randInt(9, 12), color: palette[1], kind: 'oval' },
        { x: randInt(18, 42), y: randInt(74, 88), r: randInt(6, 8), color: palette[2], kind: 'dot' },
      ];

      const drawBlobSvg = (b, offsetX = 0, mirrorX = false, flipY = false) => {
        const cx = mirrorX ? 100 - b.x : b.x;
        const cy = flipY ? 100 - b.y : b.y;
        const x = offsetX + cx;
        if (b.kind === 'big') {
          const dx = mirrorX ? -b.r * 0.7 : b.r * 0.7;
          const dy = flipY ? b.r * 0.7 : -b.r * 0.7;
          return `
            <circle cx="${x}" cy="${cy}" r="${b.r}" fill="${b.color}" opacity="0.92" />
            <circle cx="${x + dx}" cy="${cy + dy}" r="${b.r * 0.58}" fill="${b.color}" opacity="0.92" />
            <circle cx="${x - dx * 0.5}" cy="${cy - dy * 0.6}" r="${b.r * 0.25}" fill="${b.color}" opacity="0.85" />
          `;
        }
        if (b.kind === 'oval') {
          const rx = b.r * 1.4;
          const ry = b.r * 0.9;
          const dx = mirrorX ? b.r * 0.85 : -b.r * 0.85;
          return `
            <ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${b.color}" opacity="0.9" />
            <circle cx="${x + dx}" cy="${cy}" r="${b.r * 0.45}" fill="${b.color}" opacity="0.9" />
          `;
        }
        return `<circle cx="${x}" cy="${cy}" r="${b.r}" fill="${b.color}" />`;
      };

      const leftBlobsSvg = blobs.map((b) => drawBlobSvg(b, 0, false, false)).join('');

      // Card 3D interattiva: la metà sinistra ruota in 3D come una pagina di libro
      const prompt3dHtml = `
        <div class="relative w-[260px] h-[130px] mx-auto rounded-lg border-2 border-slate-400 bg-white overflow-visible" style="perspective: 700px;">
          <svg viewBox="0 0 100 100" class="absolute left-0 top-0 w-1/2 h-full opacity-30 pointer-events-none">
            ${leftBlobsSvg}
          </svg>
          <div id="cost-book-page"
            class="absolute left-0 top-0 w-1/2 h-full pointer-events-none"
            style="transform-origin: 100% 50%; transform: rotateY(0deg); transition: transform 1.1s cubic-bezier(0.4, 0.0, 0.2, 1); transform-style: preserve-3d;">
            <svg viewBox="0 0 100 100" class="w-full h-full">
              ${leftBlobsSvg}
            </svg>
          </div>
          <div class="absolute left-1/2 top-0 h-full -translate-x-1/2 border-l-[3px] border-dashed border-red-600 z-10 pointer-events-none"></div>
        </div>
      `;

      const renderSheet = (mode) => {
        let right = '';
        if (mode === 'sym') right = blobs.map((b) => drawBlobSvg(b, 100, true, false)).join('');
        if (mode === 'shift') right = blobs.map((b) => drawBlobSvg(b, 100, false, false)).join('');
        if (mode === 'vflip') right = blobs.map((b) => drawBlobSvg(b, 100, true, true)).join('');
        return `
          <svg viewBox="0 0 200 100" class="w-full max-w-[260px] h-auto rounded-lg border-2 border-slate-400 bg-white mx-auto">
            ${leftBlobsSvg}
            <line x1="100" y1="0" x2="100" y2="100" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,4" />
            ${right}
          </svg>
        `;
      };

      const options = shuffleArray([
        { id: 'sym', correct: true },
        { id: 'shift', correct: false },
        { id: 'vflip', correct: false },
      ]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm sm:text-base font-bold text-slate-800">
            <strong>${childName}</strong> usa i colori a tempera per fare alcune macchie sulla parte sinistra di un foglio.<br>
            Subito dopo piega il foglio lungo la linea tratteggiata. Che cosa vede quando riapre il foglio?
          </p>
          <div class="inline-flex flex-col items-center gap-3 p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">
            ${prompt3dHtml}
            <button type="button" id="cost-flip-btn"
              class="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold cursor-pointer transition shadow-xs">
              📖 Ruota come un libro
            </button>
          </div>
          <div id="cost-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
            💡 Prova il pulsante <strong>"Ruota come un libro"</strong>! Quando pieghi il foglio lungo la linea tratteggiata, le macchie <strong>vicine alla piega</strong> si stampano <strong>ancora vicine alla piega</strong>, mentre quelle in alto restano in alto (come allo specchio)!
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
            ${options.map((opt, idx) => `
              <button type="button" data-correct="${opt.correct}"
                class="cost-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition shadow-xs space-y-2">
                <div class="text-sm font-extrabold text-slate-800">${letters[idx]}.</div>
                ${renderSheet(opt.id)}
              </button>`).join('')}
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="cost-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="cost-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
          </div>
          <div id="cost-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
        </div>
      `;

    /* --- 2. ANIMALI E OGGETTI (con rotazione 3D a pagina di libro) --- */
    } else if (palestraCostruzioniMode === 'oggetti') {
      const items = [
        {
          name: 'la farfalla',
          leftPath: `
            <ellipse cx="64" cy="36" rx="28" ry="18" transform="rotate(-18 64 36)" fill="#ec4899" stroke="#831843" stroke-width="2.2" />
            <ellipse cx="68" cy="64" rx="22" ry="15" transform="rotate(15 68 64)" fill="#f472b6" stroke="#831843" stroke-width="2.2" />
            <circle cx="58" cy="34" r="6" fill="#fef08a" />
            <path d="M98,20 Q92,6 84,12" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
            <rect x="94" y="20" width="6" height="60" rx="3" fill="#1e293b" />
          `,
        },
        {
          name: 'la casetta',
          leftPath: `
            <polygon points="100,14 36,46 100,46" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round" />
            <rect x="48" y="46" width="52" height="40" fill="#fef3c7" stroke="#92400e" stroke-width="2.5" />
            <rect x="58" y="54" width="16" height="16" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
            <rect x="84" y="64" width="16" height="22" fill="#92400e" />
          `,
        },
        {
          name: 'l’albero di Natale',
          leftPath: `
            <rect x="92" y="76" width="8" height="14" fill="#78350f" />
            <polygon points="100,12 58,42 78,42 44,64 68,64 36,78 100,78" fill="#16a34a" stroke="#14532d" stroke-width="2.2" stroke-linejoin="round" />
            <circle cx="72" cy="52" r="4" fill="#ef4444" />
            <circle cx="62" cy="70" r="4" fill="#facc15" />
          `,
        },
        {
          name: 'il cuore',
          leftPath: `
            <path d="M100,82 C62,62 32,44 38,24 C44,10 66,10 82,22 C92,29 98,36 100,40 Z" fill="#e11d48" stroke="#881337" stroke-width="2.5" stroke-linejoin="round" />
            <circle cx="58" cy="28" r="5" fill="#fda4af" opacity="0.85" />
          `,
        },
        {
          name: 'il pesciolino',
          leftPath: `
            <path d="M100,24 C68,24 44,36 32,50 C44,64 68,76 100,76 Z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="2.5" stroke-linejoin="round" />
            <polygon points="32,50 12,30 12,70" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.2" stroke-linejoin="round" />
            <circle cx="76" cy="44" r="4.5" fill="#0f172a" />
            <circle cx="77" cy="42.5" r="1.5" fill="#ffffff" />
          `,
        },
        {
          name: 'il razzo spaziale',
          leftPath: `
            <path d="M100,8 C80,22 72,44 72,72 L100,72 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2.2" stroke-linejoin="round" />
            <polygon points="100,8 82,26 100,26" fill="#ef4444" stroke="#991b1b" stroke-width="2" stroke-linejoin="round" />
            <polygon points="72,54 50,76 72,72" fill="#ef4444" stroke="#991b1b" stroke-width="2" stroke-linejoin="round" />
            <circle cx="88" cy="42" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
            <rect x="72" y="56" width="28" height="6" fill="#2563eb" />
            <polygon points="100,72 80,72 86,92 94,84 100,94" fill="#f97316" stroke="#c2410c" stroke-width="1.5" stroke-linejoin="round" />
          `,
        },
        {
          name: 'il gufo',
          leftPath: `
            <ellipse cx="82" cy="56" rx="28" ry="30" fill="#92400e" stroke="#451a03" stroke-width="2.2" />
            <polygon points="62,28 54,12 76,22" fill="#78350f" stroke="#451a03" stroke-width="2" stroke-linejoin="round" />
            <ellipse cx="62" cy="60" rx="12" ry="20" transform="rotate(12 62 60)" fill="#78350f" stroke="#451a03" stroke-width="2" />
            <circle cx="82" cy="40" r="11" fill="#fef3c7" stroke="#451a03" stroke-width="2" />
            <circle cx="84" cy="40" r="5" fill="#0f172a" />
            <circle cx="86" cy="38" r="1.8" fill="#ffffff" />
            <polygon points="100,46 92,52 100,60" fill="#f59e0b" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round" />
            <path d="M84,84 L78,92 M84,84 L84,93 M84,84 L90,92" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" />
          `,
        },
        {
          name: 'il castello',
          leftPath: `
            <rect x="38" y="34" width="24" height="54" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
            <polygon points="34,34 50,14 66,34" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round" />
            <line x1="50" y1="14" x2="50" y2="5" stroke="#475569" stroke-width="2" />
            <polygon points="50,5 38,9 50,13" fill="#facc15" />
            <rect x="62" y="48" width="38" height="40" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
            <rect x="66" y="40" width="10" height="8" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
            <rect x="84" y="40" width="10" height="8" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
            <rect x="46" y="46" width="8" height="14" rx="4" fill="#1e293b" />
            <path d="M82,88 L82,66 Q82,56 100,56 L100,88 Z" fill="#78350f" stroke="#451a03" stroke-width="2" />
          `,
        },
        {
          name: 'il robot',
          leftPath: `
            <line x1="82" y1="20" x2="72" y2="8" stroke="#475569" stroke-width="2.5" stroke-linecap="round" />
            <circle cx="72" cy="8" r="4" fill="#ef4444" />
            <rect x="68" y="20" width="32" height="24" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2" />
            <rect x="75" y="27" width="14" height="8" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5" />
            <rect x="62" y="46" width="38" height="32" rx="4" fill="#64748b" stroke="#1e293b" stroke-width="2" />
            <circle cx="76" cy="56" r="4" fill="#facc15" />
            <rect x="72" y="66" width="16" height="6" rx="2" fill="#22c55e" />
            <path d="M62,52 L44,52 L44,68" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="72" y="78" width="12" height="14" fill="#475569" stroke="#1e293b" stroke-width="2" />
          `,
        },
        {
          name: 'la corona reale',
          leftPath: `
            <polygon points="32,76 24,30 52,52 68,22 84,52 100,18 100,76" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round" />
            <rect x="32" y="74" width="68" height="12" rx="2" fill="#eab308" stroke="#a16207" stroke-width="2" />
            <circle cx="24" cy="27" r="4.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5" />
            <circle cx="68" cy="19" r="4.5" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5" />
            <polygon points="52,64 46,56 52,48 58,56" fill="#ef4444" stroke="#991b1b" stroke-width="1.5" />
            <circle cx="80" cy="64" r="4" fill="#22c55e" stroke="#166534" stroke-width="1.5" />
          `,
        },
      ];
      const obj = pickRandom(items);

      // Card 3D interattiva: la metà sinistra ruota in 3D con l'asse centrale come fulcro
      const prompt3dHtml = `
        <div class="relative w-[260px] h-[130px] mx-auto rounded-lg border-2 border-slate-400 bg-white overflow-visible" style="perspective: 700px;">
          <svg viewBox="0 0 100 100" class="absolute left-0 top-0 w-1/2 h-full opacity-30 pointer-events-none">
            ${obj.leftPath}
          </svg>
          <div id="cost-book-page"
            class="absolute left-0 top-0 w-1/2 h-full pointer-events-none"
            style="transform-origin: 100% 50%; transform: rotateY(0deg); transition: transform 1.1s cubic-bezier(0.4, 0.0, 0.2, 1); transform-style: preserve-3d;">
            <svg viewBox="0 0 100 100" class="w-full h-full">
              ${obj.leftPath}
            </svg>
          </div>
          <div class="absolute left-1/2 top-0 h-full -translate-x-1/2 border-l-[3px] border-dashed border-red-600 z-10 pointer-events-none"></div>
        </div>
      `;

      const renderObjCard = (mode) => {
        let rightG = '';
        if (mode === 'sym') rightG = `<g transform="translate(200,0) scale(-1,1)">${obj.leftPath}</g>`;
        if (mode === 'shift') rightG = `<g transform="translate(100,0)">${obj.leftPath}</g>`;
        if (mode === 'vflip') rightG = `<g transform="translate(200,100) scale(-1,-1)">${obj.leftPath}</g>`;
        return `
          <svg viewBox="0 0 200 100" class="w-full max-w-[260px] h-auto rounded-lg border-2 border-slate-400 bg-white mx-auto">
            ${obj.leftPath}
            <line x1="100" y1="0" x2="100" y2="100" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,4" />
            ${rightG}
          </svg>
        `;
      };

      const options = shuffleArray([
        { id: 'sym', correct: true },
        { id: 'shift', correct: false },
        { id: 'vflip', correct: false },
      ]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm sm:text-base font-bold text-slate-800">
            Quale disegno completa correttamente <strong>${obj.name}</strong> in modo simmetrico rispetto alla linea tratteggiata?
          </p>
          <div class="inline-flex flex-col items-center gap-3 p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">
            ${prompt3dHtml}
            <button type="button" id="cost-flip-btn"
              class="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold cursor-pointer transition shadow-xs">
              📖 Ruota come un libro
            </button>
          </div>
          <div id="cost-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
            💡 Prova il pulsante <strong>"Ruota come un libro"</strong>! L'asse rosso funziona come la rilegatura di un libro: la parte sinistra si ribalta specularmente a destra mantenendo la stessa altezza.
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
            ${options.map((opt, idx) => `
              <button type="button" data-correct="${opt.correct}"
                class="cost-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition shadow-xs space-y-2">
                <div class="text-sm font-extrabold text-slate-800">${letters[idx]}.</div>
                ${renderObjCard(opt.id)}
              </button>`).join('')}
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="cost-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="cost-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
          </div>
          <div id="cost-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
        </div>
      `;


    /* --- 3. QUADRETTI SIMMETRICI (garantisce 3 opzioni sempre diverse!) --- */
    } else if (palestraCostruzioniMode === 'quadretti') {
      const allCells = [
        '0,0', '0,1', '0,2', '0,3',
        '1,1', '1,2', '1,3',
        '2,0', '2,2', '2,3',
        '3,1', '3,2',
      ];

      const getRightSignature = (shapeSet, mode) => {
        const res = [];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            let filled = false;
            if (mode === 'sym') filled = shapeSet.has(`${r},${3 - c}`);
            if (mode === 'shift') filled = shapeSet.has(`${r},${c}`);
            if (mode === 'vflip') filled = shapeSet.has(`${3 - r},${3 - c}`);
            if (filled) res.push(`${r},${c}`);
          }
        }
        return res.join('|');
      };

      let shape = new Set();
      let tries = 0;
      while (tries < 50) {
        const candidate = new Set(shuffleArray(allCells).slice(0, 6));
        const sigSym = getRightSignature(candidate, 'sym');
        const sigShift = getRightSignature(candidate, 'shift');
        const sigVflip = getRightSignature(candidate, 'vflip');
        if (sigSym !== sigShift && sigSym !== sigVflip && sigShift !== sigVflip) {
          shape = candidate;
          break;
        }
        tries++;
      }

      const baseColor = pickRandom(['#2563eb', '#0d9488', '#7c3aed', '#ea580c']);

      const renderGrid = (mode) => {
        let cells = '';
        const size = 20;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const filled = shape.has(`${r},${c}`);
            cells += `<rect x="${c * size}" y="${r * size}" width="${size}" height="${size}" fill="${filled ? baseColor : '#ffffff'}" stroke="#cbd5e1" stroke-width="1" />`;
          }
        }
        if (mode !== 'prompt') {
          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
              let filled = false;
              if (mode === 'sym') filled = shape.has(`${r},${3 - c}`);
              if (mode === 'shift') filled = shape.has(`${r},${c}`);
              if (mode === 'vflip') filled = shape.has(`${3 - r},${3 - c}`);
              cells += `<rect x="${80 + c * size}" y="${r * size}" width="${size}" height="${size}" fill="${filled ? baseColor : '#ffffff'}" stroke="#cbd5e1" stroke-width="1" />`;
            }
          }
        } else {
          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
              cells += `<rect x="${80 + c * size}" y="${r * size}" width="${size}" height="${size}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />`;
            }
          }
        }
        return `
          <svg viewBox="0 0 160 80" class="w-full max-w-[260px] h-auto rounded-lg border-2 border-slate-400 bg-white mx-auto">
            ${cells}
            <line x1="80" y1="0" x2="80" y2="80" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3" />
          </svg>
        `;
      };

      const options = shuffleArray([
        { id: 'sym', correct: true },
        { id: 'shift', correct: false },
        { id: 'vflip', correct: false },
      ]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm sm:text-base font-bold text-slate-800">
            Osserva la figura colorata a sinistra della linea rossa.<br>
            Quale griglia mostra correttamente la sua <strong>figura simmetrica</strong>?
          </p>
          <div class="inline-block p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">${renderGrid('prompt')}</div>
          <div id="cost-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
            💡 Ragiona così: conta quanti quadretti di distanza ci sono tra ogni quadretto colorato e la <strong>linea rossa</strong>. Dall'altra parte deve trovarsi alla <strong>stessa distanza</strong> e alla <strong>stessa altezza</strong>!
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
            ${options.map((opt, idx) => `
              <button type="button" data-correct="${opt.correct}"
                class="cost-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition shadow-xs space-y-2">
                <div class="text-sm font-extrabold text-slate-800">${letters[idx]}.</div>
                ${renderGrid(opt.id)}
              </button>`).join('')}
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="cost-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="cost-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
          </div>
          <div id="cost-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
        </div>
      `;

    /* --- 4. FIGURE GEOMETRICHE --- */
    } else if (palestraCostruzioniMode === 'figure') {
      const color = pickRandom(['#2563eb', '#dc2626', '#059669', '#7c3aed', '#d97706']);
      const shapes = [
        { name: 'un triangolo rettangolo', leftPath: `<polygon points="30,82 88,82 88,18" fill="${color}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />` },
        { name: 'una freccia', leftPath: `<polygon points="22,38 56,38 56,20 88,50 56,80 56,62 22,62" fill="${color}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />` },
        { name: 'una bandierina', leftPath: `<line x1="88" y1="16" x2="88" y2="86" stroke="#0f172a" stroke-width="3" stroke-linecap="round" /><polygon points="88,18 28,36 88,54" fill="${color}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />` },
        { name: 'un trapezio', leftPath: `<polygon points="24,80 88,80 88,26 50,26" fill="${color}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />` },
        { name: 'una forma a L', leftPath: `<polygon points="26,20 50,20 50,60 88,60 88,82 26,82" fill="${color}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />` },
      ];
      const fig = pickRandom(shapes);

      const renderGeoCard = (mode) => {
        let rightG = '';
        if (mode === 'sym')   rightG = `<g transform="translate(200,0) scale(-1,1)">${fig.leftPath}</g>`;
        if (mode === 'shift') rightG = `<g transform="translate(100,0)">${fig.leftPath}</g>`;
        if (mode === 'vflip') rightG = `<g transform="translate(100,0) rotate(90 50 50)">${fig.leftPath}</g>`;
        return `
          <svg viewBox="0 0 200 100" class="w-full max-w-[260px] h-auto rounded-lg border-2 border-slate-400 bg-white mx-auto">
            ${fig.leftPath}
            <line x1="100" y1="0" x2="100" y2="100" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3" />
            ${rightG}
          </svg>
        `;
      };

      const options = shuffleArray([
        { id: 'sym', correct: true },
        { id: 'shift', correct: false },
        { id: 'vflip', correct: false },
      ]);

      bodyHtml = `
        <div class="space-y-4 text-center">
          <p class="text-sm sm:text-base font-bold text-slate-800">
            Osserva <strong>${fig.name}</strong> a sinistra dell'asse rosso.<br>
            Quale immagine mostra correttamente la figura simmetrica?
          </p>
          <div class="inline-block p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">${renderGeoCard('prompt')}</div>
          <div id="cost-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
            💡 Ragiona così: immagina di <strong>ribaltare il foglio</strong> lungo la linea rossa. Ogni punta che guarda a destra deve guardare a sinistra, e i lati vicini all'asse restano vicini all'asse!
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
            ${options.map((opt, idx) => `
              <button type="button" data-correct="${opt.correct}"
                class="cost-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition shadow-xs space-y-2">
                <div class="text-sm font-extrabold text-slate-800">${letters[idx]}.</div>
                ${renderGeoCard(opt.id)}
              </button>`).join('')}
          </div>
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="cost-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
            <button type="button" id="cost-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
          </div>
          <div id="cost-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
        </div>
      `;
    }
  
  /* ===================================================================
     SEZIONE B: MATTONCINI IMPOSSIBILI (stile INVALSI: 2D e 3D)
  =================================================================== */

  } else {
    const subTabs = [
      { id: 'quale-no', label: '🚫 Mattoncini 2D' },
      { id: 'mattoncini-3d', label: '🧊 Mattoncini 3D' },
    ];

    subMenuHtml = `
      <div class="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pb-2 border-b border-slate-100">
        ${subTabs.map((t) => `
          <button type="button" data-mmode="${t.id}"
            class="cost-mtab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
              palestraMattonciniMode === t.id
                ? 'bg-orange-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">
            ${t.label}
          </button>`).join('')}
      </div>
    `;

    const BRICK_COLORS = {
      nero:   { face: '#1e293b', top: '#475569', side: '#0f172a', stroke: '#0f172a', label: 'nero' },
      grigio: { face: '#64748b', top: '#94a3b8', side: '#475569', stroke: '#334155', label: 'grigio' },
      bianco: { face: '#e2e8f0', top: '#f8fafc', side: '#cbd5e1', stroke: '#94a3b8', label: 'bianco' },
      blu:    { face: '#2563eb', top: '#60a5fa', side: '#1d4ed8', stroke: '#1e3a8a', label: 'blu' },
      rosso:  { face: '#dc2626', top: '#f87171', side: '#b91c1c', stroke: '#7f1d1d', label: 'rosso' },
      verde:  { face: '#16a34a', top: '#4ade80', side: '#15803d', stroke: '#14532d', label: 'verde' },
    };

    const names = ['Sofia', 'Marco', 'Giulia', 'Matteo', 'Emma', 'Leo'];
    const childName = pickRandom(names);

    const scenarios = [
      {
        inventory: [
          { color: 'nero', len: 2, qty: 2 },
          { color: 'grigio', len: 3, qty: 1 },
          { color: 'grigio', len: 2, qty: 1 },
          { color: 'bianco', len: 4, qty: 1 },
          { color: 'bianco', len: 2, qty: 2 },
        ],
        valid1: {
          blocks: [
            { col: 0, row: 0, len: 3, color: 'grigio' },
            { col: 3, row: 0, len: 2, color: 'nero' },
            { col: 1, row: 1, len: 2, color: 'nero' },
            { col: 3, row: 1, len: 2, color: 'bianco' },
            { col: 1, row: 2, len: 2, color: 'bianco' },
            { col: 3, row: 2, len: 2, color: 'grigio' },
            { col: 3, row: 3, len: 4, color: 'bianco' },
          ],
        },
        valid2: {
          blocks: [
            { col: 0, row: 0, len: 4, color: 'bianco' },
            { col: 4, row: 0, len: 2, color: 'nero' },
            { col: 0, row: 1, len: 2, color: 'grigio' },
            { col: 4, row: 1, len: 2, color: 'bianco' },
            { col: 0, row: 2, len: 2, color: 'bianco' },
            { col: 2, row: 2, len: 2, color: 'nero' },
            { col: 4, row: 2, len: 3, color: 'grigio' },
          ],
        },
        invalid: {
          reason: 'usa <strong>2 mattoncini grigi da 3</strong>, ma nel set ce n’è solo <strong>1</strong> (l’altro grigio è lungo 2)!',
          blocks: [
            { col: 0, row: 0, len: 4, color: 'bianco' },
            { col: 4, row: 0, len: 2, color: 'nero' },
            { col: 1, row: 1, len: 3, color: 'grigio' },
            { col: 4, row: 1, len: 2, color: 'bianco' },
            { col: 2, row: 2, len: 3, color: 'grigio' },
            { col: 5, row: 2, len: 2, color: 'nero' },
          ],
        },
      },
      {
        inventory: [
          { color: 'blu', len: 2, qty: 2 },
          { color: 'rosso', len: 3, qty: 1 },
          { color: 'rosso', len: 2, qty: 1 },
          { color: 'bianco', len: 4, qty: 1 },
          { color: 'bianco', len: 2, qty: 1 },
        ],
        valid1: {
          blocks: [
            { col: 0, row: 0, len: 4, color: 'bianco' },
            { col: 4, row: 0, len: 2, color: 'blu' },
            { col: 0, row: 1, len: 3, color: 'rosso' },
            { col: 3, row: 1, len: 2, color: 'blu' },
            { col: 1, row: 2, len: 2, color: 'rosso' },
            { col: 3, row: 2, len: 2, color: 'bianco' },
          ],
        },
        valid2: {
          blocks: [
            { col: 0, row: 0, len: 3, color: 'rosso' },
            { col: 3, row: 0, len: 2, color: 'rosso' },
            { col: 0, row: 1, len: 4, color: 'bianco' },
            { col: 4, row: 1, len: 2, color: 'blu' },
            { col: 1, row: 2, len: 2, color: 'blu' },
            { col: 3, row: 2, len: 2, color: 'bianco' },
          ],
        },
        invalid: {
          reason: 'usa <strong>2 mattoncini bianchi da 4</strong>, ma nel set ce n’è solo <strong>1</strong>!',
          blocks: [
            { col: 0, row: 0, len: 4, color: 'bianco' },
            { col: 4, row: 0, len: 2, color: 'blu' },
            { col: 1, row: 1, len: 4, color: 'bianco' },
            { col: 0, row: 2, len: 3, color: 'rosso' },
            { col: 3, row: 2, len: 2, color: 'blu' },
          ],
        },
      },
      {
        inventory: [
          { color: 'nero', len: 2, qty: 1 },
          { color: 'grigio', len: 4, qty: 1 },
          { color: 'grigio', len: 2, qty: 2 },
          { color: 'rosso', len: 3, qty: 1 },
          { color: 'blu', len: 2, qty: 2 },
        ],
        valid1: {
          blocks: [
            { col: 0, row: 0, len: 4, color: 'grigio' },
            { col: 4, row: 0, len: 2, color: 'blu' },
            { col: 0, row: 1, len: 2, color: 'grigio' },
            { col: 2, row: 1, len: 3, color: 'rosso' },
            { col: 0, row: 2, len: 2, color: 'nero' },
            { col: 2, row: 2, len: 2, color: 'grigio' },
            { col: 4, row: 2, len: 2, color: 'blu' },
          ],
        },
        valid2: {
          blocks: [
            { col: 0, row: 0, len: 3, color: 'rosso' },
            { col: 3, row: 0, len: 2, color: 'nero' },
            { col: 0, row: 1, len: 2, color: 'blu' },
            { col: 2, row: 1, len: 4, color: 'grigio' },
            { col: 1, row: 2, len: 2, color: 'grigio' },
            { col: 3, row: 2, len: 2, color: 'blu' },
            { col: 5, row: 2, len: 2, color: 'grigio' },
          ],
        },
        invalid: {
          reason: 'usa <strong>2 mattoncini neri da 2</strong>, ma nel set ce n’è solo <strong>1</strong>!',
          blocks: [
            { col: 0, row: 0, len: 4, color: 'grigio' },
            { col: 4, row: 0, len: 2, color: 'nero' },
            { col: 1, row: 1, len: 2, color: 'nero' },
            { col: 3, row: 1, len: 3, color: 'rosso' },
            { col: 1, row: 2, len: 2, color: 'blu' },
            { col: 3, row: 2, len: 2, color: 'grigio' },
          ],
        },
      },
      {
        inventory: [
          { color: 'verde', len: 3, qty: 1 },
          { color: 'verde', len: 2, qty: 2 },
          { color: 'rosso', len: 2, qty: 1 },
          { color: 'blu', len: 4, qty: 1 },
        ],
        valid1: {
          blocks: [
            { col: 0, row: 0, len: 4, color: 'blu' },
            { col: 0, row: 1, len: 2, color: 'verde' },
            { col: 2, row: 1, len: 2, color: 'rosso' },
            { col: 0, row: 2, len: 3, color: 'verde' },
            { col: 3, row: 2, len: 2, color: 'verde' },
          ],
        },
        valid2: {
          blocks: [
            { col: 0, row: 0, len: 3, color: 'verde' },
            { col: 3, row: 0, len: 2, color: 'rosso' },
            { col: 0, row: 1, len: 4, color: 'blu' },
            { col: 0, row: 2, len: 2, color: 'verde' },
            { col: 2, row: 2, len: 2, color: 'verde' },
          ],
        },
        invalid: {
          reason: 'usa <strong>2 mattoncini rossi da 2</strong>, ma nel set ce n’è solo <strong>1</strong>!',
          blocks: [
            { col: 0, row: 0, len: 4, color: 'blu' },
            { col: 0, row: 1, len: 2, color: 'rosso' },
            { col: 2, row: 1, len: 2, color: 'rosso' },
            { col: 0, row: 2, len: 3, color: 'verde' },
          ],
        },
      },
    ];

    const sc = pickRandom(scenarios);
    const is3D = palestraMattonciniMode === 'mattoncini-3d';

    // Helper 2D
    const drawBrick2D = (x, y, len, colorKey, unitW = 20, unitH = 18) => {
      const c = BRICK_COLORS[colorKey] || BRICK_COLORS.grigio;
      const w = len * unitW;
      const studs = Array.from({ length: len }, (_, i) => {
        const sx = x + i * unitW + unitW / 2;
        return `<rect x="${sx - 5.5}" y="${y - 4.5}" width="11" height="5" rx="1.5" fill="${c.top}" stroke="${c.stroke}" stroke-width="1" />`;
      }).join('');
      return `<g>${studs}<rect x="${x}" y="${y}" width="${w}" height="${unitH}" rx="2" fill="${c.face}" stroke="${c.stroke}" stroke-width="1.3" /></g>`;
    };

    // Helper 3D isometrico (faccia frontale, lato destro, faccia superiore + piolini 3D)
    const drawBrick3D = (x, y, len, colorKey, unitW = 20, unitH = 18) => {
      const c = BRICK_COLORS[colorKey] || BRICK_COLORS.grigio;
      const w = len * unitW;
      const dx = 9;  // profondità destra
      const dy = -6; // profondità verso l'alto
      const studs = Array.from({ length: len }, (_, i) => {
        const sx = x + i * unitW + unitW / 2 + dx * 0.5;
        const sy = y + dy * 0.5;
        return `
          <ellipse cx="${sx}" cy="${sy}" rx="5.2" ry="2.6" fill="${c.face}" stroke="${c.stroke}" stroke-width="0.9" />
          <rect x="${sx - 5.2}" y="${sy - 3.6}" width="10.4" height="3.6" fill="${c.face}" stroke="${c.stroke}" stroke-width="0.6" />
          <ellipse cx="${sx}" cy="${sy - 3.6}" rx="5.2" ry="2.6" fill="${c.top}" stroke="${c.stroke}" stroke-width="0.9" />
        `;
      }).join('');
      return `
        <g>
          <!-- Faccia superiore -->
          <polygon points="${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}" fill="${c.top}" stroke="${c.stroke}" stroke-width="1.2" stroke-linejoin="round" />
          <!-- Piolini 3D -->
          ${studs}
          <!-- Faccia frontale -->
          <rect x="${x}" y="${y}" width="${w}" height="${unitH}" fill="${c.face}" stroke="${c.stroke}" stroke-width="1.2" />
          <!-- Lato destro in ombra -->
          <polygon points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + unitH + dy} ${x + w},${y + unitH}" fill="${c.side}" stroke="${c.stroke}" stroke-width="1.2" stroke-linejoin="round" />
        </g>
      `;
    };

    const drawBrickFn = is3D ? drawBrick3D : drawBrick2D;

    const renderInventorySvg = (inv) => {
      const pieces = [];
      inv.forEach((item) => {
        for (let i = 0; i < item.qty; i++) pieces.push({ color: item.color, len: item.len });
      });
      const shuffled = shuffleArray(pieces);
      const unitW = 20;
      const unitH = 18;
      let cx = 14;
      let cy = is3D ? 28 : 22;
      let out = '';
      shuffled.forEach((p) => {
        const w = p.len * unitW + (is3D ? 10 : 0);
        if (cx + w > 310) {
          cx = 14;
          cy += is3D ? 40 : 36;
        }
        out += drawBrickFn(cx, cy, p.len, p.color, unitW, unitH);
        cx += w + 18;
      });
      const svgH = Math.max(96, cy + 32);
      return `<svg viewBox="0 0 326 ${svgH}" class="w-full max-w-md h-auto mx-auto">${out}</svg>`;
    };

    const renderBuildSvg = (blocks) => {
      const unitW = 20;
      const unitH = 18;
      const maxCol = Math.max(...blocks.map((b) => b.col + b.len));
      const maxRow = Math.max(...blocks.map((b) => b.row + 1));
      const extraX = is3D ? 14 : 0;
      const extraY = is3D ? 12 : 0;
      const svgW = Math.max(170, maxCol * unitW + 26 + extraX);
      const svgH = Math.max(96, maxRow * unitH + 26 + extraY);
      const offsetX = (svgW - (maxCol * unitW + extraX)) / 2;
      const baseY = svgH - 8;

      // Ordina per riga (dal basso all'alto) e da sinistra a destra per una sovrapposizione 3D corretta
      const sorted = [...blocks].sort((a, b) => (a.row - b.row) || (a.col - b.col));
      const out = sorted.map((b) => drawBrickFn(
        offsetX + b.col * unitW,
        baseY - (b.row + 1) * unitH,
        b.len,
        b.color,
        unitW,
        unitH
      )).join('');

      return `<svg viewBox="0 0 ${svgW} ${svgH}" class="w-full max-w-[240px] h-auto mx-auto">${out}</svg>`;
    };

    const options = shuffleArray([
      { ...sc.valid1, correct: false },
      { ...sc.valid2, correct: false },
      { ...sc.invalid, correct: true },
    ]);

    const invListHtml = sc.inventory.map((it) => {
      const cName = BRICK_COLORS[it.color].label;
      return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-amber-200">
        <strong>${it.qty}×</strong> ${cName} da <strong>${it.len}</strong>
      </span>`;
    }).join(' ');

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">
          <strong>${childName}</strong> usa questi mattoncini ${is3D ? 'in <strong>3D</strong>' : ''} per fare delle costruzioni.<br>
          Solo una di queste costruzioni <strong class="underline text-rose-700">non</strong> può essere fatta da ${childName}. Quale?
        </p>

        <div class="p-3 sm:p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 max-w-xl mx-auto">
          ${renderInventorySvg(sc.inventory)}
        </div>

        <div id="cost-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 max-w-2xl mx-auto space-y-2">
          <div>💡 Ragiona così: conta quanti mattoncini di ogni <strong>colore</strong> e <strong>lunghezza</strong> (numero di piolini) ha ${childName}, poi controlla ogni costruzione una alla volta:</div>
          <div class="flex flex-wrap justify-center gap-1.5">${invListHtml}</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
          ${options.map((opt, idx) => `
            <button type="button" data-correct="${opt.correct}" data-reason="${opt.reason ? opt.reason.replace(/"/g, '&quot;') : ''}"
              class="cost-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-orange-50 hover:border-orange-300 cursor-pointer transition shadow-xs space-y-2 flex flex-col items-center justify-between">
              <div class="text-sm font-extrabold text-slate-800">${letters[idx]}.</div>
              ${renderBuildSvg(opt.blocks)}
            </button>`).join('')}
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="cost-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="cost-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
        </div>

        <div id="cost-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-xl mx-auto"></div>
      </div>
    `;
  }

  box.innerHTML = `<div class="space-y-4">${mainMenuHtml}${subMenuHtml}${bodyHtml}</div>`;

  // Eventi menu principale
  box.querySelectorAll('.cost-sec-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraCostruzioniSection = btn.dataset.section;
      renderPalestraCostruzioni();
    };
  });

  // Eventi sottomenu simmetria
  box.querySelectorAll('.cost-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraCostruzioniMode = btn.dataset.mode;
      renderPalestraCostruzioni();
    };
  });

  // Eventi sottomenu mattoncini (2D / 3D)
  box.querySelectorAll('.cost-mtab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraMattonciniMode = btn.dataset.mmode;
      renderPalestraCostruzioni();
    };
  });

  document.getElementById('cost-help-btn').onclick = () => {
    document.getElementById('cost-help').classList.toggle('hidden');
  };

    document.getElementById('cost-new-btn').onclick = () => {
    renderPalestraCostruzioni();
  };

  // --- PULSANTE ROTAZIONE 3D A PAGINA DI LIBRO ---
  const flipBtn = document.getElementById('cost-flip-btn');
  const bookPage = document.getElementById('cost-book-page');
  if (flipBtn && bookPage) {
    let flipped = false;
    flipBtn.addEventListener('click', () => {
      flipped = !flipped;
      bookPage.style.transform = flipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
      flipBtn.textContent = flipped ? '↩️ Chiudi la pagina' : '📖 Ruota come un libro';
    });
  }

  box.querySelectorAll('.cost-opt-btn').forEach((btn) => {
    btn.onclick = () => {
      const isOk = btn.dataset.correct === 'true';
      const fb = document.getElementById('cost-fb');
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (isOk) {
        btn.classList.add('border-emerald-500', 'bg-emerald-50');
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        if (palestraCostruzioniSection === 'mattoncini') {
          const reason = btn.dataset.reason || '';
          fb.innerHTML = `Esatto! Questa costruzione è impossibile perché ${reason}`;
        } else {
          fb.textContent = 'Esatto! Hai riconosciuto perfettamente la figura simmetrica rispetto all’asse!';
        }
      } else {
        btn.classList.add('opacity-50', 'border-red-300');
        fb.classList.add('bg-red-50', 'text-red-800');
        if (palestraCostruzioniSection === 'mattoncini') {
          fb.textContent = 'Questa costruzione si può fare! Conta bene i colori e la lunghezza dei mattoncini e riprova.';
        } else {
          fb.textContent = 'Non è questa: controlla sia l’orientamento speculare sia la distanza dall’asse centrale.';
        }
      }
    };
  });
}

/* =========================================================================
   AREA 19: Frecce e relazioni (in stile INVALSI D15)
   4 attività random con SVG dinamici e pulsante "Aiuto"
========================================================================= */
let palestraFrecceMode = 'd15'; // 'd15' | 'scopri' | 'catena' | 'vf'

function renderPalestraFrecce() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'd15', label: '🎯 Scegli l’immagine (D15)' },
    { id: 'scopri', label: '🔍 Scopri la regola' },
    { id: 'catena', label: '❓ Completa la catena' },
    { id: 'vf', label: '➡️ Vero o Falso?' },
  ];

  const tabsHtml = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
      <h3 class="text-lg font-extrabold text-slate-900">Frecce e relazioni</h3>
      <div class="flex flex-wrap gap-1.5">
        ${tabs.map((t) => `
          <button type="button" data-mode="${t.id}"
            class="frecce-tab-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
              palestraFrecceMode === t.id
                ? 'bg-[#102a43] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }">${t.label}</button>`).join('')}
      </div>
    </div>
  `;

  // Helper SVG per disegnare 3 numeri collegati da 2 frecce in stile INVALSI
  const drawArrowChainSvg = (a, b, c, layoutIdx = 0) => {
    const layouts = [
      // Alto-destra -> basso-centro -> alto-sinistra (come Immagine A di D15)
      { p1: [148, 28], p2: [96, 86], p3: [34, 38] },
      // Basso-destra -> basso-centro -> alto-sinistra (come Immagine B di D15)
      { p1: [148, 84], p2: [78, 84], p3: [64, 24] },
      // Alto-centro -> basso-centro -> alto-destra (come Immagine C di D15)
      { p1: [76, 22], p2: [76, 86], p3: [140, 32] },
    ];
    const L = layouts[layoutIdx % layouts.length];

    // Accorcia leggermente i segmenti per non sovrapporsi alle cifre
    const arrowLine = (from, to) => {
      const dx = to[0] - from[0];
      const dy = to[1] - from[1];
      const dist = Math.hypot(dx, dy) || 1;
      const pad = 20;
      const x1 = from[0] + (dx / dist) * pad;
      const y1 = from[1] + (dy / dist) * pad;
      const x2 = to[0] - (dx / dist) * pad;
      const y2 = to[1] - (dy / dist) * pad;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#334155" stroke-width="2.4" marker-end="url(#frecce-arrowhead)" />`;
    };

    return `
      <svg viewBox="0 0 180 110" class="w-full max-w-[200px] h-auto rounded-xl border-2 border-slate-300 bg-white mx-auto">
        <defs>
          <marker id="frecce-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#334155" />
          </marker>
        </defs>
        ${arrowLine(L.p1, L.p2)}
        ${arrowLine(L.p2, L.p3)}
        <text x="${L.p1[0]}" y="${L.p1[1] + 6}" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">${a}</text>
        <text x="${L.p2[0]}" y="${L.p2[1] + 6}" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">${b}</text>
        <text x="${L.p3[0]}" y="${L.p3[1] + 6}" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">${c}</text>
      </svg>
    `;
  };

  let bodyHtml = '';
  const letters = ['A', 'B', 'C'];

  /* -------------------------------------------------------------------
     1. SCEGLI L'IMMAGINE GIUSTA (stile quesito INVALSI D15)
  ------------------------------------------------------------------- */
  if (palestraFrecceMode === 'd15') {
    const rules = [
      {
        label: 'il suo triplo',
        short: '× 3',
        makeValid: () => {
          const a = pickRandom([1, 2, 3, 4, 5]);
          return [a, a * 3, a * 9];
        },
        makeWrong1: () => {
          const a = pickRandom([2, 3, 4]);
          return [a, a * 3, a * 6]; // prima ×3, seconda ×2
        },
        makeWrong2: () => {
          const a = pickRandom([2, 3, 4]);
          return [a, a * 2, a * 4]; // sempre ×2
        },
        hint: 'Per passare da un numero al suo <strong>triplo</strong> devi moltiplicare <strong>× 3</strong> su <strong>entrambe</strong> le frecce!',
      },
      {
        label: 'il suo doppio',
        short: '× 2',
        makeValid: () => {
          const a = pickRandom([2, 3, 4, 5, 6, 7]);
          return [a, a * 2, a * 4];
        },
        makeWrong1: () => {
          const a = pickRandom([2, 3, 4]);
          return [a, a * 2, a * 6]; // prima ×2, seconda ×3
        },
        makeWrong2: () => {
          const a = pickRandom([3, 4, 5]);
          return [a, a + 2, a + 4]; // +2 invece di ×2
        },
        hint: 'Per trovare il <strong>doppio</strong> devi moltiplicare <strong>× 2</strong> (sommare il numero a se stesso) su tutte e due le frecce!',
      },
      {
        label: 'il numero aumentato di 5 (+5)',
        short: '+ 5',
        makeValid: () => {
          const a = randInt(2, 25);
          return [a, a + 5, a + 10];
        },
        makeWrong1: () => {
          const a = randInt(2, 25);
          return [a, a + 5, a + 9];
        },
        makeWrong2: () => {
          const a = randInt(2, 25);
          return [a, a + 4, a + 9];
        },
        hint: 'Controlla la differenza su <strong>entrambe</strong> le frecce: dal primo al secondo e dal secondo al terzo devi sempre fare <strong>+ 5</strong>.',
      },
      {
        label: 'la sua metà',
        short: ': 2',
        makeValid: () => {
          const c = pickRandom([2, 3, 4, 5, 6]);
          return [c * 4, c * 2, c];
        },
        makeWrong1: () => {
          const c = pickRandom([2, 3, 4, 5]);
          return [c * 4, c * 2, c + 1];
        },
        makeWrong2: () => {
          const c = pickRandom([4, 6, 8]);
          return [c, c - 2, c - 4];
        },
        hint: 'Per passare da un numero alla sua <strong>metà</strong> devi dividere <strong>: 2</strong> su tutte e due le frecce!',
      },
    ];

    const r = pickRandom(rules);
    const options = shuffleArray([
      { vals: r.makeValid(), correct: true },
      { vals: r.makeWrong1(), correct: false },
      { vals: r.makeWrong2(), correct: false },
    ]);

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">
          Solo in una di queste immagini la freccia collega <strong class="underline">sempre</strong> un numero con <strong>${r.label}</strong>. In quale?
        </p>

        <div id="frecce-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
          💡 ${r.hint}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
          ${options.map((opt, idx) => `
            <button type="button" data-correct="${opt.correct}"
              class="frecce-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer transition shadow-xs space-y-2">
              ${drawArrowChainSvg(opt.vals[0], opt.vals[1], opt.vals[2], idx)}
              <div class="text-sm font-extrabold text-slate-800">Immagine ${letters[idx]}</div>
            </button>`).join('')}
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="frecce-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="frecce-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
        </div>

        <div id="frecce-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
      </div>
    `;

  /* -------------------------------------------------------------------
     2. SCOPRI LA REGOLA DELLA FRECCIA
  ------------------------------------------------------------------- */
  } else if (palestraFrecceMode === 'scopri') {
    const rulePool = [
      { label: '«è il doppio di» / × 2', pairs: [[2, 4], [5, 10], [7, 14]] },
      { label: '«è il triplo di» / × 3', pairs: [[2, 6], [4, 12], [5, 15]] },
      { label: '«aumenta di 4» (+ 4)', pairs: [[3, 7], [9, 13], [15, 19]] },
      { label: '«diminuisce di 3» (− 3)', pairs: [[10, 7], [14, 11], [20, 17]] },
      { label: '«è la metà di» / : 2', pairs: [[8, 4], [12, 6], [20, 10]] },
    ];
    const targetRule = pickRandom(rulePool);
    const distractors = shuffleArray(rulePool.filter((x) => x.label !== targetRule.label)).slice(0, 2);
    const options = shuffleArray([
      { label: targetRule.label, correct: true },
      ...distractors.map((d) => ({ label: d.label, correct: false })),
    ]);

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">
          Osserva le frecce tra le coppie di numeri. <strong>Quale regola</strong> rappresenta la freccia?
        </p>

        <div class="flex flex-wrap justify-center gap-4 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 max-w-xl mx-auto">
          ${targetRule.pairs.map(([x, y]) => `
            <div class="flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-4 py-2 font-black text-xl text-slate-900 shadow-xs">
              <span>${x}</span>
              <span class="text-indigo-600 font-extrabold">→</span>
              <span>${y}</span>
            </div>`).join('')}
        </div>

        <div id="frecce-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-xl mx-auto">
          💡 Ragiona così: prova la regola su <strong>tutte e tre</strong> le coppie. Se funziona solo sulla prima coppia ma non sulle altre due, non è la regola giusta!
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
          ${options.map((opt, idx) => `
            <button type="button" data-correct="${opt.correct}"
              class="frecce-opt-btn p-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer transition shadow-xs font-extrabold text-slate-800 text-sm">
              ${letters[idx]}. ${opt.label}
            </button>`).join('')}
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="frecce-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="frecce-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
        </div>

        <div id="frecce-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-lg mx-auto"></div>
      </div>
    `;

  /* -------------------------------------------------------------------
     3. COMPLETA LA CATENA CON LE FRECCE
  ------------------------------------------------------------------- */
  } else if (palestraFrecceMode === 'catena') {
    const start = randInt(2, 6);
    const rule = pickRandom([
      { label: '× 2', apply: (n) => n * 2 },
      { label: '× 3', apply: (n) => n * 3 },
      { label: '+ 4', apply: (n) => n + 4 },
      { label: '+ 6', apply: (n) => n + 6 },
    ]);
    const n1 = start;
    const n2 = rule.apply(n1);
    const n3 = rule.apply(n2);
    const hidePos = pickRandom([1, 2]); // 1 = centrale, 2 = finale
    const answer = hidePos === 1 ? n2 : n3;

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">
          Ogni freccia applica la regola <strong>${rule.label}</strong>. Quale numero va al posto del <strong>?</strong>
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 bg-slate-50 border-2 border-slate-200 rounded-2xl p-5 max-w-xl mx-auto">
          <div class="w-16 h-16 rounded-2xl border-2 border-slate-300 bg-white flex items-center justify-center font-black text-2xl text-slate-900 shadow-xs">${n1}</div>
          <div class="flex flex-col items-center">
            <span class="text-xs font-extrabold text-indigo-700">${rule.label}</span>
            <span class="text-2xl font-black text-indigo-600 leading-none">→</span>
          </div>
          ${hidePos === 1
            ? `<input id="frecce-chain-input" type="number" placeholder="?" class="w-16 h-16 text-center rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 font-black text-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400" />`
            : `<div class="w-16 h-16 rounded-2xl border-2 border-slate-300 bg-white flex items-center justify-center font-black text-2xl text-slate-900 shadow-xs">${n2}</div>`}
          <div class="flex flex-col items-center">
            <span class="text-xs font-extrabold text-indigo-700">${rule.label}</span>
            <span class="text-2xl font-black text-indigo-600 leading-none">→</span>
          </div>
          ${hidePos === 2
            ? `<input id="frecce-chain-input" type="number" placeholder="?" class="w-16 h-16 text-center rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 font-black text-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400" />`
            : `<div class="w-16 h-16 rounded-2xl border-2 border-slate-300 bg-white flex items-center justify-center font-black text-2xl text-slate-900 shadow-xs">${n3}</div>`}
        </div>

        <div id="frecce-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-md mx-auto">
          💡 Ragiona così: parti dal numero prima del <strong>?</strong> (${hidePos === 1 ? n1 : n2}) e applica la regola <strong>${rule.label}</strong>!
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="frecce-chain-check" class="px-6 py-2.5 rounded-xl bg-[#1db954] hover:bg-[#179b45] text-white font-extrabold text-sm cursor-pointer">Verifica</button>
          <button type="button" id="frecce-help-btn" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="frecce-new-btn" class="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
        </div>

        <div id="frecce-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto"></div>
      </div>
    `;

    setTimeout(() => {
      document.getElementById('frecce-chain-check').onclick = () => {
        const val = parseInt(document.getElementById('frecce-chain-input').value, 10);
        const fb = document.getElementById('frecce-fb');
        fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
        if (val === answer) {
          fb.classList.add('bg-emerald-50', 'text-emerald-800');
          fb.textContent = `Esatto! Il numero mancante è proprio ${answer} (${n1} → ${n2} → ${n3}).`;
        } else {
          fb.classList.add('bg-red-50', 'text-red-800');
          fb.textContent = 'Riprova! Applica bene la regola indicata sopra la freccia.';
        }
      };
    }, 0);

  /* -------------------------------------------------------------------
     4. VERO O FALSO CON LE FRECCE
  ------------------------------------------------------------------- */
  } else {
    const cases = [
      { a: 3, b: 6, c: 12, claim: 'La freccia collega sempre un numero con il suo <strong>doppio</strong>.', isTrue: true, explain: '3×2 = 6 e 6×2 = 12!' },
      { a: 4, b: 8, c: 15, claim: 'La freccia collega sempre un numero con il suo <strong>doppio</strong>.', isTrue: false, explain: '4×2 = 8, ma il doppio di 8 è 16 (non 15)!' },
      { a: 2, b: 6, c: 18, claim: 'La freccia collega sempre un numero con il suo <strong>triplo</strong>.', isTrue: true, explain: '2×3 = 6 e 6×3 = 18!' },
      { a: 3, b: 9, c: 18, claim: 'La freccia collega sempre un numero con il suo <strong>triplo</strong>.', isTrue: false, explain: '3×3 = 9, ma il triplo di 9 è 27 (non 18)!' },
      { a: 16, b: 8, c: 4, claim: 'La freccia collega sempre un numero con la sua <strong>metà</strong>.', isTrue: true, explain: '16:2 = 8 e 8:2 = 4!' },
    ];
    const item = pickRandom(cases);

    bodyHtml = `
      <div class="space-y-4 text-center">
        <p class="text-sm sm:text-base font-bold text-slate-800">${item.claim}</p>
        <div class="max-w-xs mx-auto">${drawArrowChainSvg(item.a, item.b, item.c, 1)}</div>

        <div id="frecce-help" class="hidden text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 max-w-md mx-auto">
          💡 Ragiona così: controlla la prima freccia (da ${item.a} a ${item.b}) e poi la seconda freccia (da ${item.b} a ${item.c}). Devono essere <strong>entrambe</strong> vere!
        </div>

        <div class="flex justify-center gap-3">
          <button type="button" data-correct="${item.isTrue === true}" class="frecce-opt-btn px-6 py-3 rounded-xl border-2 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-extrabold text-sm cursor-pointer">✅ VERO</button>
          <button type="button" data-correct="${item.isTrue === false}" class="frecce-opt-btn px-6 py-3 rounded-xl border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900 font-extrabold text-sm cursor-pointer">❌ FALSO</button>
        </div>

        <div class="flex flex-wrap justify-center gap-2">
          <button type="button" id="frecce-help-btn" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer">💡 Aiuto</button>
          <button type="button" id="frecce-new-btn" class="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">🔄 Nuova attività</button>
        </div>

        <div id="frecce-fb" class="hidden text-sm font-bold px-4 py-2.5 rounded-xl max-w-md mx-auto" data-explain="${item.explain}"></div>
      </div>
    `;
  }

  box.innerHTML = `<div class="space-y-4">${tabsHtml}${bodyHtml}</div>`;

  box.querySelectorAll('.frecce-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraFrecceMode = btn.dataset.mode;
      renderPalestraFrecce();
    };
  });

  document.getElementById('frecce-help-btn').onclick = () => {
    document.getElementById('frecce-help').classList.toggle('hidden');
  };

  document.getElementById('frecce-new-btn').onclick = () => {
    renderPalestraFrecce();
  };

  box.querySelectorAll('.frecce-opt-btn').forEach((btn) => {
    btn.onclick = () => {
      const isOk = btn.dataset.correct === 'true';
      const fb = document.getElementById('frecce-fb');
      const explain = fb.dataset.explain || '';
      fb.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-red-50', 'text-red-800');
      if (isOk) {
        btn.classList.add('border-emerald-500', 'bg-emerald-50');
        fb.classList.add('bg-emerald-50', 'text-emerald-800');
        fb.textContent = explain ? `Esatto! ${explain}` : 'Esatto! Tutte le frecce rispettano la regola!';
      } else {
        btn.classList.add('opacity-50', 'border-red-300');
        fb.classList.add('bg-red-50', 'text-red-800');
        fb.textContent = explain ? `Riprova! ${explain}` : 'Non è questa: controlla con attenzione tutte e due le frecce!';
      }
    };
  });
}

window.renderPalestraFrecce = renderPalestraFrecce;
window.renderPalestraCostruzioni = renderPalestraCostruzioni;
window.renderPalestraCostruzioni = renderPalestraCostruzioni;
window.renderPalestraCostruzioni = renderPalestraCostruzioni;
window.renderPalestraCostruzioni = renderPalestraCostruzioni;
window.renderPalestraDoppi = renderPalestraDoppi;
window.renderPalestraRighello = renderPalestraRighello;
window.renderPalestraTempo = renderPalestraTempo;
window.renderPalestraTangram = renderPalestraTangram;
window.openPalestraArea = openPalestraArea;
window.renderPalestraCorpo = renderPalestraCorpo;
window.checkStima = checkStima;
window.groupStima = groupStima;
window.renderPalestraPosto = renderPalestraPosto;
window.renderPalestraRetta = renderPalestraRetta;
window.renderPalestraEuro = renderPalestraEuro;
window.renderPalestraCifre = renderPalestraCifre;
window.renderPalestraFrazioni = renderPalestraFrazioni;
window.renderPalestraGeometria = renderPalestraGeometria;
window.renderPalestraResto = renderPalestraResto;
window.renderPalestraBottega = renderPalestraBottega;
window.renderPalestraSartoria = renderPalestraSartoria;
window.renderPalestraIndovinelli = renderPalestraIndovinelli;
window.renderPalestraCaso = renderPalestraCaso;
window.renderPalestraCaccia = renderPalestraCaccia;

// Avvia la prima area appena si apre la scheda
window.addEventListener('DOMContentLoaded', () => {
  openPalestraArea('corpo', true);
});


/* =========================================================================
   AREA 0: Precedente e successivo ("Le unità" e "Le decine")
========================================================================= */
let palestraPrecSuccMode = 'unita'; // 'unita' | 'decine'

function renderPalestraPrecSucc() {
  const box = document.getElementById('palestra-content');
  const tabs = [
    { id: 'unita', label: '1️⃣ Le unità' },
    { id: 'decine', label: '🔟 Le decine' },
  ];

  let bodyHtml = '';

  if (palestraPrecSuccMode === 'unita') {
    bodyHtml = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 class="text-xl font-extrabold text-slate-900">Il numero prima e il numero dopo</h4>
            <p class="text-sm sm:text-base text-slate-600 mt-1">
              Scrivi un numero al centro oppure usa "Numero casuale". Premi "Nascondi numeri" per metterti alla prova e, se ti serve aiuto, apri la linea dei numeri.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="ex-random-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer transition">
              🔄 Numero casuale
            </button>
            <button id="ex-hide-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#102a43] text-white hover:bg-[#1a3e5c] cursor-pointer transition">
              Nascondi numeri
            </button>
            <button id="ex-help-line-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-sky-100 text-sky-800 hover:bg-sky-200 cursor-pointer transition">
              Aiuto: linea dei numeri
            </button>
          </div>
        </div>

        <!-- 3 riquadri: Precedente - Numero (modificabile) - Successivo -->
        <div class="grid grid-cols-3 gap-3 max-w-md mx-auto items-center">
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Precedente</div>
            <div id="ex-prev-display" class="text-2xl font-extrabold text-slate-800">14</div>
            <input id="ex-prev-input" type="number"
              class="hidden w-full text-center text-xl font-extrabold border-2 border-sky-400 rounded-lg py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="?" />
          </div>

          <div class="rounded-xl border-2 border-[#102a43] bg-white p-3 text-center shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Numero</div>
            <input id="ex-curr-input" type="number" min="1" max="9999" value="15"
              class="w-full text-center text-2xl font-extrabold text-[#102a43] bg-transparent rounded-lg py-0.5 focus:outline-none focus:ring-2 focus:ring-sky-300" />
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Successivo</div>
            <div id="ex-next-display" class="text-2xl font-extrabold text-slate-800">16</div>
            <input id="ex-next-input" type="number"
              class="hidden w-full text-center text-xl font-extrabold border-2 border-sky-400 rounded-lg py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="?" />
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button id="ex-check-btn" type="button"
            class="hidden px-4 py-2 rounded-lg text-sm font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer transition">
            Controlla
          </button>
          <span id="ex-feedback" class="text-sm font-bold"></span>
        </div>

        <div id="ex-numberline-box"
          class="hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
          <div class="text-xs font-extrabold text-slate-700 text-center">
            Aiuto con la linea dei numeri
          </div>
          <div class="overflow-x-auto bg-white rounded-xl border border-slate-200 p-2 pb-4">
            <svg id="ex-numberline-svg" viewBox="0 0 700 135"
              class="w-full min-w-[480px] h-auto select-none"></svg>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      const exCurrInput   = document.getElementById('ex-curr-input');
      const exPrevDisplay = document.getElementById('ex-prev-display');
      const exNextDisplay = document.getElementById('ex-next-display');
      const exPrevInput   = document.getElementById('ex-prev-input');
      const exNextInput   = document.getElementById('ex-next-input');
      const exRandomBtn   = document.getElementById('ex-random-btn');
      const exHideBtn     = document.getElementById('ex-hide-btn');
      const exCheckBtn    = document.getElementById('ex-check-btn');
      const exFeedback    = document.getElementById('ex-feedback');
      const exHelpLineBtn = document.getElementById('ex-help-line-btn');
      const exLineBox     = document.getElementById('ex-numberline-box');
      const exLineSvg     = document.getElementById('ex-numberline-svg');

      let exCurrentNum = 15;
      let exHiddenMode = false;

      const renderExNumberLine = () => {
        if (!exLineSvg) return;
        const count = 2;
        const values = [];
        for (let i = -count; i <= count; i++) {
          values.push(exCurrentNum + i);
        }

        const startX = 80;
        const endX = 620;
        const lineY = 75;
        const spacing = (endX - startX) / (values.length - 1);

        let svg = `
          <line x1="40" y1="${lineY}" x2="660" y2="${lineY}" stroke="#334155" stroke-width="3" stroke-linecap="round" />
          <polygon points="668,${lineY} 656,${lineY - 6} 656,${lineY + 6}" fill="#334155" />
          <polygon points="32,${lineY} 44,${lineY - 6} 44,${lineY + 6}" fill="#334155" />
        `;

        values.forEach((val, idx) => {
          const x = startX + idx * spacing;
          const isCenter = val === exCurrentNum;
          const isTarget = val === exCurrentNum - 1 || val === exCurrentNum + 1;
          const showLabel = !(exHiddenMode && isTarget);

          svg += `
            <line x1="${x}" y1="${lineY - 10}" x2="${x}" y2="${lineY + 10}"
                  stroke="${isCenter ? '#102a43' : '#64748b'}" stroke-width="${isCenter ? 4 : 2.5}" />
            <text x="${x}" y="${lineY + 34}" text-anchor="middle"
                  font-size="${isCenter ? 20 : 16}" font-weight="${isCenter ? '800' : '700'}"
                  fill="${isCenter ? '#102a43' : '#334155'}">
              ${val < 0 ? '—' : (showLabel ? val : '?')}
            </text>
          `;
        });

        const centerX = startX + count * spacing;
        const leftX   = startX + (count - 1) * spacing;
        const rightX  = startX + (count + 1) * spacing;

        svg += `
          <path d="M ${centerX} ${lineY - 14} Q ${(centerX + leftX) / 2} ${lineY - 58} ${leftX} ${lineY - 14}"
                fill="none" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5,4" />
          <text x="${(centerX + leftX) / 2}" y="${lineY - 46}" text-anchor="middle"
                font-size="13" font-weight="800" fill="#e11d48">-1</text>

          <path d="M ${centerX} ${lineY - 14} Q ${(centerX + rightX) / 2} ${lineY - 58} ${rightX} ${lineY - 14}"
                fill="none" stroke="#059669" stroke-width="2.5" stroke-dasharray="5,4" />
          <text x="${(centerX + rightX) / 2}" y="${lineY - 46}" text-anchor="middle"
                font-size="13" font-weight="800" fill="#059669">+1</text>
        `;

        exLineSvg.innerHTML = svg;
      };

      const updateExercise = (n) => {
        exCurrentNum = Math.max(1, Math.min(9999, parseInt(n, 10) || 1));
        if (exCurrInput) exCurrInput.value = exCurrentNum;
        if (exPrevDisplay) exPrevDisplay.textContent = exCurrentNum - 1;
        if (exNextDisplay) exNextDisplay.textContent = exCurrentNum + 1;
        if (exFeedback) exFeedback.textContent = '';
        if (exHiddenMode) {
          if (exPrevInput) exPrevInput.value = '';
          if (exNextInput) exNextInput.value = '';
        }
        renderExNumberLine();
      };

      if (exCurrInput) {
        exCurrInput.addEventListener('input', () => {
          const val = parseInt(exCurrInput.value, 10);
          if (!isNaN(val) && val >= 1 && val <= 9999) {
            exCurrentNum = val;
            if (exPrevDisplay) exPrevDisplay.textContent = exCurrentNum - 1;
            if (exNextDisplay) exNextDisplay.textContent = exCurrentNum + 1;
            if (exFeedback) exFeedback.textContent = '';
            renderExNumberLine();
          }
        });
      }

      if (exRandomBtn) {
        exRandomBtn.addEventListener('click', () => {
          updateExercise(randInt(2, 99));
        });
      }

      if (exHideBtn) {
        exHideBtn.addEventListener('click', () => {
          exHiddenMode = !exHiddenMode;
          if (exFeedback) exFeedback.textContent = '';
          if (exHiddenMode) {
            exPrevDisplay.classList.add('hidden');
            exNextDisplay.classList.add('hidden');
            exPrevInput.classList.remove('hidden');
            exNextInput.classList.remove('hidden');
            exCheckBtn.classList.remove('hidden');
            exPrevInput.value = '';
            exNextInput.value = '';
            exHideBtn.textContent = 'Mostra numeri';
          } else {
            exPrevDisplay.classList.remove('hidden');
            exNextDisplay.classList.remove('hidden');
            exPrevInput.classList.add('hidden');
            exNextInput.classList.add('hidden');
            exCheckBtn.classList.add('hidden');
            exHideBtn.textContent = 'Nascondi numeri';
          }
          renderExNumberLine();
        });
      }

      if (exCheckBtn) {
        exCheckBtn.addEventListener('click', () => {
          const prevOk = Number(exPrevInput.value) === exCurrentNum - 1;
          const nextOk = Number(exNextInput.value) === exCurrentNum + 1;
          if (prevOk && nextOk) {
            exFeedback.textContent = 'Ottimo! Hai trovato entrambi i numeri.';
            exFeedback.className = 'text-sm font-bold text-emerald-700';
          } else {
            exFeedback.textContent = 'Qualcosa non torna: controlla meglio o usa la linea dei numeri.';
            exFeedback.className = 'text-sm font-bold text-rose-600';
          }
        });
      }

      if (exHelpLineBtn && exLineBox) {
        exHelpLineBtn.addEventListener('click', () => {
          const isHidden = exLineBox.classList.toggle('hidden');
          exHelpLineBtn.textContent = isHidden ? 'Aiuto: linea dei numeri' : 'Nascondi linea dei numeri';
          if (!isHidden) renderExNumberLine();
        });
      }

      updateExercise(exCurrentNum);
    }, 0);
  } else {
    bodyHtml = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 class="text-xl font-extrabold text-slate-900">La decina precedente e la decina successiva</h4>
            <p class="text-sm sm:text-base text-slate-600 mt-1">
              Scrivi un numero al centro oppure usa "Numero casuale". Individua le decine che lo racchiudono.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="dec-random-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer transition">
              🔄 Numero casuale
            </button>
            <button id="dec-hide-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#102a43] text-white hover:bg-[#1a3e5c] cursor-pointer transition">
              Nascondi numeri
            </button>
            <button id="dec-help-line-btn" type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-sky-100 text-sky-800 hover:bg-sky-200 cursor-pointer transition">
              Aiuto: linea dei numeri
            </button>
          </div>
        </div>

        <!-- 3 riquadri: Decina precedente - Numero (modificabile) - Decina successiva -->
        <div class="grid grid-cols-3 gap-3 max-w-md mx-auto items-center">
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Decina prec.</div>
            <div id="dec-prev-display" class="text-2xl font-extrabold text-slate-800">50</div>
            <input id="dec-prev-input" type="number"
              class="hidden w-full text-center text-xl font-extrabold border-2 border-sky-400 rounded-lg py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="?" />
          </div>

          <div class="rounded-xl border-2 border-[#102a43] bg-white p-3 text-center shadow-sm">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Numero</div>
            <input id="dec-curr-input" type="number" min="0" max="9999" value="52"
              class="w-full text-center text-2xl font-extrabold text-[#102a43] bg-transparent rounded-lg py-0.5 focus:outline-none focus:ring-2 focus:ring-sky-300" />
          </div>

          <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <div class="text-[11px] font-bold text-slate-500 uppercase mb-1">Decina succ.</div>
            <div id="dec-next-display" class="text-2xl font-extrabold text-slate-800">60</div>
            <input id="dec-next-input" type="number"
              class="hidden w-full text-center text-xl font-extrabold border-2 border-sky-400 rounded-lg py-1 bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="?" />
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button id="dec-check-btn" type="button"
            class="hidden px-4 py-2 rounded-lg text-sm font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer transition">
            Controlla
          </button>
          <span id="dec-feedback" class="text-sm font-bold"></span>
        </div>

        <div id="dec-numberline-box"
          class="hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
          <div class="text-xs font-extrabold text-slate-700 text-center">
            Aiuto con la linea dei numeri
          </div>
          <div class="overflow-x-auto bg-white rounded-xl border border-slate-200 p-2 pb-4">
            <svg id="dec-numberline-svg" viewBox="0 0 700 135"
              class="w-full min-w-[480px] h-auto select-none"></svg>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      const decCurrInput   = document.getElementById('dec-curr-input');
      const decPrevDisplay = document.getElementById('dec-prev-display');
      const decNextDisplay = document.getElementById('dec-next-display');
      const decPrevInput   = document.getElementById('dec-prev-input');
      const decNextInput   = document.getElementById('dec-next-input');
      const decRandomBtn   = document.getElementById('dec-random-btn');
      const decHideBtn     = document.getElementById('dec-hide-btn');
      const decCheckBtn    = document.getElementById('dec-check-btn');
      const decFeedback    = document.getElementById('dec-feedback');
      const decHelpLineBtn = document.getElementById('dec-help-line-btn');
      const decLineBox     = document.getElementById('dec-numberline-box');
      const decLineSvg     = document.getElementById('dec-numberline-svg');

      let decCurrentNum = 52;
      let decHiddenMode = false;

      const getDecBounds = (n) => {
        const prevDec = Math.floor(n / 10) * 10;
        const nextDec = prevDec + 10;
        return { prevDec, nextDec };
      };

            const renderDecNumberLine = () => {
        if (!decLineSvg) return;
        const { prevDec, nextDec } = getDecBounds(decCurrentNum);
        const startX = 90;
        const endX = 610;
        const lineY = 75;
        const stepX = (endX - startX) / 10;
        const ratio = (decCurrentNum - prevDec) / 10;
        const currX = startX + ratio * (endX - startX);

        let ticksSvg = '';
        for (let i = 1; i < 10; i++) {
          const x = startX + i * stepX;
          const val = prevDec + i;
          const isCurrent = val === decCurrentNum;
          const isFive = i === 5;
          ticksSvg += `
            <line x1="${x}" y1="${lineY - (isFive ? 10 : 7)}" x2="${x}" y2="${lineY + (isFive ? 10 : 7)}"
                  stroke="${isCurrent ? '#102a43' : '#94a3b8'}" stroke-width="${isCurrent ? 3 : 2}" />
            <text x="${x}" y="${lineY + 28}" text-anchor="middle"
                  font-size="${isCurrent ? 14 : 12}" font-weight="${isCurrent ? '800' : '600'}"
                  fill="${isCurrent ? '#102a43' : '#64748b'}">${val}</text>
          `;
        }

        let svg = `
          <line x1="40" y1="${lineY}" x2="660" y2="${lineY}" stroke="#334155" stroke-width="3" stroke-linecap="round" />
          <polygon points="668,${lineY} 656,${lineY - 6} 656,${lineY + 6}" fill="#334155" />
          <polygon points="32,${lineY} 44,${lineY - 6} 44,${lineY + 6}" fill="#334155" />

          <!-- Tacche intermedie (unità tra le due decine) -->
          ${ticksSvg}

          <!-- Tacca decina precedente -->
          <line x1="${startX}" y1="${lineY - 13}" x2="${startX}" y2="${lineY + 13}" stroke="#334155" stroke-width="3.5" />
          <text x="${startX}" y="${lineY + 34}" text-anchor="middle" font-size="16" font-weight="800" fill="#102a43">
            ${decHiddenMode ? '?' : prevDec}
          </text>

          <!-- Tacca decina successiva -->
          <line x1="${endX}" y1="${lineY - 13}" x2="${endX}" y2="${lineY + 13}" stroke="#334155" stroke-width="3.5" />
          <text x="${endX}" y="${lineY + 34}" text-anchor="middle" font-size="16" font-weight="800" fill="#102a43">
            ${decHiddenMode ? '?' : nextDec}
          </text>

          <!-- Numero corrente -->
          <circle cx="${currX}" cy="${lineY}" r="7" fill="#102a43" />
          <text x="${currX}" y="${lineY - 22}" text-anchor="middle" font-size="18" font-weight="800" fill="#102a43">
            ${decCurrentNum}
          </text>
        `;

        decLineSvg.innerHTML = svg;
      };


      const updateDecExercise = (n) => {
        decCurrentNum = Math.max(0, Math.min(9999, parseInt(n, 10) || 0));
        const { prevDec, nextDec } = getDecBounds(decCurrentNum);
        if (decCurrInput) decCurrInput.value = decCurrentNum;
        if (decPrevDisplay) decPrevDisplay.textContent = prevDec;
        if (decNextDisplay) decNextDisplay.textContent = nextDec;
        if (decFeedback) decFeedback.textContent = '';
        if (decHiddenMode) {
          if (decPrevInput) decPrevInput.value = '';
          if (decNextInput) decNextInput.value = '';
        }
        renderDecNumberLine();
      };

      if (decCurrInput) {
        decCurrInput.addEventListener('input', () => {
          const val = parseInt(decCurrInput.value, 10);
          if (!isNaN(val) && val >= 0 && val <= 9999) {
            decCurrentNum = val;
            const { prevDec, nextDec } = getDecBounds(decCurrentNum);
            if (decPrevDisplay) decPrevDisplay.textContent = prevDec;
            if (decNextDisplay) decNextDisplay.textContent = nextDec;
            if (decFeedback) decFeedback.textContent = '';
            renderDecNumberLine();
          }
        });
      }

      if (decRandomBtn) {
        decRandomBtn.addEventListener('click', () => {
          updateDecExercise(randInt(1, 99));
        });
      }

      if (decHideBtn) {
        decHideBtn.addEventListener('click', () => {
          decHiddenMode = !decHiddenMode;
          if (decFeedback) decFeedback.textContent = '';
          if (decHiddenMode) {
            decPrevDisplay.classList.add('hidden');
            decNextDisplay.classList.add('hidden');
            decPrevInput.classList.remove('hidden');
            decNextInput.classList.remove('hidden');
            decCheckBtn.classList.remove('hidden');
            decPrevInput.value = '';
            decNextInput.value = '';
            decHideBtn.textContent = 'Mostra numeri';
          } else {
            decPrevDisplay.classList.remove('hidden');
            decNextDisplay.classList.remove('hidden');
            decPrevInput.classList.add('hidden');
            decNextInput.classList.add('hidden');
            decCheckBtn.classList.add('hidden');
            decHideBtn.textContent = 'Nascondi numeri';
          }
          renderDecNumberLine();
        });
      }

      if (decCheckBtn) {
        decCheckBtn.addEventListener('click', () => {
          const { prevDec, nextDec } = getDecBounds(decCurrentNum);
          const prevOk = Number(decPrevInput.value) === prevDec;
          const nextOk = Number(decNextInput.value) === nextDec;
          if (prevOk && nextOk) {
            decFeedback.textContent = 'Ottimo! Hai trovato entrambe le decine.';
            decFeedback.className = 'text-sm font-bold text-emerald-700';
          } else {
            decFeedback.textContent = 'Qualcosa non torna: controlla meglio o usa la linea dei numeri.';
            decFeedback.className = 'text-sm font-bold text-rose-600';
          }
        });
      }

      if (decHelpLineBtn && decLineBox) {
        decHelpLineBtn.addEventListener('click', () => {
          const isHidden = decLineBox.classList.toggle('hidden');
          decHelpLineBtn.textContent = isHidden ? 'Aiuto: linea dei numeri' : 'Nascondi linea dei numeri';
          if (!isHidden) renderDecNumberLine();
        });
      }

      updateDecExercise(decCurrentNum);
    }, 0);
  }

  box.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
        <h3 class="text-lg font-extrabold text-slate-900">Precedente e successivo</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-mode="${t.id}"
              class="ps-tab-btn px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                palestraPrecSuccMode === t.id
                  ? 'bg-[#102a43] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  box.querySelectorAll('.ps-tab-btn').forEach((btn) => {
    btn.onclick = () => {
      palestraPrecSuccMode = btn.dataset.mode;
      renderPalestraPrecSucc();
    };
  });
}
function openGiochiModal() {
  const m = document.getElementById('giochi-modal');
  if (m) m.classList.remove('hidden');
}

function closeGiochiModal() {
  const m = document.getElementById('giochi-modal');
  if (m) m.classList.add('hidden');
}

window.openGiochiModal = openGiochiModal;
window.closeGiochiModal = closeGiochiModal;
function openGiochiSection() {
  // Nasconde le altre sezioni (aggiorna gli ID di contatore e tappa se sono diversi!)
  ['tab-contatore', 'tab-tappa', 'tab-palestra'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });

  // Mostra l'area Giochi
  const giochi = document.getElementById('section-giochi');
  if (giochi) giochi.classList.remove('hidden');
}
function switchNumeriSubtab(mode) {
  const bar = document.getElementById('numeri-subtab-bar');
  const pCont = document.getElementById('tab-contatore');
  const pTappa = document.getElementById('tab-tappa');
  const bCont = document.getElementById('subtab-contatore-btn');
  const bTappa = document.getElementById('subtab-tappa-btn');

  // Mostra la barra solo quando si è in contatore o tappa
  if (bar) {
    bar.classList.remove('hidden');
  }

  // Aggiorna stile pulsanti
  if (bCont && bTappa) {
    const activeCls = 'px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer transition bg-[#102a43] text-white shadow-sm';
    const inactiveCls = 'px-5 py-2.5 rounded-xl text-sm font-extrabold cursor-pointer transition bg-slate-100 text-slate-700 hover:bg-slate-200';
    bCont.className = mode === 'contatore' ? activeCls : inactiveCls;
    bTappa.className = mode === 'tappa' ? activeCls : inactiveCls;
  }

  // Alterna le due sezioni
  if (pCont && pTappa) {
    if (mode === 'contatore') {
      pCont.classList.remove('hidden');
      pTappa.classList.add('hidden');
    } else {
      pCont.classList.add('hidden');
      pTappa.classList.remove('hidden');
    }
  }
}
/* =========================================================================
   AREA STATISTICA (Classe 2ª, ottimizzata per tablet):
   - Raccolta dati compatta (5 voci, 7 per i giorni della settimana)
   - Grafici: Istogramma, Ideogramma (senza totali per riga), In pila (senza percentuali)
   - Analisi e legenda numerica nascoste con pulsante "Mostra"
   - Affermazioni Vero/Falso e quesiti "Leggi il grafico" randomizzati
========================================================================= */
const STAT_PRESETS = {
  dolce: {
    title: 'Il dolce natalizio',
    symbol: '🍰',
    items: [
      { label: 'Panettone', value: 3, color: '#ef4444' },
      { label: 'Pandoro', value: 5, color: '#0ea5e9' },
      { label: 'Torrone', value: 2, color: '#f59e0b' },
      { label: 'Pan pepato', value: 1, color: '#22c55e' },
      { label: 'Dolci vari', value: 4, color: '#7c3aed' },
    ],
  },
  frutta: {
    title: 'Il frutto preferito',
    symbol: '🍎',
    items: [
      { label: 'Mela', value: 4, color: '#ef4444' },
      { label: 'Banana', value: 6, color: '#eab308' },
      { label: 'Fragola', value: 5, color: '#ec4899' },
      { label: 'Arancia', value: 3, color: '#f97316' },
      { label: 'Uva', value: 2, color: '#8b5cf6' },
    ],
  },
  sport: {
    title: 'Lo sport preferito',
    symbol: '⚽',
    items: [
      { label: 'Calcio', value: 7, color: '#22c55e' },
      { label: 'Nuoto', value: 5, color: '#0ea5e9' },
      { label: 'Basket', value: 4, color: '#f97316' },
      { label: 'Pallavolo', value: 6, color: '#eab308' },
      { label: 'Danza', value: 3, color: '#ec4899' },
    ],
  },
  giorni: {
    title: 'Il giorno preferito',
    symbol: '⭐',
    items: [
      { label: 'Lun', value: 1, color: '#ef4444' },
      { label: 'Mar', value: 2, color: '#f97316' },
      { label: 'Mer', value: 3, color: '#eab308' },
      { label: 'Gio', value: 2, color: '#22c55e' },
      { label: 'Ven', value: 5, color: '#0ea5e9' },
      { label: 'Sab', value: 6, color: '#6366f1' },
      { label: 'Dom', value: 4, color: '#a855f7' },
    ],
  },
};

let statState = {
  tab: 'dati', // 'dati' | 'vf' | 'quesiti'
  chartType: 'istogramma', // 'istogramma' | 'ideogramma' | 'pila'
  preset: 'dolce',
  title: STAT_PRESETS.dolce.title,
  symbol: STAT_PRESETS.dolce.symbol,
  items: STAT_PRESETS.dolce.items.map((x) => ({ ...x })),
  showAnalysis: false,
  showStackNumbers: false,
  showDataEditor: true,
};

function renderPalestraStatistica() {
  const box = document.getElementById('palestra-content');
  if (!box) return;

  const total = statState.items.reduce((s, it) => s + it.value, 0);
  const maxVal = Math.max(0, ...statState.items.map((it) => it.value));
  const minVal = statState.items.length ? Math.min(...statState.items.map((it) => it.value)) : 0;
  const maxItems = statState.items.filter((it) => it.value === maxVal && maxVal > 0);
  const minItems = statState.items.filter((it) => it.value === minVal);

  const tabs = [
    { id: 'dati', label: '📊 Tabella e Grafici' },
    { id: 'vf', label: '✅ Vero o Falso' },
    { id: 'quesiti', label: '❓ Leggi il grafico' },
  ];

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Generatore grafici: Istogramma, Ideogramma (senza totale per riga), In pila (senza percentuali)
  const buildChartSvg = () => {
    if (statState.chartType === 'istogramma') {
      const w = 720;
      const h = 290;
      const padL = 42;
      const padR = 18;
      const padT = 24;
      const padB = 52;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const yMax = Math.max(6, maxVal + 1);
      const stepY = yMax <= 10 ? 1 : Math.ceil(yMax / 8);
      const barSlot = plotW / Math.max(1, statState.items.length);
      const barW = Math.min(64, barSlot * 0.62);

      let grid = '';
      for (let y = 0; y <= yMax; y += stepY) {
        const py = padT + plotH - (y / yMax) * plotH;
        grid += `
          <line x1="${padL}" y1="${py}" x2="${w - padR}" y2="${py}" stroke="#e2e8f0" stroke-width="1" />
          <text x="${padL - 8}" y="${py + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">${y}</text>
        `;
      }

      const bars = statState.items.map((it, i) => {
        const bh = (it.value / yMax) * plotH;
        const x = padL + i * barSlot + (barSlot - barW) / 2;
        const y = padT + plotH - bh;
        const shortLabel = it.label.length > 12 ? it.label.slice(0, 11) + '…' : it.label;
        return `
          <rect x="${x}" y="${y}" width="${barW}" height="${Math.max(0, bh)}" rx="6" fill="${it.color}" opacity="0.92" />
          <text x="${x + barW / 2}" y="${Math.max(15, y - 7)}" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${it.value}</text>
          <text x="${x + barW / 2}" y="${padT + plotH + 22}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${shortLabel}</text>
        `;
      }).join('');

      return `
        <svg viewBox="0 0 ${w} ${h}" class="w-full h-auto select-none">
          ${grid}
          <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#334155" stroke-width="2" />
          ${bars}
        </svg>
      `;
    }

    if (statState.chartType === 'ideogramma') {
      const sym = statState.symbol || '●';
      const rows = statState.items.map((it) => {
        const icons = it.value > 0
          ? Array.from({ length: it.value }).map(() =>
              `<span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 text-lg leading-none" title="${it.label}">${sym}</span>`
            ).join('')
          : `<span class="text-xs font-bold text-slate-400 italic">nessun voto</span>`;
        return `
          <div class="flex items-center gap-3 py-2 border-b border-slate-100 last:border-b-0">
            <div class="w-28 sm:w-32 shrink-0 flex items-center gap-2">
              <span class="w-3 h-3 rounded-sm shrink-0" style="background:${it.color}"></span>
              <span class="text-xs sm:text-sm font-extrabold text-slate-800 truncate">${it.label}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 flex-1">${icons}</div>
          </div>
        `;
      }).join('');

      return `
        <div class="space-y-2 py-2 px-1">
          <div class="text-xs font-extrabold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5 inline-flex items-center gap-2">
            Legenda: <span class="text-base">${sym}</span> = 1 voto
          </div>
          <div class="divide-y divide-slate-100">${rows}</div>
        </div>
      `;
    }

    // Grafico in pila (SOLO NUMERI, NO PERCENTUALI, risultati nascosti finché non si preme "Mostra numeri")
    if (total === 0) {
      return `<div class="py-12 text-center text-sm font-bold text-slate-400">Inserisci almeno 1 voto per vedere il grafico in pila.</div>`;
    }

    const segments = statState.items.filter((it) => it.value > 0).map((it) => {
      const widthRatio = (it.value / total) * 100;
      return `
        <div style="width:${widthRatio}%; background:${it.color};"
             title="${it.label}"
             class="h-14 flex items-center justify-center text-white font-black text-base border-r border-white/70 last:border-r-0 transition-all">
          ${statState.showStackNumbers ? it.value : ''}
        </div>
      `;
    }).join('');

    const legend = statState.items.map((it) => `
      <div class="flex items-center gap-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1">
        <span class="w-3 h-3 rounded-sm inline-block shrink-0" style="background:${it.color}"></span>
        <span class="font-bold text-slate-700">${it.label}</span>
        ${statState.showStackNumbers ? `<span class="font-black text-[#102a43]">: ${it.value}</span>` : ''}
      </div>
    `).join('');

    return `
      <div class="space-y-4 py-4 px-2">
        <div class="w-full flex rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
          ${segments}
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-2">${legend}</div>
          <button type="button" id="stat-toggle-stack-nums"
            class="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition ${
              statState.showStackNumbers
                ? 'bg-[#102a43] text-white'
                : 'bg-sky-100 text-sky-900 hover:bg-sky-200'
            }">
            ${statState.showStackNumbers ? 'Nascondi numeri' : 'Mostra numeri'}
          </button>
        </div>
      </div>
    `;
  };

  let bodyHtml = '';

  if (statState.tab === 'dati') {
    bodyHtml = `
      <div class="space-y-3">
        <!-- Barra compatta tema + titolo + apri/chiudi tabella -->
        <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
          <div class="flex flex-wrap items-center gap-2">
            <select id="stat-preset-select" class="text-xs sm:text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-lg px-2 py-1 cursor-pointer">
              <option value="dolce" ${statState.preset === 'dolce' ? 'selected' : ''}>Il dolce natalizio</option>
              <option value="frutta" ${statState.preset === 'frutta' ? 'selected' : ''}>Il frutto preferito</option>
              <option value="sport" ${statState.preset === 'sport' ? 'selected' : ''}>Lo sport preferito</option>
              <option value="giorni" ${statState.preset === 'giorni' ? 'selected' : ''}>Giorni della settimana</option>
            </select>
            <input id="stat-title-input" type="text" value="${statState.title}"
              class="text-xs sm:text-sm font-extrabold text-[#102a43] bg-white border border-slate-300 rounded-lg px-2.5 py-1 w-40 sm:w-48"
              placeholder="Titolo..." />
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" id="stat-toggle-editor-btn"
              class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer hover:bg-slate-100">
              ${statState.showDataEditor ? '▲ Riduci dati' : '▼ Mostra dati'}
            </button>
            <button type="button" id="stat-help-dati-btn"
              class="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold cursor-pointer hover:bg-amber-100">
              💡 Aiuto
            </button>
            <button type="button" id="stat-reset-btn"
              class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer hover:bg-slate-100">
              Azzera
            </button>
          </div>
        </div>

        <div id="stat-help-dati-box" class="hidden rounded-xl bg-amber-50 border-l-4 border-amber-400 px-3 py-2 text-xs text-amber-950 font-medium">
          Usa <strong>−</strong> e <strong>+</strong> per cambiare i voti. Puoi anche modificare i nomi delle categorie e ridurre la riga dati per vedere il grafico ancora più grande sul tablet.
        </div>

        <!-- Raccolta dati ULTRA-COMPATTA -->
        ${statState.showDataEditor ? `
          <div class="grid gap-1.5 ${statState.items.length === 7 ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}">
            ${statState.items.map((it, i) => `
              <div class="rounded-lg border border-slate-200 bg-white px-2 py-1.5 flex flex-col gap-1">
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-xs shrink-0" style="background:${it.color}"></span>
                  <input type="text" data-idx="${i}" value="${it.label}"
                    class="stat-label-input w-full text-[11px] font-extrabold text-slate-800 bg-transparent border-b border-transparent focus:border-sky-400 focus:outline-none truncate" />
                </div>
                <div class="flex items-center justify-between gap-1">
                  <button type="button" data-idx="${i}" data-delta="-1"
                    class="stat-delta-btn w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs cursor-pointer">−</button>
                  <input type="number" min="0" max="99" data-idx="${i}" value="${it.value}"
                    class="stat-val-input w-10 text-center text-sm font-black text-[#102a43] bg-slate-50 border border-slate-200 rounded-md py-0" />
                  <button type="button" data-idx="${i}" data-delta="1"
                    class="stat-delta-btn w-6 h-6 rounded-md bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-black text-xs cursor-pointer">+</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Riquadro GRAFICO GRANDE -->
        <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-base font-extrabold text-[#102a43]">${statState.title}</h4>
            <div class="flex flex-wrap gap-1.5">
              ${[
                { id: 'istogramma', label: '📊 Istogramma' },
                { id: 'ideogramma', label: `${statState.symbol} Ideogramma` },
                { id: 'pila', label: '🧱 In pila' },
              ].map((ct) => `
                <button type="button" data-chart="${ct.id}"
                  class="stat-chart-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                    statState.chartType === ct.id
                      ? 'bg-[#102a43] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }">${ct.label}</button>`).join('')}
            </div>
          </div>

          <div class="overflow-x-auto">${buildChartSvg()}</div>

          <!-- Pulsante per mostrare/nascondere l'analisi in basso -->
          <div class="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <div class="flex justify-center">
              <button type="button" id="stat-toggle-analysis-btn"
                class="px-4 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
                  statState.showAnalysis
                    ? 'bg-[#102a43] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }">
                ${statState.showAnalysis ? 'Nascondi risultati' : 'Mostra totale, più votato e meno votato'}
              </button>
            </div>
            ${statState.showAnalysis ? `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                <div class="rounded-xl bg-slate-50 p-2">
                  <div class="text-[10px] font-bold uppercase text-slate-500">Totale voti</div>
                  <div class="text-xl font-black text-[#102a43]">${total}</div>
                </div>
                <div class="rounded-xl bg-emerald-50 p-2">
                  <div class="text-[10px] font-bold uppercase text-emerald-700">Più votato (Moda)</div>
                  <div class="text-sm font-extrabold text-emerald-900">${maxVal > 0 ? `${maxItems.map((x) => x.label).join(', ')} (${maxVal})` : '—'}</div>
                </div>
                <div class="rounded-xl bg-amber-50 p-2">
                  <div class="text-[10px] font-bold uppercase text-amber-700">Meno votato</div>
                  <div class="text-sm font-extrabold text-amber-900">${statState.items.length ? `${minItems.slice(0, 2).map((x) => x.label).join(', ')}${minItems.length > 2 ? '…' : ''} (${minVal})` : '—'}</div>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
    } else if (statState.tab === 'vf') {
    // 12 modelli diversi di affermazioni Vero/Falso (ne mostra 5 casuali ogni volta)
    const shuffled = shuffle(statState.items);
    const a = shuffled[0] || statState.items[0];
    const b = shuffled[1] || statState.items[0];
    const c = shuffled[2] || statState.items[0];
    const d = shuffled[3] || statState.items[0];
    const modaItem = maxItems[0] || statState.items[0];
    const minItem = minItems[0] || statState.items[0];
    const wrongTotal = total + (Math.random() < 0.5 ? 1 : 2);
    const askTrueTotal = Math.random() < 0.5;
    const threshold = Math.max(1, Math.round(total / Math.max(1, statState.items.length)));
    const diffAB = Math.abs(a.value - b.value);
    const sumAB = a.value + b.value;
    const askTrueSum = Math.random() < 0.5;
    const shownSum = askTrueSum ? sumAB : sumAB + 1;
    const moreThanThreshold = statState.items.filter((x) => x.value > threshold).length;

    const poolStatements = [
      {
        id: 'vf1',
        text: `"${a.label}" NON è la categoria più votata in "${statState.title}".`,
        answer: !(a.value === maxVal && maxVal > 0),
        hint: `Confronta "${a.label}" (${a.value}) con il valore massimo (${maxVal}).`,
      },
      {
        id: 'vf2',
        text: `"${b.label}" è la categoria con il numero più alto di preferenze.`,
        answer: b.value === maxVal && maxVal > 0,
        hint: `Il massimo nel grafico è ${maxVal}; "${b.label}" ha ${b.value} voti.`,
      },
      {
        id: 'vf3',
        text: `"${a.label}" e "${c.label}" hanno lo stesso numero di preferenze.`,
        answer: a.value === c.value,
        hint: `Controlla i due valori: "${a.label}" = ${a.value}, "${c.label}" = ${c.value}.`,
      },
      {
        id: 'vf4',
        text: `"${c.label}" ha più preferenze di "${b.label}".`,
        answer: c.value > b.value,
        hint: `Confronta ${c.value} con ${b.value}.`,
      },
      {
        id: 'vf5',
        text: `"${a.label}" ha meno preferenze di "${b.label}".`,
        answer: a.value < b.value,
        hint: `Confronta ${a.value} con ${b.value}.`,
      },
      {
        id: 'vf6',
        text: `"${c.label}" è la categoria meno votata di tutte.`,
        answer: c.value === minVal,
        hint: `Il valore più basso è ${minVal}; "${c.label}" ha ${c.value} voti.`,
      },
      {
        id: 'vf7',
        text: `In totale sono stati registrati ${askTrueTotal ? total : wrongTotal} voti.`,
        answer: askTrueTotal,
        hint: `Somma tutti i numeri del grafico: il totale esatto è ${total}.`,
      },
      {
        id: 'vf8',
        text: `Sommando "${a.label}" e "${b.label}" si ottengono ${shownSum} voti.`,
        answer: askTrueSum,
        hint: `${a.value} + ${b.value} = ${sumAB}.`,
      },
      {
        id: 'vf9',
        text: `Ci sono almeno 2 categorie con lo stesso numero di voti.`,
        answer: new Set(statState.items.map((x) => x.value)).size < statState.items.length,
        hint: `Controlla se due colonne o righe hanno lo stesso identico valore.`,
      },
      {
        id: 'vf10',
        text: `La differenza tra "${a.label}" e "${b.label}" è di ${diffAB} voti.`,
        answer: true,
        hint: `Calcola la differenza tra ${Math.max(a.value, b.value)} e ${Math.min(a.value, b.value)}.`,
      },
      {
        id: 'vf11',
        text: `Esistono almeno 2 categorie che hanno più di ${threshold} voti.`,
        answer: moreThanThreshold >= 2,
        hint: `Conta quante categorie superano ${threshold}: sono ${moreThanThreshold}.`,
      },
      {
        id: 'vf12',
        text: `Dal grafico possiamo scoprire il nome del bambino che ha votato "${modaItem.label}".`,
        answer: false,
        hint: `No, i grafici registrano solo le quantità, non i nomi dei bambini.`,
      },
    ];

    const statements = shuffle(poolStatements).slice(0, 5);

    bodyHtml = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="text-sm text-slate-600">Osserva il grafico di <strong>"${statState.title}"</strong> e rispondi <strong>Vero</strong> o <strong>Falso</strong>.</p>
          <div class="flex items-center gap-1.5">
            <button type="button" id="stat-refresh-vf-btn"
              class="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold cursor-pointer hover:bg-sky-100">
              🔄 Nuove frasi
            </button>
            <button type="button" id="stat-help-vf-btn"
              class="px-3 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold cursor-pointer hover:bg-amber-100">
              💡 Aiuto
            </button>
          </div>
        </div>
        <div id="stat-help-vf-box" class="hidden rounded-xl bg-amber-50 border-l-4 border-amber-400 px-3 py-2 text-xs text-amber-950 font-medium">
          Attenzione alle parole <strong>NON</strong>, <strong>più</strong>, <strong>meno</strong>, <strong>almeno</strong> e <strong>stesso numero</strong>. Controlla sempre i numeri nel grafico!
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-2.5 overflow-x-auto">
          ${buildChartSvg()}
        </div>

        <div class="space-y-2">
          ${statements.map((st, idx) => `
            <div class="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs sm:text-sm font-bold text-slate-800 flex-1 min-w-[200px]">
                <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-[11px] font-black mr-1.5">${String.fromCharCode(65 + idx)}</span>
                ${st.text}
                <div id="stat-vf-fb-${st.id}" class="hidden text-xs font-bold mt-1"></div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" data-id="${st.id}" data-val="true" data-ans="${st.answer}" data-hint="${st.hint}"
                  class="stat-vf-btn px-3 py-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-emerald-50 text-xs font-extrabold cursor-pointer">Vero</button>
                <button type="button" data-id="${st.id}" data-val="false" data-ans="${st.answer}" data-hint="${st.hint}"
                  class="stat-vf-btn px-3 py-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-rose-50 text-xs font-extrabold cursor-pointer">Falso</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    // 12 modelli diversi di domande "Leggi il grafico" (ne mostra 6 casuali ogni volta)
    const modaItem = maxItems[0] || statState.items[0];
    const minItem = minItems[0] || statState.items[0];
    const shuffledItems = shuffle(statState.items);
    const otherItem = shuffledItems.find((x) => x.label !== modaItem.label) || statState.items[0];
    const pairA = shuffledItems[0] || statState.items[0];
    const pairB = shuffledItems[1] || statState.items[0];
    const scaleItem = shuffledItems[2] || statState.items[0];
    const absentCount = 2 + Math.floor(Math.random() * 4);
    const classSize = total + absentCount;
    const diffModaOther = Math.max(0, modaItem.value - otherItem.value);
    const scaleMult = Math.random() < 0.5 ? 2 : 3;
    const scaleVal = scaleItem.value * scaleMult;
    const extraVotes = Math.max(1, modaItem.value - minItem.value + 1);
    const sumPair = pairA.value + pairB.value;
    const diffMaxMin = maxVal - minVal;
    const thresholdQ = Math.max(1, Math.min(maxVal - 1, Math.round((maxVal + minVal) / 2)));
    const countAbove = statState.items.filter((x) => x.value > thresholdQ).length;
    const countZero = statState.items.filter((x) => x.value === 0).length;

    const q1Options = shuffle([
      modaItem,
      ...shuffle(statState.items.filter((x) => x.label !== modaItem.label)).slice(0, 2),
    ]);
    const qMinOptions = shuffle([
      minItem,
      ...shuffle(statState.items.filter((x) => x.label !== minItem.label)).slice(0, 2),
    ]);

    const domandaCorretta =
      statState.preset === 'dolce' ? 'Qual è il tuo dolce natalizio preferito?' :
      statState.preset === 'frutta' ? 'Qual è il tuo frutto preferito?' :
      statState.preset === 'sport' ? 'Qual è il tuo sport preferito?' :
      'Qual è il tuo giorno della settimana preferito?';

    const distractorsDomanda = shuffle([
      'Quanti anni hai?',
      'In che mese sei nato?',
      domandaCorretta,
    ]);

    const allCards = [
      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Caccia all'errore: quale categoria ha esattamente <span class="text-sky-700">${modaItem.value}</span> voti?</div>
        <div class="flex flex-wrap gap-1.5">
          ${q1Options.map((it) => `
            <button type="button" class="stat-choice-q px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer"
              data-fb="stat-q-fb-1" data-ok="${it.value === modaItem.value}"
              data-okmsg="Esatto! Hai letto bene il grafico." data-komsg="Riprova! Controlla il valore di ogni categoria.">${it.label}</button>
          `).join('')}
        </div>
        <div id="stat-q-fb-1" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">${
          statState.chartType === 'ideogramma'
            ? `Legenda: se ogni ${statState.symbol} valesse <strong>${scaleMult} bambini</strong>, quanti voti avrebbe "${scaleItem.label}" (${scaleItem.value} simboli)?`
            : `${statState.chartType === 'istogramma' ? 'Scala' : 'Doppio/Triplo'}: se ogni voto di "${scaleItem.label}" valesse <strong>${scaleMult} bambini</strong>, quanti voti avrebbe?`
        }</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-2" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-2" data-fb="stat-q-fb-2" data-ans="${scaleVal}"
            data-okmsg="Esatto! Hai moltiplicato per ${scaleMult}." data-komsg="Riprova! Calcola ${scaleItem.value} × ${scaleMult}.">Verifica</button>
        </div>
        <div id="stat-q-fb-2" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quanti voti <strong>in più</strong> ha "${modaItem.label}" rispetto a "${otherItem.label}"?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-3" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-3" data-fb="stat-q-fb-3" data-ans="${diffModaOther}"
            data-okmsg="Esatto! Ottima sottrazione." data-komsg="Riprova! Fai: ${modaItem.value} − ${otherItem.value}.">Verifica</button>
        </div>
        <div id="stat-q-fb-3" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Se in classe ci sono <strong>${classSize} bambini</strong> e ognuno ha votato 1 volta, quanti erano <strong>assenti</strong>?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-4" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-4" data-fb="stat-q-fb-4" data-ans="${absentCount}"
            data-okmsg="Esatto! Hai trovato gli assenti." data-komsg="Riprova! Fai: ${classSize} − ${total}.">Verifica</button>
        </div>
        <div id="stat-q-fb-4" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Indagine al contrario: quale domanda ha prodotto questo grafico?</div>
        <div class="flex flex-col gap-1">
          ${distractorsDomanda.map((d) => `
            <button type="button" class="stat-choice-q text-left px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer hover:bg-sky-50"
              data-fb="stat-q-fb-5" data-ok="${d === domandaCorretta}"
              data-okmsg="Esatto! È proprio la domanda giusta." data-komsg="Riprova! Guarda i nomi delle categorie.">${d}</button>
          `).join('')}
        </div>
        <div id="stat-q-fb-5" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Se oggi arrivano <strong>${extraVotes} nuovi alunni</strong> e tutti votano "${minItem.label}", diventa lei la più votata?</div>
        <div class="flex gap-2">
          <button type="button" class="stat-choice-q px-3 py-1 rounded-lg border border-slate-300 bg-white text-xs font-extrabold cursor-pointer"
            data-fb="stat-q-fb-6" data-ok="true"
            data-okmsg="Esatto! Supera la vecchia moda." data-komsg="Riprova! Somma ${minItem.value} + ${extraVotes}.">Sì</button>
          <button type="button" class="stat-choice-q px-3 py-1 rounded-lg border border-slate-300 bg-white text-xs font-extrabold cursor-pointer"
            data-fb="stat-q-fb-6" data-ok="false"
            data-okmsg="Esatto!" data-komsg="Riprova! Somma ${minItem.value} + ${extraVotes}.">No</button>
        </div>
        <div id="stat-q-fb-6" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quanti voti hanno <strong>in tutto</strong> "${pairA.label}" e "${pairB.label}" messi insieme?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-7" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-7" data-fb="stat-q-fb-7" data-ans="${sumPair}"
            data-okmsg="Esatto! Ottima somma." data-komsg="Riprova! Somma ${pairA.value} + ${pairB.value}.">Verifica</button>
        </div>
        <div id="stat-q-fb-7" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Qual è la differenza tra la categoria <strong>più votata</strong> e quella <strong>meno votata</strong>?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-8" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-8" data-fb="stat-q-fb-8" data-ans="${diffMaxMin}"
            data-okmsg="Esatto! ${maxVal} − ${minVal} = ${diffMaxMin}." data-komsg="Riprova! Fai: ${maxVal} − ${minVal}.">Verifica</button>
        </div>
        <div id="stat-q-fb-8" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quante categorie hanno <strong>più di ${thresholdQ}</strong> voti?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-9" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-9" data-fb="stat-q-fb-9" data-ans="${countAbove}"
            data-okmsg="Esatto! Le hai contate tutte." data-komsg="Riprova! Conta solo le categorie con valore maggiore di ${thresholdQ}.">Verifica</button>
        </div>
        <div id="stat-q-fb-9" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quale di queste categorie è la <strong>meno votata</strong>?</div>
        <div class="flex flex-wrap gap-1.5">
          ${qMinOptions.map((it) => `
            <button type="button" class="stat-choice-q px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer"
              data-fb="stat-q-fb-10" data-ok="${it.value === minVal}"
              data-okmsg="Esatto! È il valore più basso." data-komsg="Riprova! Cerca la ${statState.chartType === 'istogramma' ? 'colonna più bassa' : statState.chartType === 'ideogramma' ? 'riga più corta' : 'parte più piccola'}.">${it.label}</button>
          `).join('')}
        </div>
        <div id="stat-q-fb-10" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quanti voti sono stati raccolti <strong>in totale</strong> in tutta l'indagine?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-11" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-11" data-fb="stat-q-fb-11" data-ans="${total}"
            data-okmsg="Esatto! Il totale è ${total}." data-komsg="Riprova! Somma i valori di tutte le categorie.">Verifica</button>
        </div>
        <div id="stat-q-fb-11" class="hidden text-xs font-bold"></div>
      </div>`,

      `<div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div class="text-xs font-extrabold text-slate-800">Quante categorie hanno ricevuto <strong>0 voti</strong>?</div>
        <div class="flex items-center gap-2">
          <input id="stat-q-in-12" type="number" placeholder="?" class="w-16 text-center rounded-lg border-2 border-amber-400 bg-white py-1 font-black text-sm" />
          <button type="button" class="stat-num-q px-3 py-1.5 rounded-lg bg-[#1db954] text-white text-xs font-extrabold cursor-pointer"
            data-in="stat-q-in-12" data-fb="stat-q-fb-12" data-ans="${countZero}"
            data-okmsg="Esatto!" data-komsg="Riprova! Controlla se ci sono categorie senza voti.">Verifica</button>
        </div>
        <div id="stat-q-fb-12" class="hidden text-xs font-bold"></div>
      </div>`,
    ];


    const cards = shuffle(allCards).slice(0, 6);

    bodyHtml = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="text-sm text-slate-600">Osserva il grafico di <strong>"${statState.title}"</strong> e rispondi ai quesiti.</p>
          <div class="flex items-center gap-1.5">
            <button type="button" id="stat-refresh-q-btn"
              class="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 text-xs font-bold cursor-pointer hover:bg-sky-100">
              🔄 Nuove domande
            </button>
            <button type="button" id="stat-help-q-btn"
              class="px-3 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold cursor-pointer hover:bg-amber-100">
              💡 Aiuto
            </button>
          </div>
        </div>
        <div id="stat-help-q-box" class="hidden rounded-xl bg-amber-50 border-l-4 border-amber-400 px-3 py-2 text-xs text-amber-950 font-medium">
          Guarda bene il grafico qui sotto: per trovare <strong>"quanti in più"</strong> fai una sottrazione; per <strong>"in tutto"</strong> fai una somma!
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-2.5 overflow-x-auto">
          ${buildChartSvg()}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${cards.join('')}
        </div>
      </div>
    `;
  }

  box.innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
        <h3 class="text-lg font-extrabold text-slate-900">Statistica e grafici</h3>
        <div class="flex flex-wrap gap-1.5">
          ${tabs.map((t) => `
            <button type="button" data-tab="${t.id}"
              class="stat-tab-btn px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition ${
                statState.tab === t.id
                  ? 'bg-[#102a43] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }">${t.label}</button>`).join('')}
        </div>
      </div>
      ${bodyHtml}
    </div>
  `;

  // Cambio scheda
  box.querySelectorAll('.stat-tab-btn').forEach((b) => {
    b.onclick = () => { statState.tab = b.dataset.tab; renderPalestraStatistica(); };
  });

  // Pulsanti rigenera domande / frasi
  const refreshVfBtn = document.getElementById('stat-refresh-vf-btn');
  if (refreshVfBtn) refreshVfBtn.onclick = () => renderPalestraStatistica();
  const refreshQBtn = document.getElementById('stat-refresh-q-btn');
  if (refreshQBtn) refreshQBtn.onclick = () => renderPalestraStatistica();

  // Eventi scheda "Tabella e Grafici"
  const presetSel = document.getElementById('stat-preset-select');
  if (presetSel) {
    presetSel.onchange = (e) => {
      const key = e.target.value;
      statState.preset = key;
      statState.title = STAT_PRESETS[key].title;
      statState.symbol = STAT_PRESETS[key].symbol;
      statState.items = STAT_PRESETS[key].items.map((x) => ({ ...x }));
      renderPalestraStatistica();
    };
  }
  const titleIn = document.getElementById('stat-title-input');
  if (titleIn) {
    titleIn.oninput = (e) => { statState.title = e.target.value; };
    titleIn.onchange = () => renderPalestraStatistica();
  }
  const resetBtn = document.getElementById('stat-reset-btn');
  if (resetBtn) {
    resetBtn.onclick = () => {
      statState.items.forEach((it) => { it.value = 0; });
      renderPalestraStatistica();
    };
  }
  const toggleEditorBtn = document.getElementById('stat-toggle-editor-btn');
  if (toggleEditorBtn) {
    toggleEditorBtn.onclick = () => {
      statState.showDataEditor = !statState.showDataEditor;
      renderPalestraStatistica();
    };
  }
  const toggleAnalysisBtn = document.getElementById('stat-toggle-analysis-btn');
  if (toggleAnalysisBtn) {
    toggleAnalysisBtn.onclick = () => {
      statState.showAnalysis = !statState.showAnalysis;
      renderPalestraStatistica();
    };
  }
  const toggleStackNums = document.getElementById('stat-toggle-stack-nums');
  if (toggleStackNums) {
    toggleStackNums.onclick = () => {
      statState.showStackNumbers = !statState.showStackNumbers;
      renderPalestraStatistica();
    };
  }

  box.querySelectorAll('.stat-delta-btn').forEach((b) => {
    b.onclick = () => {
      const idx = Number(b.dataset.idx);
      const delta = Number(b.dataset.delta);
      statState.items[idx].value = Math.max(0, statState.items[idx].value + delta);
      renderPalestraStatistica();
    };
  });
  box.querySelectorAll('.stat-val-input').forEach((inp) => {
    inp.onchange = () => {
      const idx = Number(inp.dataset.idx);
      statState.items[idx].value = Math.max(0, parseInt(inp.value, 10) || 0);
      renderPalestraStatistica();
    };
  });
  box.querySelectorAll('.stat-label-input').forEach((inp) => {
    inp.onchange = () => {
      const idx = Number(inp.dataset.idx);
      statState.items[idx].label = inp.value.trim() || `Voce ${idx + 1}`;
      renderPalestraStatistica();
    };
  });
  box.querySelectorAll('.stat-chart-btn').forEach((b) => {
    b.onclick = () => { statState.chartType = b.dataset.chart; renderPalestraStatistica(); };
  });

  // Pulsanti Aiuto
  const bindHelp = (btnId, boxId) => {
    const btn = document.getElementById(btnId);
    const el = document.getElementById(boxId);
    if (btn && el) btn.onclick = () => el.classList.toggle('hidden');
  };
  bindHelp('stat-help-dati-btn', 'stat-help-dati-box');
  bindHelp('stat-help-vf-btn', 'stat-help-vf-box');
  bindHelp('stat-help-q-btn', 'stat-help-q-box');

  // Eventi Vero / Falso
  box.querySelectorAll('.stat-vf-btn').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.id;
      const picked = b.dataset.val === 'true';
      const correct = b.dataset.ans === 'true';
      const fb = document.getElementById(`stat-vf-fb-${id}`);
      if (!fb) return;
      fb.classList.remove('hidden', 'text-emerald-700', 'text-rose-600');
      if (picked === correct) {
        fb.classList.add('text-emerald-700');
        fb.textContent = 'Esatto! Ottima osservazione.';
      } else {
        fb.classList.add('text-rose-600');
        fb.textContent = `Riprova! Indizio: ${b.dataset.hint}`;
      }
    };
  });

  // Eventi quesiti Leggi il grafico (scelta multipla + numerici)
  box.querySelectorAll('.stat-choice-q').forEach((b) => {
    b.onclick = () => {
      const fb = document.getElementById(b.dataset.fb);
      if (!fb) return;
      fb.classList.remove('hidden', 'text-emerald-700', 'text-rose-600');
      if (b.dataset.ok === 'true') {
        fb.classList.add('text-emerald-700');
        fb.textContent = b.dataset.okmsg;
      } else {
        fb.classList.add('text-rose-600');
        fb.textContent = b.dataset.komsg;
      }
    };
  });

  box.querySelectorAll('.stat-num-q').forEach((btn) => {
    btn.onclick = () => {
      const inp = document.getElementById(btn.dataset.in);
      const fb = document.getElementById(btn.dataset.fb);
      if (!inp || !fb) return;
      const val = parseInt(inp.value, 10);
      const ans = Number(btn.dataset.ans);
      fb.classList.remove('hidden', 'text-emerald-700', 'text-rose-600');
      if (val === ans) {
        fb.classList.add('text-emerald-700');
        fb.textContent = btn.dataset.okmsg;
      } else {
        fb.classList.add('text-rose-600');
        fb.textContent = btn.dataset.komsg;
      }
    };
  });
}
