// Alternância de tema claro/escuro
document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const toggle = document.getElementById('toggle-tema');
  const preferido = localStorage.getItem('tema') || 'light';
  if (preferido === 'dark') html.classList.add('dark');

  toggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const tema = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('tema', tema);
    toggle.textContent = html.classList.contains('dark') ? '☀️' : '🌙';
  });

  // Menu responsivo simples
  const btnMenu = document.getElementById('btn-menu');
  const links = document.getElementById('links');
  btnMenu.addEventListener('click', () => {
    const aberto = links.classList.toggle('aberto');
    btnMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  // Ano no rodapé
  const spanAno = document.getElementById('ano');
  if (spanAno) spanAno.textContent = new Date().getFullYear();

  // Validação do formulário + simulação de envio 
  const form = document.getElementById('form-contato');
  const erroNome = document.getElementById('erro-nome');
  const erroEmail = document.getElementById('erro-email');
  const erroMensagem = document.getElementById('erro-mensagem');
  const status = document.getElementById('status');

  function validaEmail(valor) {
    // Regex simples para formato de e-mail válido
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Limpa erros
    erroNome.textContent = '';
    erroEmail.textContent = '';
    erroMensagem.textContent = '';
    status.textContent = '';

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    let ok = true;
    if (!nome) { erroNome.textContent = 'Informe seu nome.'; ok = false; }
    if (!email) { erroEmail.textContent = 'Informe seu e-mail.'; ok = false; }
    else if (!validaEmail(email)) { erroEmail.textContent = 'E-mail inválido.'; ok = false; }
    if (!mensagem) { erroMensagem.textContent = 'Escreva sua mensagem.'; ok = false; }

    if (!ok) return;

    // Simula envio (sem backend)
    status.textContent = 'Enviando...';
    setTimeout(() => {
      status.textContent = 'Mensagem enviada com sucesso!';
      form.reset();
    }, 900);
  });
});
