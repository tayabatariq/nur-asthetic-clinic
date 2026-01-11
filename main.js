  const header = document.querySelector('header');
  const topNavbar = document.getElementById('top-navbar');

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // 🌟 Header scroll effect
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 🌟 Top navbar hide/show on scroll
    if (currentScroll > lastScroll && currentScroll > 50) {
      // 👇 Scrolling down
      topNavbar.classList.add('hide');
    } else {
      // 👆 Scrolling up
      topNavbar.classList.remove('hide');
    }

    lastScroll = currentScroll;
  });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Add loading animation
        window.addEventListener('load', function() {
            document.body.classList.add('loaded');
        });
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenu = document.getElementById('close-menu');

  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    console.log("d")
  });

  closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  var swiper = new Swiper(".offers-swiper", {
    slidesPerView: 3,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });


   let currentIndex = 0;
    const slides = document.querySelectorAll('.testimonial-card');
    const carousel = document.getElementById('carousel');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
      if (index >= slides.length) index = 0;
      if (index < 0) index = slides.length - 1;
      currentIndex = index;
      carousel.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(dot => dot.classList.remove('active'));
      dots[index].classList.add('active');
    }

    function moveSlide(direction) {
      showSlide(currentIndex + direction);
    }

    function currentSlide(index) {
      showSlide(index);
    }

    // Auto slide every 5 seconds
    setInterval(() => {
      moveSlide(1);
    }, 5000);


  const slides2 = document.querySelectorAll(".slide");
  let index = 0;

  function changeSlide() {
    slides2[index].classList.remove("active");
    index = (index + 1) % slides2.length;
    slides2[index].classList.add("active");
  }

  setInterval(changeSlide, 5000); // Change every 5 seconds
