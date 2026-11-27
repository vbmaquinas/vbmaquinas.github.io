// ===== ABAS =====
const abas = document.querySelectorAll('[role="tab"]');
const paineis = document.querySelectorAll('.painel');

function abrir(id) {
  if (!document.getElementById(id)) id = 'inicio';
  paineis.forEach(p => p.classList.toggle('ativo', p.id === id));
  abas.forEach(a => a.setAttribute('aria-selected', a.getAttribute('aria-controls') === id));
  history.replaceState(null, '', '#' + id);   // permite compartilhar o link de uma aba
  window.scrollTo(0, 0);
}
abas.forEach(a => a.addEventListener('click', () => abrir(a.getAttribute('aria-controls'))));
document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => abrir(b.dataset.ir)));
abrir(location.hash.slice(1) || 'inicio');

// ===== FILTRO DOS TRABALHOS =====
const filtros = document.querySelectorAll('[data-filtro]');
const projetos = document.querySelectorAll('.projeto');
filtros.forEach(f => f.addEventListener('click', () => {
  filtros.forEach(x => x.setAttribute('aria-pressed', x === f));
  projetos.forEach(p => p.hidden = f.dataset.filtro !== 'todos' && p.dataset.cat !== f.dataset.filtro);
}));

// ===== JANELA DO PROJETO =====
const janela = document.getElementById('janela');
projetos.forEach(p => p.addEventListener('click', () => {
  document.getElementById('j-img').innerHTML = p.querySelector('.imagem').innerHTML;
  document.getElementById('j-titulo').textContent = p.querySelector('h3').textContent;
  document.getElementById('j-texto').textContent = p.dataset.detalhe;
  janela.showModal();
}));
janela.querySelector('.fechar').addEventListener('click', () => janela.close());
janela.addEventListener('click', e => { if (e.target === janela) janela.close(); });
