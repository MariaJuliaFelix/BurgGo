const imagens = ["img/banner/banner1.png", "img/banner/banner2.png", "img/banner/banner3.png"];
let index = 0;

const bannerImg = document.getElementById("banner-img");
const bannerDots = document.querySelectorAll(".banner-dots button");

function mostrarBanner(novo) {
  index = novo;
  bannerImg.classList.add("trocando");
  setTimeout(() => {
    bannerImg.src = imagens[index];
    bannerImg.classList.remove("trocando");
  }, 250);
  bannerDots.forEach((dot, i) => dot.classList.toggle("ativo", i === index));
}

let timerBanner = setInterval(() => mostrarBanner((index + 1) % imagens.length), 5000);

bannerDots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    clearInterval(timerBanner);
    mostrarBanner(i);
    timerBanner = setInterval(() => mostrarBanner((index + 1) % imagens.length), 5000);
  });
});


let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScroll = currentScroll;
});



let trilho = document.getElementById('trilho')
let body = document.querySelector('body')

trilho.addEventListener('click', ()=>{
    trilho.classList.toggle('dark')
    body.classList.toggle('dark')
} )
