// SCROLL PARA PROJETOS
function scrollParaProjetos() {
  document.getElementById("projetos").scrollIntoView({
    behavior: "smooth"
  });
}

// ANIMAÇÃO DOS CARDS
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const posicao = card.getBoundingClientRect().top;

    if (posicao < window.innerHeight - 50) {
      card.classList.add("mostrar");
    }
  });
});