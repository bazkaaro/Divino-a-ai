'use strict';

/* ==========================================================
   CONFIGURAÇÃO — edite aqui os dados do cliente
   ========================================================== */
const CONFIG = {
  // WhatsApp que recebe os pedidos: só dígitos, com 55 + DDD + número.
  // CONFIRA COM O CLIENTE: o cardápio original mostra (98) 9197-1705.
  whatsapp: '559891971705',
  telefoneTexto: '(98) 9197-1705',
  instagram: 'divinoacai_sv',
  endereco: 'Praça do Santa Cruz - MA',
};

/* ==========================================================
   DADOS DO CARDÁPIO
   free  = acompanhamentos grátis daquele tamanho (= faixas do copo)
   scale = tamanho do copo desenhado na barra (1 = maior)
   c     = cor do item (bolinha no card + faixa no copo)
   ========================================================== */
const SIZES = [
  { id: '300', ml: 300, price: 10, free: 3, scale: 0.74 },
  { id: '400', ml: 400, price: 15, free: 4, scale: 0.87 },
  { id: '500', ml: 500, price: 20, free: 5, scale: 1 },
];

const FREE = [
  { id: 'leite-em-po', name: 'Leite em pó', c: '#f1e6cf', desc: 'O clássico que deixa tudo mais cremoso e com gostinho de infância.' },
  { id: 'leite-condensado', name: 'Leite condensado', c: '#f5cf7a', desc: 'Um fio generoso de doçura escorrendo pelo açaí. Impossível errar.' },
  { id: 'mm', name: 'M&M', c: '#ff6f3c', desc: 'Confeitos coloridos de chocolate que crocam a cada colherada.' },
  { id: 'chocoball', name: 'Chocoball', c: '#8a5330', desc: 'Bolinhas crocantes recheadas de chocolate, divertidas e viciantes.' },
  { id: 'jujuba', name: 'Jujuba', c: '#ff4d88', desc: 'Gominhas macias e frutadas para quem ama uma mordida divertida.' },
  { id: 'sucrilhos', name: 'Sucrilhos', c: '#f2b63d', desc: 'Flocos de milho dourados que seguem crocantes mesmo no açaí gelado.' },
  { id: 'granola', name: 'Granola', c: '#c68a45', desc: 'Aveia e mel dourados, crocância com energia para o dia todo.' },
  { id: 'amendoim', name: 'Amendoim', c: '#c99a5b', desc: 'Amendoim tradicional com grãos selecionados, para quem gosta do clássico sem ter dúvidas.' },
  { id: 'pacoca', name: 'Paçoca', c: '#dba76c', desc: 'Paçoca esfarelada que derrete no açaí. Sabor de festa junina o ano inteiro.' },
  { id: 'tapioca', name: 'Tapioca', c: '#e9ddd0', desc: 'Textura leve e única, um jeitinho bem brasileiro de incrementar o copo.' },
  { id: 'confete', name: 'Confete', c: '#ff8fdc', desc: 'Granulado colorido de chocolate que deixa o copo com cara de festa.' },
  { id: 'brigadeiro-a', name: 'Brigadeiro', c: '#5a3220', desc: 'Brigadeiro cremoso de panela, o doce que todo mundo conhece e ama.' },
  { id: 'neston', name: 'Neston', c: '#e6c98f', desc: 'Cereal crocante de sabor suave e levemente adocicado.' },
  { id: 'nescalboll', name: 'Nescalboll', c: '#7a4a30', desc: 'Bolinhas crocantes de cereal achocolatado: chocolate em forma de diversão.' },
  { id: 'marshmallow', name: 'Marshmallow', c: '#fbd9e6', desc: 'Fofinhos e docinhos, derretem de leve em contato com o açaí.' },
  { id: 'farinha-lactea', name: 'Farinha láctea', c: '#fff2d6', desc: 'Doce e leitosa, com sabor de lembrança de infância que combina com tudo.' },
  { id: 'farofa-amendoim', name: 'Farofa de amendoim', c: '#b58650', desc: 'Amendoim triturado e crocante, mais textura e sabor em cada colherada.' },
  { id: 'flocos-arroz', name: 'Flocos de arroz', c: '#efe4cf', desc: 'Crocância leve que valoriza o açaí sem roubar a cena.' },
  { id: 'gota-chocolate', name: 'Gota de chocolate', c: '#3b2014', desc: 'Pedacinhos de chocolate que viram pequenas explosões de sabor.' },
];

