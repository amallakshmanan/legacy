$(".work-slider").slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  variableWidth: true,
  dots: true,
  appendDots: $(".slider-dots"),
  customPaging: function () {
    return "<button></button>";
  },
  infinite: false,
  autoplay: true,
  autoplaySpeed: 3000,
  speed: 800,
  cssEase: "cubic-bezier(.77,0,.18,1)",
});
$(document).ready(function () {
  function animateSlide(slide) {
    gsap.fromTo(
      $(slide).find(".ts-image img"),
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      }
    );
    gsap.fromTo(
      $(slide).find(
        ".person-name, .w-border, .w-gradient, .subtitle, .stars, h2, p"
      ),
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      }
    );
  }
  $(".testimonial-slider")
    .on("init", function (event, slick) {
      animateSlide(slick.$slides[0]);
    })
    .on("beforeChange", function (event, slick, currentSlide, nextSlide) {
      animateSlide(slick.$slides[nextSlide]);
    });

  $(".testimonial-slider").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,

    asNavFor: ".testimonial-thumbs",
  });

  $(".testimonial-thumbs").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: ".testimonial-slider",
    focusOnSelect: true,
    arrows: false,
    centerMode: false,
    variableWidth: true,
    infinite: false,
  });

  const copy = document.querySelector(".logos-slide").cloneNode(true);
  document.querySelector(".logos").appendChild(copy);

  $('.ham').on('click', function () {
  $('.mob-header').toggleClass('show');
    $('body').toggleClass('overflow-hidden');
});
$(window).on('scroll', function () {
  if ($(this).scrollTop() > 100) {
    $('header,.mob-header').addClass('no-scroll');
  } else {
    $('header,.mob-header').removeClass('no-scroll');
  }
});
});
gsap.registerPlugin(ScrollTrigger);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // 1. Nav entrance
  gsap.from(".nav-wrap", {
    y: -30,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2,
  });

  // 2. Hero text stagger
  gsap.from([".hero-wrap h1", ".hero-wrap p", ".hero-wrap .btn"], {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.15,
    delay: 0.35,
  });

  // 3. Screens slide in
  gsap.from(".screens", {
    opacity: 0,
    duration: 1,
    ease: "power2.in",
    delay: 0.5,
  });

  // 4. Floating screen cards
  gsap.to(".big > img", {
    y: -12,
    duration: 3.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.2,
  });
  gsap.to(".shadow", {
    y: -12,
    duration: 3.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.2,
  });
  gsap.to(".small", {
    y: -8,
    duration: 4.2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    delay: 1.6,
  });

  //gsap.to('.middle',    { y: -10, duration: 3,   ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 });

  // 5. Counter cards stagger in on scroll
  gsap.from(".counter li", {
    scrollTrigger: { trigger: ".counter", start: "top 85%" },
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.2,
  });

  ScrollTrigger.create({
  trigger: ".counter",
  start: "top 85%",
  once: true,
  onEnter() {
    document
      .querySelectorAll(".counter-number[data-target]")
      .forEach((el) => {
        const end = Number(el.dataset.target);
        const suffix = el.dataset.suffix || "";

        const obj = { val: 0 };

        gsap.to(obj, {
          val: end,
          duration: 2,
          ease: "power2.out",
          onUpdate() {
            el.textContent = Math.round(obj.val) + suffix;
          },
        });
      });
  },
});

  // 7. Magnetic effect on .magnetic elements
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.28,
        duration: 0.4,
        ease: "power2.out",
      });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    });
  });

  // 8. Header shadow on scroll
  ScrollTrigger.create({
    start: "top -10",
    onUpdate: (self) => {
      gsap.to("#siteHeader", {
        boxShadow: self.progress > 0 ? "0 4px 24px rgba(0,0,0,0.10)" : "none",
        duration: 0.3,
      });
    },
  });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Left col: subtitle → h2 → p → btn → tagline, staggered up
  gsap.from(
    [
      "#why-section .subtitle",
      "#why-section h2",
      "#why-section .why-content > div > p",
      "#why-section .why-content .btn",
      "#why-section .why-content > p",
    ],
    {
      scrollTrigger: { trigger: "#why-section", start: "top 75%" },
      y: 36,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      stagger: 0.13,
    }
  );

  // Grid items: fan in with stagger
  gsap.from(".why-item", {
    scrollTrigger: { trigger: ".why-grid", start: "top 80%" },
    y: 50,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.13,
  });

  // why-count number: slide up separately for a layered feel
  gsap.from(".why-count", {
    scrollTrigger: { trigger: ".why-grid", start: "top 80%" },
    y: 16,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
    stagger: 0.13,
    delay: 0.2,
  });

  // Hover lift on why-items
  //   document.querySelectorAll('.why-item').forEach(el => {
  //     el.addEventListener('mouseenter', () => {
  //       gsap.to(el, { y: -6, boxShadow: '0 12px 36px rgba(0,0,0,0.13)', duration: 0.3, ease: 'power2.out' });
  //     });
  //     el.addEventListener('mouseleave', () => {
  //       gsap.to(el, { y: 0, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', duration: 0.4, ease: 'power2.out' });
  //     });
  //   });

  // Magnetic on .magnetic buttons
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.28,
        duration: 0.4,
        ease: "power2.out",
      });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    });
  });

  gsap.from(
    [".about-content h2", ".about-content p", ".about-content .subtitle"],
    {
      scrollTrigger: { trigger: ".about-content", start: "top 80%" },
      y: 50,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.13,
    }
  );

  gsap.from([".about-img img"], {
    scrollTrigger: { trigger: ".about-content", start: "top 80%" },
    opacity: 0,
    duration: 0.8,
    ease: "power2.in",
  });

  gsap.from([".choose-section h2", ".choose-section .subtitle"], {
    scrollTrigger: { trigger: ".about-content", start: "top 80%" },
    y: 50,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.13,
  });

  gsap.from(".features-list li", {
    scrollTrigger: { trigger: ".features-list", start: "top 85%" },
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.2,
    delay: 0.2,
  });

  let horizontalSection = document.querySelector(".horizontal");

  gsap.to(".horizontal", {
    x: () => -(horizontalSection.scrollWidth + 200),
    xPercent: 100,
    scrollTrigger: {
      trigger: ".horizontal",
      start: "center center",
      end: "+=3000px",
      pin: "#horizontal-scoll",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

const items = document.querySelectorAll(".p-item");

items.forEach((item, i) => {
  item.dataset.delay = i;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const delay = entry.target.dataset.delay * 100;

      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, delay);
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.4,
  }
);

items.forEach((item) => observer.observe(item));

gsap.from(
  [
    ".sol-content h2",
    ".sol-content p",
    ".sol-content .subtitle",
    ".sol-content a",
  ],
  {
    scrollTrigger: { trigger: ".sol-content", start: "top 80%" },
    y: 50,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.13,
  }
);

gsap.from([".text-center h2", ".text-center p"], {
  scrollTrigger: { trigger: ".text-center", start: "top 80%" },
  y: 50,
  opacity: 0,
  duration: 0.7,
  ease: "power3.out",
  stagger: 0.13,
});
const contactTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".contact",
    start: "top 75%",
    toggleActions: "play none none reverse"
  }
});

