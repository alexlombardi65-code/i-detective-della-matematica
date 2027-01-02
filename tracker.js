/* -------------------------------------------------------------------------
   TRACKER.JS - Invia il tempo di utilizzo a Google Sheets
------------------------------------------------------------------------- */
(function () {
  // INCOLLA QUI L'URL DELLA TUA WEB APP DI GOOGLE APPS SCRIPT
  const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwYg5NEkeOOJHXAvH6SB00blWiGk2OIIndkvGzkHBOa_Yprbsf_PfjbouHbE9vu0v0QoQ/exec';

  // Ricava il nome della pagina (es. "sfide.html", "kenken.html")
  const pageName = window.location.pathname.split('/').pop() || 'home.html';
  let startTime = Date.now();

  // Chiede il nome del bambino una sola volta per sessione
  function getCurrentStudent() {
    let name = sessionStorage.getItem('detective_alunno_attivo');
    if (!name) {
      name = prompt('Ciao Detective! Come ti chiami? (Nome o soprannome)') || 'Ospite';
      name = name.trim().toUpperCase();
      sessionStorage.setItem('detective_alunno_attivo', name);
    }
    return name;
  }

  // Invia i dati a Google Sheets
  function sendTimeToSheet() {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.includes('INCOLLA_QUI')) return;

    const now = Date.now();
    const seconds = Math.round((now - startTime) / 1000);
    if (seconds < 3) return; // Ignora aperture lampo sotto i 3 secondi

    startTime = now; // Evita doppi invii
    const student = sessionStorage.getItem('detective_alunno_attivo') || 'Ospite';

    const payload = JSON.stringify({
      alunno: student,
      gioco: pageName,
      secondi: seconds
    });

    // navigator.sendBeacon garantisce l'invio anche mentre la scheda si sta chiudendo
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'text/plain;charset=utf-8' });
      navigator.sendBeacon(GOOGLE_SHEET_URL, blob);
    } else {
      fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: payload
      });
    }
  }

  document.addEventListener('DOMContentLoaded', getCurrentStudent);

  // Salva quando il bambino cambia scheda, blocca il tablet o chiude la pagina
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      sendTimeToSheet();
    } else {
      startTime = Date.now();
    }
  });

  window.addEventListener('pagehide', sendTimeToSheet);
})();
