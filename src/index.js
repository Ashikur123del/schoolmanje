const texts = [
    "ছাত্র-ছাত্রীর মূল কারিগরি শিক্ষা অধিদপ্তরের ডুমরা কলেজ থেকে থাকতো।",
    "বর্তমান ছাত্র-ছাত্রীরা কারিগরি শিক্ষা অধিদপ্তরের অধীনে পড়াশোনা করছে।",
    "ডুমরা কলেজে নতুন সেশনের ভর্তির প্রক্রিয়া শুরু হয়েছে।",
    "কারিগরি শিক্ষায় উজ্জ্বল ভবিষ্যৎ গড়া সম্ভব।"
];

const textElement = document.getElementById('changingText');
let index = 0;

function changeTextWithAnimation() {
    textElement.classList.remove('slide-in');

    setTimeout(() => {
        textElement.textContent = texts[index];
        textElement.classList.add('slide-in');
        index = (index + 1) % texts.length;
    }, 50); 
}

changeTextWithAnimation();
setInterval(changeTextWithAnimation, 3000);



 // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');


    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });



  const swiper = new Swiper(".mySwiper", {
    loop: true,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });


var authoritySwiper = new Swiper(".authoritySwiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  navigation: {
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  },
  breakpoints: {
    768: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
  },
});




  (function () {
    const gallerySlider = new Swiper(".image-gallery-swiper", {
      loop: true,
      spaceBetween: 20,
      slidesPerView: 1.2,
      grabCursor: true,
      centeredSlides: false,
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 25,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },

      navigation: {
        nextEl: ".swiper-button-next-custom",
        prevEl: ".swiper-button-prev-custom",
      },

      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },

      speed: 700,
    });
  })();

  
var topStudentsSwiper = new Swiper(".topStudentsSwiper", {
  loop: true,
  spaceBetween: 24,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },
  speed: 1000,
  navigation: {
    nextEl: ".swiper-button-next-sid",
    prevEl: ".swiper-button-prev-sida",
  },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 16 },
    640: { slidesPerView: 2, spaceBetween: 20 },
    768: { slidesPerView: 3, spaceBetween: 24 },
    1024: { slidesPerView: 4, spaceBetween: 24 },
  },
});



   const counters = document.querySelectorAll('.counter');

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = Math.ceil(target / 100); // speed
      if (count < target) {
        counter.innerText = count + increment;
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });


  // npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch