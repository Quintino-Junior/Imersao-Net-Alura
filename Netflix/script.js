// Obtém o botão de toggle e o body
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se há preferência salva no localStorage
const savedTheme = localStorage.getItem('theme') || 'dark';

// Aplica o tema salvo ao carregar a página
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '🌙';
} else {
    body.classList.remove('light-mode');
    themeToggle.textContent = '☀️';
}

// Adiciona evento de clique ao botão de toggle
themeToggle.addEventListener('click', () => {
    // Alterna a classe light-mode
    body.classList.toggle('light-mode');

    // Atualiza o texto do botão e salva a preferência
    if (body.classList.contains('light-mode')) {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
});

// Armazena o perfil ativo no localStorage ao clicar
document.querySelectorAll('.profile').forEach(profile => {
    profile.addEventListener('click', (event) => {
        const figura = profile.querySelector('figure');
        if (figura) {
            const nome = figura.querySelector('figcaption')?.textContent || '';
            const imagem = figura.querySelector('img')?.src || '';
            
            if (nome && imagem) {
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagem);
            }
        }
    });
});
