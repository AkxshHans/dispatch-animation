/* app.js — SPA router + content + accessibility + lazy behaviors */
(function(){
  const app = document.getElementById('app');
  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  // Simple client-side routes. Replace section content to match reference structure exactly.
  const routes = {
    "/": homeView,
    "/features": featuresView,
    "/pricing": pricingView,
    "/about": aboutView,
    "/contact": contactView,
  };

  function setActiveNav(path){
    document.querySelectorAll('nav a[data-link]').forEach(a=>{
      const href = a.getAttribute('href');
      a.classList.toggle('active', href === path);
    });
  }

  function navigate(path){
    const view = routes[path] || routes["/"];
    history.pushState({}, "", path);
    app.innerHTML = "";
    app.appendChild(view());
    setActiveNav(path);
    window.scrollTo({top:0, behavior:"instant"});
    // Fire GSAP page transition
    if (window.ADAI && ADAI.pageIn) ADAI.pageIn();
  }

  // Intercept clicks
  document.addEventListener('click', (e)=>{
    const link = e.target.closest('a[data-link]');
    if(!link) return;
    const href = link.getAttribute('href');
    if (href.startsWith('http')) return; // external
    e.preventDefault();
    navigate(href);
  });

  window.addEventListener('popstate', ()=>{
    const path = location.pathname;
    app.innerHTML = "";
    const view = routes[path] || routes["/"];
    app.appendChild(view());
    setActiveNav(path);
  });

  // Views — mirror the reference site's section structure & class names as needed
  function homeView(){
    const el = document.createElement('div');
    el.innerHTML = `
      <section class="hero container">
        <div>
          <div class="eyebrow">AI Dispatch Platform • <span aria-hidden="true">•</span> Trusted by Fleets</div>
          <h1 class="title">Automate Loads. Plan Smarter. Run 24/7.</h1>
          <p class="lead">AutoDispatchAI replaces manual dispatch with autonomous load planning, smart negotiations, and real-time updates — all in a sleek, lightning-fast interface.</p>
          <div class="cta-row">
            <a class="btn primary" href="/contact" data-link aria-label="Start your 7-day free trial">Start Free Trial</a>
            <a class="btn" href="/features" data-link>Explore Features</a>
          </div>
        </div>
      </section>

      <section class="marquee" aria-label="Partner brands">
        <div class="container">
          <div class="marquee-track" id="brandTrack" role="list">
            ${["Samsara","Motive","Project44","MercuryGate","DAT","TruckStop","FourKites","ExoFreight"].map(n=>`
              <div role="listitem" class="small">${n}</div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="features container">
        <div class="grid">
          ${featureCard("Autonomous Load Hunt","Finds loads before trucks arrive using rules + AI, then drafts smart replies automatically.")}
          ${featureCard("Live Fleet Brain","Pinned, scroll-driven story sections show KPIs, ETAs, and exceptions for your entire fleet.")}
          ${featureCard("Broker-Ready Emails","GSAP-powered reveals for polished, professional emails sent right from the app.")}
          ${featureCard("One-Click Dispatch","Assign, eSign, and update drivers with synchronized TMS + telematics.")}
          ${featureCard("AI Negotiation","Trains on your lanes and margins, then counters in your brand voice.")}
          ${featureCard("Compliance, Handled","eManifests, temperature logs, and documents managed automatically.")}
        </div>
      </section>
    `;
    return el;
  }

  function featuresView(){
    const el = document.createElement('section');
    el.className = 'features container';
    el.innerHTML = `
      <h2>Everything you need to automate dispatch</h2>
      <p class="small">Exact layout, spacing, and interactions mirror the reference. Replace only brand words.</p>
      <div class="grid" style="margin-top:20px">
        ${featureCard("Rules + AI = Control","Your rules first, AI second. Keep margins and safety tight.")}
        ${featureCard("Real-time Telemetry","Integrates with Samsara/Motive for live tracking and diagnostics.")}
        ${featureCard("Smart Scheduling","GSAP scroll-storytelling for trucks, loads, and exceptions.")}
      </div>
    `;
    return el;
  }

  function pricingView(){
    const el = document.createElement('section');
    el.className = 'pricing container';
    el.innerHTML = `
      <h2>Pricing</h2>
      <div class="tiers" style="margin-top: 18px">
        ${tier("Starter","$0","For small teams getting started",["1 dispatcher","Up to 3 trucks","Basic email replies"], "Get Started")}
        ${tier("Growth","$199","Best for scaling fleets",["Unlimited dispatchers","Up to 25 trucks","AI negotiation + automations"], "Try Growth")}
        ${tier("Fleet","Custom","For 25+ trucks",["SLA + onboarding","API + SSO","Dedicated success"], "Contact Sales")}
      </div>
    `;
    return el;
  }

  function aboutView(){
    const el = document.createElement('section');
    el.className = 'about container';
    el.innerHTML = `
      <h2>About AutoDispatchAI</h2>
      <p>Built by dispatchers and engineers. We obsess over speed, clarity, and zero-friction operations.</p>
    `;
    return el;
  }

  function contactView(){
    const el = document.createElement('section');
    el.className = 'contact container';
    el.innerHTML = `
      <h2>Contact</h2>
      <form class="form" action="#" method="post" onsubmit="event.preventDefault(); alert('Submitted!')">
        <label>
          <span class="visually-hidden">Name</span>
          <input class="input" name="name" placeholder="Your name" autocomplete="name" required />
        </label>
        <label>
          <span class="visually-hidden">Email</span>
          <input class="input" type="email" name="email" placeholder="you@example.com" autocomplete="email" required />
        </label>
        <label>
          <span class="visually-hidden">Message</span>
          <textarea class="input" rows="5" name="message" placeholder="Tell us about your fleet…"></textarea>
        </label>
        <button class="btn primary" type="submit">Send</button>
      </form>
    `;
    return el;
  }

  function featureCard(title, body){
    return `<article class="card" role="article">
      <h3>${title}</h3>
      <p>${body}</p>
    </article>`;
  }

  function tier(name, price, blurb, features, cta){
    const items = features.map(f=>`<li><span aria-hidden="true">✓</span> ${f}</li>`).join("");
    return `<div class="tier" role="region" aria-label="${name} plan">
      <h3>${name}</h3>
      <div class="price">${price}</div>
      <p class="small">${blurb}</p>
      <ul>${items}</ul>
      <a href="/contact" data-link class="btn primary">${cta}</a>
    </div>`;
  }

  // Initial render
  navigate(location.pathname);

  // Accessibility: focus main on route change
  if ('navigation' in window){
    // Already handled by navigate()
  }

  // Marquee animation (will be replaced by GSAP timeline in gsap.js for exact parity if needed)
  const trackInit = ()=>{
    const track = document.getElementById('brandTrack');
    if(!track) return;
    const clone = track.cloneNode(true);
    clone.id = "brandTrackClone";
    track.parentElement.appendChild(clone);
  };
  trackInit();
})();
