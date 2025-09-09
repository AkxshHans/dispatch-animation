/* gsap.js — define page transitions and scroll effects
   Note: Replace values to exactly match the reference site's durations/easings/staggers.
*/
window.ADAI = window.ADAI || {};

(function(){
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  // Page transition in
  window.ADAI.pageIn = function(){
    const tl = gsap.timeline({defaults:{ease:"power2.out"}});
    tl.from("header.site-nav", {y:-40, autoAlpha:0, duration:0.6}, 0);
    tl.from("main section", {y:20, autoAlpha:0, stagger:0.06, duration:0.7}, 0.05);
  };

  // Hero elements subtle lift
  gsap.utils.toArray(".hero .title, .hero .lead, .hero .cta-row").forEach((el,i)=>{
    gsap.from(el, {
      y: 18, autoAlpha: 0, duration: 0.8, delay: 0.12 + i*0.05, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  // Cards reveal
  gsap.utils.toArray(".card").forEach((card,i)=>{
    gsap.from(card, {
      y: 24, autoAlpha: 0, duration: 0.6, ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 90%" }
    });
  });

  // Optional: marquee loop using GSAP (replace with exact behavior)
  function marquee(){
    const tracks = document.querySelectorAll(".marquee-track");
    tracks.forEach((track)=>{
      const w = track.scrollWidth;
      gsap.fromTo(track, {x:0}, {
        x: -w, repeat: -1, ease: "none", duration: 24,
        onRepeat(){ gsap.set(track, {x:0}); }
      });
    });
  }
  marquee();
})();
