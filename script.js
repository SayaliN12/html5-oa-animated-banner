// Initialize GSAP Timeline
const tl = gsap.timeline({ repeat: -1 }); // Loops infinitely

// Set initial state
gsap.set(".slide", { opacity: 0 });
gsap.set(".slide-1", { opacity: 1 });

// Animation Sequence
tl
  // Frame 1 to 2
  .to(".slide-1", { opacity: 0, duration: 0.5, delay: 2.5 })
  .to(".slide-2", { opacity: 1, duration: 0.5 }, "<")
  .from(".slide-2 h1", { y: 10, opacity: 0, duration: 0.5 }, "-=0.2")

  // Frame 2 to 3
  .to(".slide-2", { opacity: 0, duration: 0.5, delay: 2.5 })
  .to(".slide-3", { opacity: 1, duration: 0.5 }, "<")
  .from(".slide-3 h1", { y: 10, opacity: 0, duration: 0.5 }, "-=0.2")

  // Frame 3 to 4
  .to(".slide-3", { opacity: 0, duration: 0.5, delay: 2.5 })
  .to(".slide-4", { opacity: 1, duration: 0.5 }, "<")
  .from(".slide-4 h1", { y: 10, opacity: 0, duration: 0.5 }, "-=0.2")

  // Frame 4 to 5
  .to(".slide-4", { opacity: 0, duration: 0.5, delay: 2.5 })
  .to(".slide-5", { opacity: 1, duration: 0.5 }, "<")
  .from(".slide-5 h1", { y: 10, opacity: 0, duration: 0.5 }, "-=0.2")
  .to(".register-btn", { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1 }) // Button pulse on last frame

  // Frame 5 back to 1
  .to(".slide-5", { opacity: 0, duration: 0.5, delay: 3 })
  .to(".slide-1", { opacity: 1, duration: 0.5 }, "<");