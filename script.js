console.log('js started');

import { createAnimatable, utils } from 'https://esm.sh/animejs';

const hero = document.querySelector('.hero');
const heroText = document.querySelector('.hero-text'); 

let bounds = hero.getBoundingClientRect();
const refreshBounds = () => (bounds = hero.getBoundingClientRect());

// small movement amount (pixels)
const maxMove = 10;

// Animatable: x/y here act like "default duration" for those properties (ms) :contentReference[oaicite:1]{index=1}
const animatableHero = createAnimatable(heroText, {
  x: 300,
  y: 300,
  ease: 'out(3)',
});

const onMouseMove = (e) => {
  const { width, height, left, top } = bounds;
  const hw = width / 2;
  const hh = height / 2;

  // delta from center of hero 
  const dx = e.clientX - left - hw;
  const dy = e.clientY - top - hh;

  // clamp to hero bounds 
  const clampedX = utils.clamp(dx, -hw, hw);
  const clampedY = utils.clamp(dy, -hh, hh);

  // convert from [-hw..hw] => [-1..1] then scale to a few pixels
  const x = (clampedX / hw) * maxMove;
  const y = (clampedY / hh) * maxMove;

  animatableHero.x(x);
  animatableHero.y(y);
};

const reset = () => {
  animatableHero.x(0);
  animatableHero.y(0);
};

// track mouse movement inside of hero
hero.addEventListener('mousemove', onMouseMove);
hero.addEventListener('mouseleave', reset);

// keeps bounds accurate to hero container
window.addEventListener('resize', refreshBounds);
window.addEventListener('scroll', refreshBounds, { passive: true });

var lineDrawing = anime({
  targets: '#lineDrawing .lines path',
  strokeDashoffset: [anime.setDashoffset, 0],
  easing: 'easeInOutSine',
  duration: 5000,
  delay: 1000,
  direction: 'alternate',
  loop: true
});