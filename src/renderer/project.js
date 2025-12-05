let t9 = gsap.timeline();

t9.from(".line1", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t9.from(".container2", {
    x: 200,
    opacity: 0,
    duration: 1,
    stagger: 0.5,
  });
