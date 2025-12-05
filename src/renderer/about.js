let t5 = gsap.timeline();

t5.from(".backgroundHeading", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});

t5.from(".paragraph", {
  x: 110,
  opacity: 0,
  duration: 2,
  stagger: 0.1,
});

let t6 = gsap.timeline();

t6.from(".core", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t6.from(".vision", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t6.from(".mission", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t6.from(".btn", {
  opacity: 0,
  duration: 1,
  stagger: 0.1,
});
