// Renderizar o Feed dinamicamente ao carregar a página (Simulação de consumo do Back-end)
document.addEventListener("DOMContentLoaded", () => {
  renderizarFeed();
  renderizarProjetos();
});

function renderizarFeed() {
  const posts = ProjectService.getPosts();
  const container = document.getElementById("feed-conteudo");
  
  container.innerHTML = posts.map(post => `
    <article class="card">
      <h3>${post.titulo}</h3>
      <p>${post.resumo}</p>
      <button onclick="abrirModal(${post.id})">Ver projeto inteiro</button>
    </article>
  `).join('');
}

function renderizarProjetos() {
  const projetos = ProjectService.getProjetosSociais();
  const container = document.getElementById("projetos-conteudo");

  container.innerHTML = projetos.map(proj => `
    <div class="social-item">
      <div class="badge">Social</div>
      <h3>${proj.nome}</h3>
      <p>${proj.descricao}</p>
    </div>
  `).join('');
}

// Sistema de Rotas Simples (Front-end SPA)
function navegar(paginaId) {
  // Esconder todas as páginas e remover classes ativas dos botões
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.main-nav button').forEach(b => b.classList.remove('active'));

  // Ativar a página e o botão correto
  document.getElementById(`page-${paginaId}`).classList.add('active');
  document.getElementById(`btn-${paginaId}`).classList.add('active');
}

// Controle do Modal
function abrirModal(postId) {
  const post = ProjectService.getPosts().find(p => p.id === postId);
  if (post) {
    document.getElementById("modal-titulo").innerText = post.titulo;
    document.getElementById("modal-texto").innerText = post.conteudo;
    document.getElementById("modal-post").style.display = "flex";
  }
}

function fecharModal() {
  document.getElementById("modal-post").style.display = "none";
}