const PAID = [
  { id: 'banana', name: 'Banana', price: 2, c: '#ffe066', desc: 'Rodelas frescas e macias, o par perfeito do açaí.' },
  { id: 'morango', name: 'Morango', price: 5, c: '#ff4d6d', desc: 'Morangos selecionados, suculentos e levemente ácidos.' },
  { id: 'kiwi', name: 'Kiwi', price: 6, c: '#86d14b', desc: 'Frescor cítrico que equilibra a doçura do copo.' },
  { id: 'uva', name: 'Uva', price: 4, c: '#8b5bd6', desc: 'Uvas docinhas e geladinhas, estouram na boca.' },
  { id: 'nutella', name: 'Nutella', price: 6, c: '#6a3a22', desc: 'Creme de avelã com chocolate, a cobertura dos sonhos.' },
  { id: 'ovomaltine', name: 'Ovomaltine', price: 5, c: '#d8963a', desc: 'Crocância maltada de sabor inconfundível.' },
  { id: 'oreo', name: 'Oreo', price: 4, c: '#2d2b36', desc: 'Pedaços de biscoito recheado, um clássico imbatível.' },
  { id: 'bis', name: 'Bis', price: 4, c: '#7a4026', desc: 'Wafer crocante com chocolate ao leite em pedacinhos.' },
  { id: 'kitkat', name: 'Kit-Kat', price: 4, c: '#c4282f', desc: 'Barrinhas crocantes cobertas de chocolate, quebradas por cima do açaí.' },
];

const CREMES = [
  { id: 'cr-avela', name: 'Avelã', price: 6, c: '#9a6840', desc: 'Creme aveludado de avelã, intenso e sofisticado.' },
  { id: 'cr-ninho', name: 'Ninho', price: 4, c: '#fff0d2', desc: 'Leite Ninho cremoso, suave e docinho.' },
  { id: 'cr-doce-leite', name: 'Doce de leite', price: 4, c: '#cf8f3f', desc: 'Textura macia e sabor de doce caseiro.' },
  { id: 'cr-chocolate', name: 'Chocolate', price: 4, c: '#4f2918', desc: 'Chocolate intenso para quem é apaixonado por cacau.' },
  { id: 'cr-brigadeiro', name: 'Brigadeiro', price: 4, c: '#43230f', desc: 'Brigadeiro em forma de creme, sabor sem erro.' },
];

const PAID_BY_ID = Object.fromEntries([...PAID, ...CREMES].map(i => [i.id, i]));
const FREE_BY_ID = Object.fromEntries(FREE.map(i => [i.id, i]));

/* ==========================================================
   ESTADO
   ========================================================== */
const THEMES = ['auto', 'dark', 'light'];
const THEME_INFO = {
  auto:  { ico: '🌓', label: 'Auto',   msg: 'Tema automático: segue o seu celular.' },
  dark:  { ico: '🌙', label: 'Escuro', msg: 'Tema escuro ativado.' },
  light: { ico: '☀️', label: 'Claro',  msg: 'Tema claro ativado.' },
};

const state = {
  size: '300',
  free: new Set(),
  paid: new Set(),
  theme: loadTheme(),
  christmas: false,
};

/* ==========================================================
   UTILITÁRIOS
   ========================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const currentSize = () => SIZES.find(s => s.id === state.size);

let toastTimer;
let christmasGreetingTimer;
let christmasGreetingShown = false;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ==========================================================
   TEMA (claro / escuro)
   ========================================================== */
function loadTheme() {
  try {
    const t = localStorage.getItem('divino-tema');
    return THEMES.includes(t) ? t : 'auto';
  } catch { return 'auto'; }
}

function applyTheme() {
  const root = document.documentElement;
  const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);
  if (state.christmas) root.setAttribute('data-theme', dark ? 'christmas-dark' : 'christmas');
  else if (state.theme === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', state.theme);

  const info = THEME_INFO[state.theme];
  $('#theme-ico').textContent = info.ico;
  $('#theme-label').textContent = info.label;
  $('#theme-btn').setAttribute('aria-label', `Tema: ${info.label}. Toque para alternar entre automático, escuro e claro.`);
  $('#christmas-btn').setAttribute('aria-pressed', state.christmas);

  const color = state.christmas
    ? (dark ? '#0d3021' : '#12442f')
    : dark ? '#220736' : '#3a0a52';
  $('meta[name="theme-color"]').setAttribute('content', color);
}

