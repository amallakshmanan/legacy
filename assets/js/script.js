gsap.registerPlugin(ScrollTrigger);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

  // 1. Nav entrance
  gsap.from('.nav-wrap', {
    y: -30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2
  });

  // 2. Hero text stagger
  gsap.from(['.hero-wrap h1', '.hero-wrap p', '.hero-wrap .btn'], {
    y: 40, opacity: 0, duration: 1,
    ease: 'power3.out', stagger: 0.15, delay: 0.35
  });

  // 3. Screens slide in
  gsap.from('.screens', {
    opacity: 0, duration: 1, ease: 'power2.in', delay: 0.5
  });

  // 4. Floating screen cards
  gsap.to('.big > img', { y: -12, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.2 });
  gsap.to('.small',     { y: -8,  duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
  
  //gsap.to('.middle',    { y: -10, duration: 3,   ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 });

  // 5. Counter cards stagger in on scroll
  gsap.from('.counter li', {
    scrollTrigger: { trigger: '.counter', start: 'top 85%' },
    y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.2, delay: 0.2
  });

  // 6. Counter number roll-up
  ScrollTrigger.create({
    trigger: '.counter', start: 'top 85%', once: true,
    onEnter() {
      document.querySelectorAll('.counter-number[data-target]').forEach(el => {
        const end = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        gsap.fromTo({ val: 0 }, { val: end }, {
          duration: 2, ease: 'power2.out',
          onUpdate() { el.textContent = Math.round(this.targets()[0].val) + suffix; }
        });
      });
    }
  });

  // 7. Magnetic effect on .magnetic elements
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width/2) * 0.28, y: (e.clientY - r.top - r.height/2) * 0.28, duration: 0.4, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });

  // 8. Header shadow on scroll
  ScrollTrigger.create({
    start: 'top -10',
    onUpdate: self => {
      gsap.to('#siteHeader', { boxShadow: self.progress > 0 ? '0 4px 24px rgba(0,0,0,0.10)' : 'none', duration: 0.3 });
    }
  });
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

  // Left col: subtitle → h2 → p → btn → tagline, staggered up
  gsap.from([
    '#why-section .subtitle',
    '#why-section h2',
    '#why-section .why-content > div > p',
    '#why-section .why-content .btn',
    '#why-section .why-content > p'
  ], {
    scrollTrigger: { trigger: '#why-section', start: 'top 75%' },
    y: 36, opacity: 0, duration: 0.75,
    ease: 'power3.out', stagger: 0.13
  });

  // Grid items: fan in with stagger
  gsap.from('.why-item', {
    scrollTrigger: { trigger: '.why-grid', start: 'top 80%' },
    y: 50, opacity: 0, duration: 0.7,
    ease: 'power3.out', stagger: 0.13
  });

  // why-count number: slide up separately for a layered feel
  gsap.from('.why-count', {
    scrollTrigger: { trigger: '.why-grid', start: 'top 80%' },
    y: 16, opacity: 0, duration: 0.5,
    ease: 'power2.out', stagger: 0.13, delay: 0.2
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
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.28,
        duration: 0.4, ease: 'power2.out'
      });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    });
  });

  gsap.from(['.about-content h2', '.about-content p', '.about-content .subtitle'], {
    scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
    y: 50, opacity: 0, duration: 0.7,
    ease: 'power3.out', stagger: 0.13
  });

   gsap.from(['.about-img img'], {
    scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
    opacity: 0, duration: 0.8,
    ease: 'power2.in'
  });

  gsap.from(['.choose-section h2', '.choose-section .subtitle'], {
    scrollTrigger: { trigger: '.about-content', start: 'top 80%' },
    y: 50, opacity: 0, duration: 0.7,
    ease: 'power3.out', stagger: 0.13
  });

  gsap.from('.features-list li', {
    scrollTrigger: { trigger: '.features-list', start: 'top 85%' },
    y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.2, delay: 0.2
  });

  let horizontalSection = document.querySelector('.horizontal');

console.log(horizontalSection.scrollWidth);

gsap.to('.horizontal', {
  x: () => horizontalSection.scrollWidth * -1,
  xPercent: 100,
  scrollTrigger: {
    trigger: '.horizontal',
    start: 'center center',
    end: '+=3000px',
    pin: '#horizontal-scoll',
    scrub: true,
    invalidateOnRefresh: true
  }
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
    threshold: 0.4
  }
);

items.forEach((item) => observer.observe(item));



