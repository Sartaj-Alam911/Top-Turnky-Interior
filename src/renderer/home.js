function swipe() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: true,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
    },
  });
}

swipe();

let t1 = gsap.timeline();

t1.from(".headingsection1", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});

t1.from(".paragraph", {
  x: 110,
  opacity: 0,
  duration: 2,
  stagger: 0.1,
});
t1.to(".paragraph", {
  x: 10,
  opacity: 1,
  duration: 2,
  stagger: 0.1,
});

let count1 = 0;
let count2 = 0;
let interval1;
let interval2;

const counterElement1 = document.getElementById("counter1");
const counterElement2 = document.getElementById("counter2");

function startCounter1() {
  interval1 = setInterval(() => {
    if (count1 < 100) {
      count1++;
      counterElement1.textContent = count1;
    } else {
      clearInterval(interval1); // Stop the interval when reaching 100
    }
  }, 50);
}

function startCounter2() {
  interval2 = setInterval(() => {
    if (count2 < 30) {
      count2++;
      counterElement2.textContent = count2;
    } else {
      clearInterval(interval2);
    }
  }, 100);
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 0 && !interval1) {
    startCounter1();

  }

  if (window.scrollY > 0 && !interval2) {
    startCounter2();
  }

  if (window.scrollY === 0) {
    clearInterval(interval1);
    clearInterval(interval2);
    // gsap.from(".bottom", {
    //     y: -20, // Move 300px to the right
    //     opacity: 0.8, // Rotate 360 degrees
    //     duration: 1, // Duration of 2 seconds
    //   });
    count1 = 0;
    count2 = 0;
    counterElement1.textContent = count1;
    counterElement2.textContent = count2;
    interval1 = null;
    interval2 = null;
  }
});

let t2 = gsap.timeline();

t2.from(".home", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t2.from(".project", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t2.from(".brand", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t2.from(".city", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});

t2.from(".buttonDetails", {
  opacity: 0,
  duration: 1,
  stagger: 0.1,
});
