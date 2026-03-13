document.addEventListener("DOMContentLoaded", function(){

/* ========================= */
/* VARIABLES */
/* ========================= */

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const hero = document.querySelector('.hero');
const nextBtn = document.querySelector('.hero-arrow.right');
const prevBtn = document.querySelector('.hero-arrow.left');

const botonesAgregar = document.querySelectorAll(".btn-agregar");
const contadorCarrito = document.querySelector(".cart-counter");

const testimonios = document.querySelectorAll(".testimonio");
const tDots = document.querySelectorAll(".t-dot");

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

const links = document.querySelectorAll(".menu-link");

/* ===== TU CÓDIGO ACTUAL (se queda igual) ===== */
links.forEach(link=>{
  if(link.href === window.location.href){
    link.classList.add("active");
  }
});

/* ===== 🆕 NUEVO: ACTIVE AUTOMÁTICO POR ARCHIVO ===== */
const menuCategorias = document.querySelectorAll("#menuCategorias a");

let currentPage = window.location.pathname.split("/").pop();

if(currentPage === ""){
  currentPage = "index.html";
}

menuCategorias.forEach(link => {
  const linkPage = link.getAttribute("href");

  if(linkPage === currentPage){
    link.parentElement.classList.add("active-link");
  }
});

/* ========================= */
/* MENU MOBILE */
/* ========================= */

toggle.addEventListener("click",()=>{
  nav.classList.toggle("active");
});

let index = 0;
let interval;
let carrito = 0;
let tIndex = 0;
let tInterval;

/* ========================= */
/* HERO SLIDER */
/* ========================= */

function showSlide(i){
  if(slides.length === 0) return;

  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[i].classList.add('active');
  if(dots[i]){
    dots[i].classList.add('active');
  }
}

function nextSlide(){
  index++;
  if(index >= slides.length) index = 0;
  showSlide(index);
}

function prevSlide(){
  index--;
  if(index < 0) index = slides.length - 1;
  showSlide(index);
}

function startSlider(){
  if(slides.length > 1){
    interval = setInterval(nextSlide, 5000);
  }
}

function stopSlider(){
  clearInterval(interval);
}

startSlider();

if(nextBtn){
  nextBtn.addEventListener('click', nextSlide);
}

if(prevBtn){
  prevBtn.addEventListener('click', prevSlide);
}

if(hero){
  hero.addEventListener('mouseenter', stopSlider);
  hero.addEventListener('mouseleave', startSlider);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    showSlide(index);
  });
});

/* ========================= */
/* CARRITO */
/* ========================= */

botonesAgregar.forEach(boton => {
  boton.addEventListener("click", () => {

    carrito++;

    if(contadorCarrito){
      contadorCarrito.textContent = carrito;
    }

    boton.textContent = "Agregado ✓";
    boton.style.background = "#2ecc71";

    setTimeout(()=>{
      boton.textContent = "Agregar al carrito";
      boton.style.background = "#5e4fa2";
    },1500);

  });
});

/* ========================= */
/* TESTIMONIOS SLIDER */
/* ========================= */

function showTestimonio(i){
  if(testimonios.length === 0) return;

  testimonios.forEach(t => t.classList.remove("active"));
  tDots.forEach(d => d.classList.remove("active"));

  testimonios[i].classList.add("active");

  if(tDots[i]){
    tDots[i].classList.add("active");
  }
}

function nextTestimonio(){
  tIndex++;
  if(tIndex >= testimonios.length){
    tIndex = 0;
  }
  showTestimonio(tIndex);
}

function startTestimonios(){
  if(testimonios.length > 1){
    tInterval = setInterval(nextTestimonio, 5000);
  }
}

function stopTestimonios(){
  clearInterval(tInterval);
}

tDots.forEach((dot, i)=>{
  dot.addEventListener("click", ()=>{
    tIndex = i;
    showTestimonio(tIndex);
  });
});

const slider = document.querySelector(".testimonios-slider");

if(slider){
  slider.addEventListener("mouseenter", stopTestimonios);
  slider.addEventListener("mouseleave", startTestimonios);
}

showTestimonio(0);
startTestimonios();

});