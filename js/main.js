const logos = document.querySelector(".loop-logos");
logos.innerHTML += logos.innerHTML;

let scrollAmount = 0;

function scrollLogos() {
  scrollAmount += 1;
  logos.style.transform = `translateX(-${scrollAmount}px)`;

  if (scrollAmount >= logos.scrollWidth / 2) {
    scrollAmount = 0;
  }

  requestAnimationFrame(scrollLogos);
}

scrollLogos();

const text = document.querySelector(".loop-text");
text.innerHTML += text.innerHTML;

let scroll = 0;
function scrolltext() {
  scroll += 1;
  text.style.transform = `translateX(-${scroll}px)`;
  if (scroll >= text.scrollWidth / 7) {
    scroll = 0;
  }
  requestAnimationFrame(scrolltext);
}

scrolltext();

$(document).ready(function () {
  var whoWorkSlider = $(".who-work-slider");

  whoWorkSlider.owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    smartSpeed: 700,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplaySpeed: 2000,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      900: {
        items: 2,
      },
      1200: {
        items: 3,
      },
    },
  });
});

$(document).ready(function () {
  var clientslider = $(".slider-track");

  clientslider.owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    smartSpeed: 700,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplaySpeed: 2000,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      900: {
        items: 2,
      },
      1200: {
        items: 3,
      },
    },
  });
});

// Mobile Menu Functionality
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navOverlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav-menu li a");

  function toggleMenu() {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("open");
    navOverlay.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("open") ? "hidden" : "";
  }

  function closeMenu() {
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
    navOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (hamburger) {
    hamburger.addEventListener("click", toggleMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener("click", closeMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});
