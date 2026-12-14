const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* --- Ano do rodapé --- */
$('#ano').textContent = new Date().getFullYear();
/* --- Tema claro/escuro (a escolha fica salva no navegador) --- */
const raiz = document.documentElement, btnTema = $('#btn-tema');
function aplicaTema(t) {
  raiz.dataset.tema = t;
  btnTema.textContent = t === 'escuro' ? '☀' : '☾';
  btnTema.setAttribute('aria-label', t === 'escuro' ? 'Ativar tema claro' : 'Ativar tema escuro');
  $('meta[name=theme-color]').content = t === 'escuro' ? '#0f1626' : '#f5f7fb';
}
aplicaTema(raiz.dataset.tema === 'claro' ? 'claro' : 'escuro');
btnTema.onclick = () => {
  const t = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicaTema(t);
  try { localStorage.setItem('tema', t); } catch (e) {}
};
/* --- Menu hambúrguer (celular) --- */
const menu = $('#menu'), btnMenu = $('#btn-menu');
function fechaMenu() { menu.classList.remove('aberto'); btnMenu.setAttribute('aria-expanded', 'false'); btnMenu.textContent = '☰'; }
btnMenu.onclick = () => {
  const abrir = !menu.classList.contains('aberto');
  menu.classList.toggle('aberto', abrir);
  btnMenu.setAttribute('aria-expanded', abrir);
  btnMenu.textContent = abrir ? '✕' : '☰';
};
menu.onclick = e => { if (e.target.closest('a')) fechaMenu(); };
addEventListener('keydown', e => { if (e.key === 'Escape') fechaMenu(); });
/* --- Destaca no menu a seção que está na tela --- */
const secoes = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`nav a[href="#${e.target.id}"]`);
  if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => secoes.observe(s));
/* --- Animação de entrada ao rolar (scroll reveal) --- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
  }), { threshold: .1 });
  $$('.reveal').forEach(el => io.observe(el));
} else {
  $$('.reveal').forEach(el => el.classList.add('vis'));
}
/* --- Efeito de digitação (edite as frases abaixo) --- */
const frases = [
  'Estudante de Análise e Desenvolvimento de Sistemas',
  'Foco em desenvolvimento web',
  'HTML · CSS · JavaScript',
  'Em busca do primeiro estágio em tecnologia'
];
const alvo = $('#digita');
if (reduz) {
  alvo.textContent = frases[0];
} else {
  let f = 0, i = 0, apagando = false;
  (function digita() {
    const t = frases[f];
    alvo.textContent = t.slice(0, i += apagando ? -1 : 1);
    let espera = apagando ? 35 : 70;
    if (!apagando && i === t.length) { apagando = true; espera = 1600; }
    else if (apagando && i === 0) { apagando = false; f = (f + 1) % frases.length; espera = 400; }
    setTimeout(digita, espera);
  })();
}
/* --- Botões de projeto sem link ainda (href="#") não fazem nada --- */
$$('a[href="#"]').forEach(a => {
  a.title = 'Link em breve';
  a.setAttribute('aria-disabled', 'true');
  a.addEventListener('click', e => e.preventDefault());
});