contactTl
  .from(".contact .subtitle", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
  })

  .from(".contact h2", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.3")

  .from(".contact p", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.4")

  .from(".contact .f-input", {
    y: 25,
    opacity: 0,
    stagger: 0.1,
    duration: 0.5,
    ease: "power2.out"
  }, "-=0.2")

  .from(".contact textarea", {
    y: 25,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out"
  }, "-=0.2")

  .from(".contact .btn", {
    y: 20,
    opacity: 0,
    scale: 0.95,
    duration: 0.5,
    ease: "back.out(1.7)"
  }, "-=0.2")

  .from(".contact-img", {
    x: 80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=1");

const footerTl = gsap.timeline({
  scrollTrigger: {
    trigger: "footer",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});

footerTl
  // Logo
  .from("footer .brand", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  })

  // Description
  .from("footer p", {
    y: 30,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out"
  }, "-=0.4")

  // Social icons
  .from("footer .social a", {
    y: 20,
    opacity: 0,
    stagger: 0.08,
    duration: 0.5,
    ease: "back.out(1.7)"
  }, "-=0.3");

// Animate footer menu columns one after another
document.querySelectorAll("footer .fm-wrap").forEach((menu) => {
  footerTl
    .from(menu.querySelector("h4"), {
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out"
    })
    .from(menu.querySelectorAll("li"), {
      y: 15,
      opacity: 0,
      stagger: 0.08,
      duration: 0.35,
      ease: "power2.out"
    }, "-=0.2");
});
