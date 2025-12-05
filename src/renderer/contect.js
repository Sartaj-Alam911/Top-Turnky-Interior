let t3 = gsap.timeline();
  
t3.from(".line1", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});

t3.from(".container2", {
  x: 110,
  opacity: 0,
  duration: 2,
  stagger: 0.1,
});

let t4 = gsap.timeline();
  
t4.from(".location", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t4.from(".hours", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t4.from(".chat", {
  x: 200,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
});
t4.from(".icon-image", {
  x: 200,
  opacity: 0,
  duration: 0.5,
  stagger: 0.5,
});

t4.from(".getheadingdetails", {
    y: 300,
    opacity: 0,
    duration: 0.25,
    stagger: 0.5,
  });