function cycleTheme() {
  state.theme = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
  try { localStorage.setItem('divino-tema', state.theme); } catch { /* ignora */ }
  applyTheme();
  toast(THEME_INFO[state.theme].msg);
}

function showChristmasGreetingOnce() {
  if (christmasGreetingShown) return;

  christmasGreetingShown = true;
  const greeting = $('#christmas-greeting');
  greeting.setAttribute('aria-hidden', 'false');
  greeting.classList.add('show');
  clearTimeout(christmasGreetingTimer);
  christmasGreetingTimer = setTimeout(() => {
    greeting.classList.remove('show');
    greeting.setAttribute('aria-hidden', 'true');
  }, 3000);
}

function toggleChristmasTheme() {
  state.christmas = !state.christmas;
  applyTheme();
  if (state.christmas) showChristmasGreetingOnce();
}

/* ==========================================================
   RENDERIZAÇÃO (feita uma vez só; depois só alterna classes)
   ========================================================== */
function sizesHTML() {
  const buttons = SIZES.map(s => `
    <button type="button" class="size" role="radio" aria-checked="false" data-size="${s.id}">
      <svg class="cup" viewBox="0 0 64 80" aria-hidden="true"><use href="#cup"/></svg>
      <span class="ml">${s.ml}ml</span>
      <span class="price">${brl(s.price)}</span>
      <span class="free">${s.free} grátis</span>
    </button>`).join('');

  return `
    <section class="sec" aria-labelledby="h-size">
      <h2 class="sec-title" id="h-size">Tamanho</h2>
      <div class="size-grid" role="radiogroup" aria-label="Tamanho do copo">${buttons}</div>
    </section>`;
}

function itemHTML(item, kind) {
  const tag = item.price != null ? `<span class="tag">+ ${brl(item.price)}</span>` : '';
  return `
    <li>
      <button type="button" class="item" data-kind="${kind}" data-id="${item.id}" aria-pressed="false" style="--c:${item.c}">
        <span class="dot" aria-hidden="true"></span>
        <span class="txt">
          <span class="name">${item.name}</span>
          <span class="desc">${item.desc}</span>
        </span>
        ${tag}
        <span class="check" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#tick"/></svg></span>
      </button>
    </li>`;
}

function freeHTML() {
  const limit = currentSize().free;
  return `
    <section class="sec" aria-labelledby="h-free">
      <h2 class="sec-title" id="h-free">Acompanhamentos</h2>
      <p class="hint">
        <span>Escolha <span data-limit>${limit}</span> acompanhamentos gratuitamente</span>
        <span class="count" data-count>0/${limit}</span>
      </p>
      <div class="segs" data-segs aria-hidden="true"></div>
      <ul class="items">${FREE.map(i => itemHTML(i, 'free')).join('')}</ul>
    </section>`;
}

function paidHTML() {
  return `
    <section class="sec" aria-labelledby="h-paid">
      <h2 class="sec-title" id="h-paid">Adicionais pagos</h2>
      <ul class="items">${PAID.map(i => itemHTML(i, 'paid')).join('')}</ul>
      <h3 class="sub-title">Cremes</h3>
      <ul class="items">${CREMES.map(i => itemHTML(i, 'paid')).join('')}</ul>
    </section>`;
}

function renderFooter() {
  const maps = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Divino Açaí ' + CONFIG.endereco);
  $('#footer').innerHTML = `
    <a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">
      <span class="ico" aria-hidden="true">🛵</span>
      <span>Delivery<small>${CONFIG.telefoneTexto}</small></span>
    </a>
    <a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">
      <span class="ico" aria-hidden="true">📷</span>
      <span>Instagram<small>@${CONFIG.instagram}</small></span>
    </a>
    <a href="${maps}" target="_blank" rel="noopener">
      <span class="ico" aria-hidden="true">📍</span>
      <span>Onde estamos<small>${CONFIG.endereco}</small></span>
    </a>`;
}

/* ==========================================================
   COPO 3D (SVG) — sincronizado com as escolhas
   ========================================================== */
const SVG_NS = 'http://www.w3.org/2000/svg';
const CUP_TOP = 40;      // topo da área de faixas (y no viewBox)
const CUP_BOTTOM = 124;  // base da área de faixas
let bandsCount = 0;

