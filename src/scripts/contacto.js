// /contacto/: builds a WhatsApp message from the form. Nothing is stored or sent to a server.
const WA = 'https://wa.me/593986875121?text=';
const form = document.querySelector('[data-wa-form]');

if (form) {
  const tema = form.elements.tema;
  const hints = [...form.querySelectorAll('[data-hint]')];
  const showHint = () => hints.forEach((h) => { h.hidden = h.dataset.hint !== tema.value; });

  // Preselect a topic from the URL, e.g. /contacto/?tema=coaching
  const wanted = new URLSearchParams(location.search).get('tema');
  if (wanted && [...tema.options].some((o) => o.value === wanted)) tema.value = wanted;
  tema.addEventListener('change', showHint);
  showHint();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const get = (k) => String(d.get(k) || '').trim();
    const topic = tema.options[tema.selectedIndex].text;
    let m = `Hola, soy ${get('nombre')}${get('empresa') ? ` de ${get('empresa')}` : ''}. Te escribo desde moai.ec sobre: ${topic}.`;
    if (get('ciudad')) m += ` Ciudad: ${get('ciudad')}.`;
    if (get('mensaje')) m += ` ${get('mensaje')}`;
    const url = WA + encodeURIComponent(m);
    const win = window.open(url, '_blank');
    if (win) win.opener = null; else location.href = url; // pop-up blocked: open in this tab
  });
}
