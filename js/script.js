// MENU
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.onclick = () => menu.classList.toggle("active");

// CARRUSEL
const track = document.getElementById("carouselTrack");
document.getElementById("nextBtn").onclick = () => track.scrollLeft += 350;
document.getElementById("prevBtn").onclick = () => track.scrollLeft -= 350;

// ANIMACIÓN DE CARDS EN SCROLL
const cards = document.querySelectorAll(".products__card");
window.addEventListener("scroll", () => {
  cards.forEach(card => {
    if(card.getBoundingClientRect().top < window.innerHeight - 80){
      card.style.transform = "scale(1)";
    }
  })
});
