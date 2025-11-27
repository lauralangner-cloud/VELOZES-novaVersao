// Toca a música apenas nas páginas permitidas
const paginasComMusica = ["index.html", "carros.html"];

const musica = new Audio("zorro.weba"); 
musica.loop = true;

// Verifica em qual página estamos
const paginaAtual = window.location.pathname.split("/").pop();

if (paginasComMusica.includes(paginaAtual)) {
    // Somente começa a tocar ao clicar (regras do navegador)
    window.addEventListener("click", () => {
        if (musica.paused) musica.play();
    });
} else {
    musica.pause();
}