/* Cria as faixas (uma por acompanhamento grátis do tamanho) */
function buildBands(n) {
  const g = $('#bands');
  g.textContent = '';
  const h = (CUP_BOTTOM - CUP_TOP) / n;

  for (let i = 0; i < n; i++) {
    const y = CUP_BOTTOM - (i + 1) * h + 0.5;   // faixa 0 = base do copo
    for (const cls of ['slot', 'fillbar']) {
      const r = document.createElementNS(SVG_NS, 'rect');
      r.setAttribute('class', cls);
      r.setAttribute('x', 0);
      r.setAttribute('y', y.toFixed(2));
      r.setAttribute('width', 80);
      r.setAttribute('height', (h - 1).toFixed(2));
      g.appendChild(r);
    }
  }
  void g.getBoundingClientRect();   // força o navegador a animar o enchimento depois
  bandsCount = n;
}

function updateCup() {
  const size = currentSize();
  if (bandsCount !== size.free) buildBands(size.free);

  const ids = [...state.free];
  $$('#bands .fillbar').forEach((r, i) => {
    const id = ids[i];
    if (id) {
      r.style.fill = FREE_BY_ID[id].c;
      r.classList.add('on');
    } else {
      r.classList.remove('on');   // mantém a cor até terminar de esvaziar
    }
  });

  // adicionais pagos viram coberturas no topo (até 8)
  const tops = [...state.paid].slice(0, 8);
  $$('#toppings .topping').forEach((c, i) => {
    const id = tops[i];
    if (id) {
      c.style.fill = PAID_BY_ID[id].c;
      c.classList.add('on');
    } else {
      c.classList.remove('on');
    }
  });

  $('.gs').style.setProperty('--s', size.scale);
  $('#glass').classList.toggle('full', state.free.size >= size.free);
}

/* Segmentos coloridos acima da lista (espelham o copo) */
function updateSegs() {
  const size = currentSize();
  const ids = [...state.free];
  $$('[data-segs]').forEach(box => {
    if (box.children.length !== size.free) box.innerHTML = '<i></i>'.repeat(size.free);
    [...box.children].forEach((s, i) => {
      const id = ids[i];
      s.style.background = id ? FREE_BY_ID[id].c : '';
      s.classList.toggle('on', !!id);
    });
  });
}

/* ==========================================================
   SINCRONIZAÇÃO GERAL (classes, contadores, total, copo)
   ========================================================== */
function sync() {
  const size = currentSize();
  if (state.free.size > size.free) {
    state.free = new Set([...state.free].slice(0, size.free));
  }
  const n = state.free.size;

  $$('.size').forEach(b => {
    const on = b.dataset.size === state.size;
    b.classList.toggle('on', on);
    b.setAttribute('aria-checked', on);
  });

  $$('.item').forEach(b => {
    const isFree = b.dataset.kind === 'free';
    const on = (isFree ? state.free : state.paid).has(b.dataset.id);
    const locked = isFree && !on && n >= size.free;
    b.classList.toggle('on', on);
    b.classList.toggle('locked', locked);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-disabled', locked);
  });

  $$('[data-limit]').forEach(e => { e.textContent = size.free; });
  $$('[data-count]').forEach(e => { e.textContent = `${n}/${size.free}`; });

  const extras = [...state.paid].reduce((t, id) => t + PAID_BY_ID[id].price, 0);
  $('#total').textContent = brl(size.price + extras);
  $('#stat').textContent =
    `${size.ml}ml: ${n} de ${size.free} grátis` + (extras ? `, extras ${brl(extras)}` : '');

  updateSegs();
  updateCup();
}

/* ==========================================================
   AÇÕES
   ========================================================== */
function setSize(id) {
  const size = SIZES.find(s => s.id === id);
  if (!size) return;
  state.size = id;

  if (state.free.size > size.free) {
    state.free = new Set([...state.free].slice(0, size.free));
    toast(`Copo de ${size.ml} ml tem ${size.free} acompanhamentos grátis. Mantive os primeiros ${size.free}.`);
  } else toast(`Copo de ${size.ml} ml: você pode escolher ${size.free} acompanhamentos grátis.`);
  sync();
}

