const meuElemento = document.getElementById('No')
let intervalId;

meuElemento.addEventListener('mouseenter', () => {
let deltaX = 0;
let deltaY = 0;

intervalId = setInterval(() => {
    // Exemplo: mover o elemento para a direita e para baixo
    deltaY += 70;
    deltaX += 90;

    meuElemento.style.left = `${deltaX}px`;
    meuElemento.style.top = `${deltaY}px`;
  }, 100); // A cada 100 milissegundos
});

meuElemento.addEventListener('mouseleave', () => {
  clearInterval(intervalId); // Para a animação quando o mouse sai
});