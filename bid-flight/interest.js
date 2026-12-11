/* Public-page events contain only a fixed page URL and an event name. */
(() => {
  const publicPage = 'https://peregrin3.com/bid-flight/';
  function event(name) {
    if (location.hostname !== 'peregrin3.com' || navigator.doNotTrack === '1') return;
    fetch('https://plausible.io/api/event', {method: 'POST', keepalive: true,
      credentials: 'omit', referrerPolicy: 'no-referrer', headers: {'Content-Type': 'text/plain'},
      body: JSON.stringify({name, url: publicPage, domain: 'peregrin3.com'})}).catch(() => {});
  }
  event('pageview');
  const submit = document.getElementById('interest-send');
  const notice = document.getElementById('interest-status');
  const form = document.getElementById('interest-form');
  let api, available = false, busy = false, generation = 0;
  const message = (en, es) => document.documentElement.lang === 'es' ? es : en;
  function refresh() {
    submit.disabled = !available || busy;
    for (const input of form.querySelectorAll('#interest-step1 input, #interest-step1 button')) input.disabled = !available;
    notice.textContent = available ? '' : message('Private intake is currently closed.', 'El registro privado está cerrado por el momento.');
  }
  window.bidFlightInterest = { reset() { generation++; busy = false; refresh(); }, share() { event('Bid shared'); } };
  window.IVAN_PROPOSAL_API_BASE_READY.then(async base => {
    api = base + '/bid-flight';
    const status = await fetch(api + '/status', {cache: 'no-store', credentials: 'omit', referrerPolicy:'no-referrer'});
    available = status.ok && (await status.json()).intake === true;
    refresh();
  }).catch(refresh);
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => queueMicrotask(refresh)));
  submit.addEventListener('click', async () => {
    if (!available || busy || !form.dataset.bid || !form.reportValidity()) return;
    busy = true; submit.disabled = true;
    const attempt = generation;
    try {
      const response = await fetch(api + '/interest', {method: 'POST', headers: {'Content-Type':'application/json'},
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
        body: JSON.stringify({key: form.dataset.bid, name: document.getElementById('interest-name').value,
          business: document.getElementById('interest-business').value, email: document.getElementById('interest-email').value})});
      if (attempt !== generation) return;
      if (response.status !== 202 || (await response.json()).accepted !== true) throw Error('interest unavailable');
      event('Bid verification requested');
      form.reset(); delete form.dataset.bid;
      document.getElementById('interest-summary').textContent = '';
      document.getElementById('interest-step2').hidden = true;
      notice.textContent = message('Check your email for your private verification link.', 'Revisa tu correo para verificar tu solicitud privada.');
    } catch {
      if (attempt === generation) notice.textContent = message('Unable to confirm your request. Please try again later.', 'No pudimos confirmar tu solicitud. Inténtalo más tarde.');
    } finally {
      if (attempt === generation) { busy = false; submit.disabled = !available || !form.dataset.bid; }
    }
  });
  refresh();
})();

