const imagens = [
  "./assets/image/backgraud-mel.jpg",
  "./assets/image/background-zeri.jpg",
  "./assets/image/background-yasou.jpg",
  "./assets/image/background-troll1.png",
];

let indiceAtual = 0;
const elementoImagem = document.getElementById("imagem-carrossel");

function trocarImagem() {
  elementoImagem.style.opacity = 0;

  setTimeout(() => {
    indiceAtual++;
    if (indiceAtual >= imagens.length) {
      indiceAtual = 0;
    }

    elementoImagem.src = imagens[indiceAtual];

    // --- AJUSTE DO TROLL AQUI ---
    // Verifique se o troll é realmente o índice 3 na sua lista!
    if (indiceAtual === 3) {
      elementoImagem.style.objectFit = "fill";
      elementoImagem.style.transform = "scale(1)"; // Diminui o tamanho
    } else {
      elementoImagem.style.objectFit = "cover";
      elementoImagem.style.transform = "scale(1)"; // Volta ao normal
    }
    // ----------------------------

    elementoImagem.style.opacity = 1;
  }, 500);
}

// Troca a cada 5 segundos para dar tempo de apreciar a animação
setInterval(trocarImagem, 4000);
