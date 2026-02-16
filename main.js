// AOS.init({
//     duration: 1000,
//     once: true
//   });


// let menu=document.querySelector('#menu-btn');
// let navbar=document.querySelector('.navbar');
// menu.onclick=()=>{
//     menu.classList.toggle('fa-times');
//     navbar.classList.toggle('active');
// }

// // document.querySelector('#login-btn').onclick=()=>{
// //     document.querySelector('.login-form-container').classList.toggle('active'); 
// //     document.querySelector('.navbar').classList.remove('active');
// // }

// // document.querySelector('#close-login-form').onclick=()=>{
// //     document.querySelector('.login-form-container').classList.remove('active');
// // }

// window.onscroll=function(){
//     if(window.scrollY > 0){
//         document.querySelector('.header').classList.add('active');
//     }else{
//         document.querySelector('.header').classList.remove('active');
//     }
//     menu.classList.remove('fa-times');
//     navbar.classList.remove('active');
// }

// window.onload=function(){
//     if(window.scrollY > 0){
//         document.querySelector('.header').classList.add('active');
//     }else{
//         document.querySelector('.header').classList.remove('active');
//     }
//     menu.classList.remove('fa-times');
//     navbar.classList.remove('active');
// }

//  var swiper = new Swiper(".mySwiper", {
//     slidesPerView: 3,
//     spaceBetween: 30,
//     loop: true,
//     autoplay: {
//       delay: 3000,
//       disableOnInteraction: false,
//     },
//     pagination: {
//       el: ".swiper-pagination",
//       clickable: true,
//     },
//     navigation: {
//       nextEl: ".swiper-button-next",
//       prevEl: ".swiper-button-prev",
//     },
//     breakpoints: {
//       0: {
//         slidesPerView: 1
//       },
//       768: {
//         slidesPerView: 2
//       },
//       1024: {
//         slidesPerView: 3
//       }
//     }
//   })
  
//   // LANGUAGE TOGGLE
// // ================= LANGUAGE TOGGLE =================
// document.addEventListener("DOMContentLoaded", function () {

//   const langBtn = document.getElementById("lang-toggle");

//   if (!langBtn) return; // safety check

//   let currentLang = localStorage.getItem("language") || "en";

// function setLanguage(lang) {
//   const elements = document.querySelectorAll("[data-en]");

//   elements.forEach(el => {
//     if (lang === "mr") {
//       el.innerHTML = el.getAttribute("data-mr");
//     } else {
//       el.innerHTML = el.getAttribute("data-en");
//     }
//   });

//   langBtn.textContent = lang === "en" ? "मराठी" : "English";
//   localStorage.setItem("language", lang);
//   currentLang = lang;
// }

//   // Apply saved language on load
//   setLanguage(currentLang);

//   // Toggle on click
//   langBtn.addEventListener("click", function () {
//     const newLang = currentLang === "en" ? "mr" : "en";
//     setLanguage(newLang);
//   });

// });
// ;




document.addEventListener("DOMContentLoaded", function () {

  /* ================= AOS ANIMATION ================= */
  AOS.init({
    duration: 1000,
    once: true
  });

  /* ================= MOBILE MENU ================= */
  const menu = document.querySelector("#menu-btn");
  const navbar = document.querySelector(".navbar");

  if (menu && navbar) {
    menu.onclick = () => {
      menu.classList.toggle("fa-times");
      navbar.classList.toggle("active");
    };
  }

  /* ================= STICKY HEADER ================= */
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
      header?.classList.add("active");
    } else {
      header?.classList.remove("active");
    }

    // Close mobile menu on scroll
    menu?.classList.remove("fa-times");
    navbar?.classList.remove("active");
  });

  // Run once on page load
  if (window.scrollY > 0) {
    header?.classList.add("active");
  }

  /* ================= SWIPER SLIDER ================= */
  if (document.querySelector(".mySwiper")) {
    new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,

      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },

      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },

      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });
  }

  /* ================= LANGUAGE TOGGLE ================= */

  const langBtn = document.getElementById("lang-toggle");

  if (!langBtn) return;

  let currentLang = localStorage.getItem("language") || "en";

  function setLanguage(lang) {
    const elements = document.querySelectorAll("[data-en]");

    elements.forEach(el => {
      const text = lang === "mr"
        ? el.getAttribute("data-mr")
        : el.getAttribute("data-en");

      if (text) el.innerHTML = text;
    });

    // Change button text
    langBtn.textContent = lang === "en" ? "मराठी" : "English";

    localStorage.setItem("language", lang);
    currentLang = lang;
  }

  // Apply saved language on page load
  setLanguage(currentLang);

  // Toggle language on click
  langBtn.addEventListener("click", () => {
    const newLang = currentLang === "en" ? "mr" : "en";
    setLanguage(newLang);
  });

});