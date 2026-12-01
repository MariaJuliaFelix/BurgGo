const hamburgerIcon = document.querySelector('.headerHam');
const navMenu = document.querySelector('.nav-menu');

hamburgerIcon.addEventListener('click', () => {
  navMenu.classList.toggle('active');   
  hamburgerIcon.classList.toggle('open'); 
});

// fecha o menu ao escolher uma seção
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburgerIcon.classList.remove('open');
  });
});