function toggleItem(btn) {
  const id = btn.dataset.id;
  const isFree = btn.dataset.kind === 'free';
  const set = isFree ? state.free : state.paid;

  if (set.has(id)) {
    set.delete(id);
  } else {
    const limit = currentSize().free;
    if (isFree && state.free.size >= limit) {
      toast(`Você já escolheu ${limit} grátis. Desmarque um para trocar.`);
      return;
    }
    set.add(id);
  }
  sync();
}

function showOrderStep(stepId) {
  $$('.order-step').forEach(step => { step.hidden = step.id !== stepId; });
}

function openOrderDialog() {
  showOrderStep('description-step');
  $('#order-dialog').showModal();
  $('#order-description').focus();
}

function sendOrder(fulfillment) {
  const size = currentSize();
  const free = [...state.free].map(id => FREE_BY_ID[id].name);
  const paid = [...state.paid].map(id => `${PAID_BY_ID[id].name} (${brl(PAID_BY_ID[id].price)})`);
  const extras = [...state.paid].reduce((t, id) => t + PAID_BY_ID[id].price, 0);
  const addressFields = fulfillment === 'delivery' ? [
    ['Bairro', $('#order-neighborhood').value.trim()],
    ['Rua', $('#order-street').value.trim()],
    ['Número da casa', $('#order-house-number').value.trim()],
    ['Complemento', $('#order-complement').value.trim()],
  ].filter(([, value]) => value) : [];
  const description = $('#order-description').value.trim();
  const formatList = items => items.flatMap((item, index) => index ? ['', `- ${item}`] : [`- ${item}`]);

  const lines = [
    'Olá! Quero fazer um pedido:',
    '',
    `*${fulfillment === 'delivery' ? 'ENTREGA' : 'RETIRADA'}*`,
    `*Açaí ${size.ml}ml* - ${brl(size.price)}`,
    '',
    `*Acompanhamentos grátis (${free.length}/${size.free}):*`,
    ...(free.length ? formatList(free) : ['Nenhum']),
  ];
  if (paid.length) {
    lines.push('', '*Adicionais pagos:*', ...formatList(paid));
  }
  lines.push('', `*Total: ${brl(size.price + extras)}*`);

  if (addressFields.length) {
    lines.push('', '*Endereço de entrega:*', ...addressFields.map(([label, value]) => `${label}: ${value}`));
  }
  if (fulfillment === 'pickup') {
    lines.push(
      '',
      '*Endereço para retirada:*',
      'Santa Cruz, Av. Roberto Símonsen',
      'Ao lado da quadra do Santa Cruz',
      'https://maps.app.goo.gl/vazZXV71p58tUcrE7?g_st=aw',
    );
  }
  if (description) lines.push('', '*Observações:*', description);

  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  $('#order-dialog').close();
  window.open(url, '_blank', 'noopener');
}

function updateDescriptionCount() {
  const description = $('#order-description');
  $('#description-count').textContent = `${description.value.length}/1000 caracteres`;
}

/* ==========================================================
   INICIALIZAÇÃO
   ========================================================== */
document.addEventListener('click', e => {
  const t = e.target;
  const item = t.closest('.item');
  const size = t.closest('.size');

  if (item) toggleItem(item);
  else if (size) setSize(size.dataset.size);
  else if (t.closest('#christmas-btn')) toggleChristmasTheme();
  else if (t.closest('#theme-btn')) cycleTheme();
  else if (t.closest('#btn-order')) openOrderDialog();
  else if (t.closest('#continue-description')) showOrderStep('fulfillment-step');
  else if (t.closest('#btn-pickup')) showOrderStep('pickup-step');
  else if (t.closest('#btn-delivery')) showOrderStep('delivery-step');
  else if (t.closest('#back-to-fulfillment') || t.closest('#back-to-fulfillment-delivery')) {
    showOrderStep('fulfillment-step');
  }
  else if (t.closest('#confirm-pickup')) sendOrder('pickup');
  else if (t.closest('#confirm-delivery')) {
    const form = $('#delivery-step');
    if (form.reportValidity()) sendOrder('delivery');
  }
  else if (t.closest('#close-order-dialog')) $('#order-dialog').close();
});

$('#order-description').addEventListener('input', updateDescriptionCount);

// Se o celular mudar de claro/escuro enquanto o cardápio está aberto
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

$('#app').innerHTML = sizesHTML() + freeHTML() + paidHTML();
applyTheme();
renderFooter();
sync();
