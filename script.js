document.addEventListener('DOMContentLoaded', () => {

  const DEFAULTS = {
    hero: {
      badge: "Premier Construction Group",
      title_line1: "Building",
      title_line2: "Strength.",
      title_line3: "Creating Futures.",
      subtitle: "Experts in PEB Sheds, Industrial Warehouses, Commercial Showrooms & Luxury Homes. Excellence delivered since 1995.",
      bg: "assets/images/hero-bg.png"
    },
    about: {
      title: "Building India's Infrastructure Since 1995",
      body: "Boppana Srinivas Contractor is a multi-sector construction powerhouse. From massive industrial PEB complexes to high-end luxury residences, we engineer every structure with uncompromising quality, cutting-edge materials, and a relentless focus on deadline excellence.",
      bg: "assets/images/parallax-bg.png",
      stats: [
        { value: "25+", label: "Years Experience" },
        { value: "500+", label: "Projects Done" },
        { value: "12", label: "States Covered" }
      ]
    },
    services: [
      { icon: "fas fa-industry", title: "PEB Sheds", desc: "Pre-engineered steel structures for maximum span & industrial efficiency.", img: "assets/images/peb-shed.png" },
      { icon: "fas fa-warehouse", title: "Warehouses", desc: "High-capacity logistics infrastructure with optimized structural design.", img: "assets/images/warehouse.png" },
      { icon: "fas fa-home", title: "Luxury Homes", desc: "Bespoke residential masterpieces crafted for refined modern living.", img: "assets/images/luxury-home.png" },
      { icon: "fas fa-store", title: "Showrooms", desc: "Premium commercial spaces engineered for powerful brand impressions.", img: "assets/images/showroom.png" }
    ],
    quote: {
      text: "Every Structure. A Legacy.",
      bg: "assets/images/parallax-bg.png"
    },
    projects: [
      { tag: "Hyderabad · 2023", title: "Industrial Mega Complex", desc: "200,000 sq ft PEB installation completed 3 months ahead of schedule for a multinational logistics group.", img: "assets/images/peb-shed.png" },
      { tag: "Vijayawada · 2022", title: "Skyline Corporate Tower", desc: "14-floor commercial hub — full turnkey scope including structural, MEP, glazing, interiors and landscaping.", img: "assets/images/hero-bg.png" },
      { tag: "Vizag · 2023", title: "Coastal Luxury Villa", desc: "5000 sq ft seafront private residence. Infinity pool, smart home automation, and custom marble finishes.", img: "assets/images/luxury-home.png" }
    ],
    contact_bg: "assets/images/parallax-bg.png",
    contact: {
      phone: "+91 00000 00000",
      whatsapp: "910000000000",
      email: "info@boppanaconstructions.com",
      address: "Boppana House, Hyderabad, Telangana",
      web3key: ""
    }
  };

  let D = JSON.parse(localStorage.getItem('bs_site_data')) || DEFAULTS;

  // --- RENDER ENGINE ---
  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    app.innerHTML = `
            <!-- HERO -->
            <section id="home" class="px-section" style="min-height:100vh; display:flex; align-items:center; padding:10rem 5rem;">
                <img src="${D.hero.bg}" class="px-bg" data-speed="0.2" onerror="this.src='assets/images/hero-bg.png'">
                <div class="px-overlay" style="background:linear-gradient(to right, #050507 30%, transparent 100%)"></div>
                <div class="container" style="position:relative; z-index:10;">
                    <div class="hero-badge reveal"><i class="fas fa-certificate"></i> ${D.hero.badge}</div>
                    <h1 class="hero-h1 reveal" style="transition-delay:0.2s">
                        ${D.hero.title_line1} <span>${D.hero.title_line2}</span> ${D.hero.title_line3}
                    </h1>
                    <p class="hero-p reveal" style="transition-delay:0.4s">${D.hero.subtitle}</p>
                    <div class="reveal" style="display:flex; gap:1.5rem; transition-delay:0.6s">
                        <a href="#projects" class="btn btn-primary">Our Portfolio</a>
                        <a href="#contact" class="btn btn-outline">Consult Experts</a>
                    </div>
                </div>
            </section>

            <!-- ABOUT -->
            <section id="about" class="px-section" style="padding:15rem 0; background:#08080a;">
                <div class="container px-wrap" style="max-width:1400px; margin:0 auto; padding:0 5rem; display:grid; grid-template-columns:1fr 1fr; gap:8rem; align-items:center;">
                    <div class="reveal">
                        <div style="font-size:0.8rem; font-weight:800; color:var(--primary); letter-spacing:4px; text-transform:uppercase; margin-bottom:2rem;">The Legacy</div>
                        <h2 style="font-size:4rem; font-weight:900; letter-spacing:-2px; line-height:1.1; margin-bottom:3rem;">${D.about.title}</h2>
                        <p style="font-size:1.2rem; color:var(--text-muted); line-height:2; margin-bottom:4rem;">${D.about.body}</p>
                        <div style="display:flex; gap:4rem;">
                            ${D.about.stats.map(s => `
                                <div>
                                    <div style="font-size:3rem; font-weight:900; color:#fff;">${s.value}</div>
                                    <div style="font-size:0.75rem; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:2px; margin-top:0.5rem;">${s.label}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="reveal" style="position:relative; transition-delay:0.3s">
                        <div style="position:absolute; inset:-20px; border:1px solid var(--primary); border-radius:30px; z-index:-1; opacity:0.3;"></div>
                        <img src="${D.about.bg}" style="width:100%; border-radius:24px; box-shadow:0 30px 100px rgba(0,0,0,0.5);" onerror="this.src='assets/images/hero-bg.png'">
                    </div>
                </div>
            </section>

            <!-- SERVICES -->
            <section id="services" style="padding:12rem 5rem; background:#050507;">
                <div class="container" style="max-width:1500px; margin:0 auto;">
                    <div style="text-align:center; margin-bottom:8rem;">
                        <div style="font-size:0.8rem; font-weight:800; color:var(--primary); letter-spacing:4px; text-transform:uppercase; margin-bottom:1.5rem;">Core Competencies</div>
                        <h2 style="font-size:4.5rem; font-weight:900; letter-spacing:-2px;">Industry <span>Solutions</span></h2>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:2.5rem;">
                        ${D.services.map((s, i) => `
                            <div class="reveal" style="transition-delay:${i * 0.1}s; background:rgba(255,255,255,0.02); border:1px solid var(--border); border-radius:24px; padding:3.5rem; transition:0.4s var(--curve); cursor:pointer;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border)'">
                                <div style="width:70px; height:70px; background:rgba(255,107,0,0.1); border-radius:18px; display:flex; align-items:center; justify-content:center; margin-bottom:2.5rem;">
                                    <i class="${s.icon}" style="font-size:1.8rem; color:var(--primary);"></i>
                                </div>
                                <h3 style="font-size:1.8rem; font-weight:800; margin-bottom:1.5rem;">${s.title}</h3>
                                <p style="color:var(--text-muted); line-height:1.8; font-size:1rem;">${s.desc}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- QUOTE BANNER -->
            <section class="px-section" style="padding:20rem 0; text-align:center;">
                <img src="${D.quote.bg}" class="px-bg" data-speed="0.4" onerror="this.src='assets/images/parallax-bg.png'">
                <div class="px-overlay" style="background:rgba(5,5,7,0.7)"></div>
                <div class="container reveal">
                    <h2 style="font-size:clamp(3rem, 7vw, 6rem); font-weight:900; letter-spacing:-3px; line-height:1; max-width:1000px; margin:0 auto;">${D.quote.text}</h2>
                </div>
            </section>

            <!-- PROJECTS -->
            <section id="projects" style="padding:12rem 5rem; background:#050507;">
                <div class="container" style="max-width:1500px; margin:0 auto;">
                    <div style="text-align:center; margin-bottom:8rem;">
                        <div style="font-size:0.8rem; font-weight:800; color:var(--primary); letter-spacing:4px; text-transform:uppercase; margin-bottom:1.5rem;">Built Excellence</div>
                        <h2 style="font-size:4.5rem; font-weight:900; letter-spacing:-2px;">Featured <span>Portfolio</span></h2>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(400px, 1fr)); gap:3rem;">
                        ${D.projects.map((p, i) => `
                            <div class="reveal" style="transition-delay:${i * 0.15}s; cursor:pointer;" onclick="openModal(${i})">
                                <div style="height:500px; border-radius:24px; overflow:hidden; position:relative; margin-bottom:2rem; border:1px solid var(--border);">
                                    <img src="${p.img}" style="width:100%; height:100%; object-fit:cover; transition:transform 1s var(--curve);" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1.0)'" onerror="this.src='assets/images/hero-bg.png'">
                                    <div style="position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.8), transparent 50%);"></div>
                                    <div style="position:absolute; bottom:2.5rem; left:2.5rem;">
                                        <div style="font-size:0.7rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:3px; margin-bottom:0.8rem;">${p.tag}</div>
                                        <h3 style="font-size:1.8rem; font-weight:900; letter-spacing:-1px;">${p.title}</h3>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- CONTACT -->
            <section id="contact" class="px-section" style="padding:15rem 0;">
                <img src="${D.contact_bg}" class="px-bg" data-speed="0.2" onerror="this.src='assets/images/parallax-bg.png'">
                <div class="px-overlay" style="background:rgba(5,5,7,0.92); backdrop-filter:blur(5px);"></div>
                <div class="container" style="max-width:1500px; margin:0 auto; padding:0 5rem; display:grid; grid-template-columns:1fr 1.2fr; gap:8rem;">
                    <div class="reveal">
                        <div style="font-size:0.8rem; font-weight:800; color:var(--primary); letter-spacing:4px; text-transform:uppercase; margin-bottom:2rem;">Get in Touch</div>
                        <h2 style="font-size:4.5rem; font-weight:900; letter-spacing:-2px; line-height:1; margin-bottom:3.5rem;">Start Your <span>Legacy.</span></h2>
                        <div style="display:flex; flex-direction:column; gap:2.5rem;">
                            <div style="display:flex; gap:1.5rem; align-items:center;">
                                <div style="width:60px; height:60px; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; color:var(--primary);"><i class="fas fa-phone-alt"></i></div>
                                <div><p style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:0.4rem;">Hotline</p><p style="font-size:1.4rem; font-weight:700;">${D.contact.phone}</p></div>
                            </div>
                            <div style="display:flex; gap:1.5rem; align-items:center;">
                                <div style="width:60px; height:60px; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; color:var(--primary);"><i class="fas fa-envelope-open-text"></i></div>
                                <div><p style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:0.4rem;">Official Inquiries</p><p style="font-size:1.4rem; font-weight:700;">${D.contact.email}</p></div>
                            </div>
                            <div style="display:flex; gap:1.5rem; align-items:center;">
                                <div style="width:60px; height:60px; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; color:var(--primary);"><i class="fas fa-map-marked-alt"></i></div>
                                <div><p style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:0.4rem;">Headquarters</p><p style="font-size:1.2rem; font-weight:700; max-width:300px;">${D.contact.address}</p></div>
                            </div>
                        </div>
                    </div>
                    <form id="inqForm" class="reveal" style="transition-delay:0.2s; background:rgba(255,255,255,0.02); border:1px solid var(--border); padding:5rem; border-radius:32px; backdrop-filter:blur(20px);">
                        <div class="two-col" style="display:grid; grid-template-columns:1fr 1fr; gap:2rem; margin-bottom:2rem;">
                            <div class="fg"><label style="display:block; font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:1rem;">Your Name</label><input class="inp" type="text" name="name" required style="width:100%; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:12px; padding:1.2rem; color:#fff;"></div>
                            <div class="fg"><label style="display:block; font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:1rem;">Phone Number</label><input class="inp" type="text" name="phone" required style="width:100%; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:12px; padding:1.2rem; color:#fff;"></div>
                        </div>
                        <div class="fg" style="margin-bottom:2.5rem;"><label style="display:block; font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:1rem;">Project Inquiry</label><select name="type" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:12px; padding:1.2rem; color:#fff;"><option>PEB Shed Construction</option><option>Warehouse Infrastructure</option><option>Luxury Home Build</option><option>Commercial Space</option></select></div>
                        <div class="fg" style="margin-bottom:3.5rem;"><label style="display:block; font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; margin-bottom:1rem;">Detailed Message</label><textarea name="message" required style="width:100%; background:rgba(255,255,255,0.03); border:1px solid var(--border); border-radius:12px; padding:1.2rem; color:#fff;" rows="5"></textarea></div>
                        <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">Submit Requirements</button>
                    </form>
                </div>
            </section>
        `;

    renderFooter();
    initObserver();
    collectParallax();
    initForm();
  }

  function renderFooter() {
    const ft = document.getElementById('footer');
    if (!ft) return;
    ft.innerHTML = `
            <div style="padding:8rem 5rem; background:#030304; border-top:1px solid var(--border);">
                <div class="container" style="max-width:1500px; margin:0 auto; display:flex; justify-content:space-between; align-items:center;">
                    <a href="#" class="logo">BOPPANA <span>S.</span></a>
                    <div style="color:var(--text-muted); font-size:0.85rem; letter-spacing:1px;">&copy; 2024 Boppana Srinivas Contractor. All Rights Reserved.</div>
                    <div style="display:flex; gap:2rem;">
                        <a href="https://wa.me/${D.contact.whatsapp}" class="wa-float" style="position:static; width:50px; height:50px; font-size:1.5rem;"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
        `;
  }

  // --- INTERACTIVITY ---
  let pxItems = [];
  function collectParallax() {
    pxItems = [];
    document.querySelectorAll('.px-bg').forEach(el => {
      pxItems.push({ el, speed: parseFloat(el.dataset.speed) || 0.3 });
    });
  }

  let pxTicking = false;
  function runParallax() {
    const sy = window.scrollY;
    pxItems.forEach(({ el, speed }) => {
      const parent = el.closest('.px-section');
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = (sy - (rect.top + sy)) * speed;
      el.style.transform = `translate3d(0,${offset}px,0)`;
    });
  }

  window.addEventListener('scroll', () => {
    if (!pxTicking) {
      requestAnimationFrame(() => { runParallax(); pxTicking = false; });
      pxTicking = true;
    }
    document.getElementById('main-nav')?.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  function initObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  function initForm() {
    const f = document.getElementById('inqForm');
    if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(f);
      const data = Object.fromEntries(fd);
      data.date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

      const iqs = JSON.parse(localStorage.getItem('bs_inquiries') || '[]');
      iqs.unshift(data);
      localStorage.setItem('bs_inquiries', JSON.stringify(iqs));

      // Email Integration
      if (D.contact.web3key) {
        const mailData = { ...data, access_key: D.contact.web3key };
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mailData)
        });
      }

      // WhatsApp Redirect
      const msg = `New Inquiry from ${data.name} for ${data.type}. Message: ${data.message}`;
      window.open(`https://wa.me/${D.contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');

      alert('Your inquiry has been submitted successfully.');
      f.reset();
    });
  }

  window.openModal = function (i) {
    const p = D.projects[i];
    const m = document.getElementById('proj-modal');
    if (!m) return;
    m.querySelector('h2').textContent = p.title;
    m.querySelector('p').textContent = p.desc;
    m.querySelector('img').src = p.img;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  window.closeModal = function () {
    document.getElementById('proj-modal')?.classList.remove('open');
    document.body.style.overflow = 'auto';
  }

  // MOUSE FOLLOW SPOTLIGHT
  const lamp = document.querySelector(".lamp-light");
  if (lamp) {
    document.addEventListener("mousemove", e => {
      lamp.style.left = e.clientX + "px";
      lamp.style.top = e.clientY + "px";
    });
  }

  render();
});