const loop = horizontalLoop(".marquee__part", {
  repeat: -1,
  paused: false,
});

/*
This helper function makes a group of elements animate along the x-axis in a seamless, responsive loop.

Features:
 - Uses xPercent so that even if the widths change (like if the window gets resized), it should still work in most cases.
 - When each item animates to the left or right enough, it will loop back to the other side
 - Optionally pass in a config object with values like "speed" (default: 1, which travels at roughly 100 pixels per second), paused (boolean),  repeat, reversed, and paddingRight.
 - The returned timeline will have the following methods added to it:
   - next() - animates to the next element using a timeline.tweenTo() which it returns. You can pass in a vars object to control duration, easing, etc.
   - previous() - animates to the previous element using a timeline.tweenTo() which it returns. You can pass in a vars object to control duration, easing, etc.
   - toIndex() - pass in a zero-based index value of the element that it should animate to, and optionally pass in a vars object to control duration, easing, etc. Always goes in the shortest direction
   - current() - returns the current index (if an animation is in-progress, it reflects the final index)
   - times - an Array of the times on the timeline where each element hits the "starting" spot. There's also a label added accordingly, so "label1" is when the 2nd element reaches the start.
 */
function horizontalLoop(items, config) {
  items = gsap.utils.toArray(items);
  config = config || {};
  let tl = gsap.timeline({repeat: config.repeat, paused: config.paused, defaults: {ease: "none"}, onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100)}),
    length = items.length,
    startX = items[0].offsetLeft,
    times = [],
    widths = [],
    xPercents = [],
    curIndex = 0,
    pixelsPerSecond = (config.speed || 1) * 100,
    snap = config.snap === false ? v => v : gsap.utils.snap(config.snap || 1), // some browsers shift by a pixel to accommodate flex layouts, so for example if width is 20% the first element's width might be 242px, and the next 243px, alternating back and forth. So we snap to 5 percentage points to make things look more natural
    totalWidth, curX, distanceToStart, distanceToLoop, item, i;
  gsap.set(items, { // convert "x" to "xPercent" to make things responsive, and populate the widths/xPercents Arrays to make lookups faster.
    xPercent: (i, el) => {
      let w = widths[i] = parseFloat(gsap.getProperty(el, "width", "px"));
      xPercents[i] = snap(parseFloat(gsap.getProperty(el, "x", "px")) / w * 100 + gsap.getProperty(el, "xPercent"));
      return xPercents[i];
    }
  });
  gsap.set(items, {x: 0});
  totalWidth = items[length-1].offsetLeft + xPercents[length-1] / 100 * widths[length-1] - startX + items[length-1].offsetWidth * gsap.getProperty(items[length-1], "scaleX") + (parseFloat(config.paddingRight) || 0);
  for (i = 0; i < length; i++) {
    item = items[i];
    curX = xPercents[i] / 100 * widths[i];
    distanceToStart = item.offsetLeft + curX - startX;
    distanceToLoop = distanceToStart + widths[i] * gsap.getProperty(item, "scaleX");
    tl.to(item, {xPercent: snap((curX - distanceToLoop) / widths[i] * 100), duration: distanceToLoop / pixelsPerSecond}, 0)
      .fromTo(item, {xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100)}, {xPercent: xPercents[i], duration: (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond, immediateRender: false}, distanceToLoop / pixelsPerSecond)
      .add("label" + i, distanceToStart / pixelsPerSecond);
    times[i] = distanceToStart / pixelsPerSecond;
  }
  function toIndex(index, vars) {
    vars = vars || {};
    (Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length); // always go in the shortest direction
    let newIndex = gsap.utils.wrap(0, length, index),
      time = times[newIndex];
    if (time > tl.time() !== index > curIndex) { // if we're wrapping the timeline's playhead, make the proper adjustments
      vars.modifiers = {time: gsap.utils.wrap(0, tl.duration())};
      time += tl.duration() * (index > curIndex ? 1 : -1);
    }
    curIndex = newIndex;
    vars.overwrite = true;
    return tl.tweenTo(time, vars);
  }
  tl.next = vars => toIndex(curIndex+1, vars);
  tl.previous = vars => toIndex(curIndex-1, vars);
  tl.current = () => curIndex;
  tl.toIndex = (index, vars) => toIndex(index, vars);
  tl.times = times;
  tl.progress(1, true).progress(0, true); // pre-render for performance
  if (config.reversed) {
    tl.vars.onReverseComplete();
    tl.reverse();
  }
  return tl;
}

