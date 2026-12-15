/* Tekzow — shared layout + animations */
(function () {
  const page = document.body.dataset.page || "";
  const PHONE = "+91 98765 43210";

  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About", href: "about.html" },
    { id: "services", label: "Services", href: "services.html", sub: [
      ["monitor", "Web Development", "services.html#web"],
      ["code-xml", "Custom Applications", "services.html#apps"],
      ["megaphone", "Digital Marketing & SEO", "services.html#marketing"],
      ["cpu", "AI & Automation", "services.html#ai"],
      ["shopping-cart", "E-commerce Solutions", "services.html#ecommerce"],
      ["settings", "Business Automation", "services.html#automation"],
    ] },
    { id: "solutions", label: "Solutions", href: "b2b-solutions.html", sub: [
      ["handshake", "B2B Solutions", "b2b-solutions.html"],
      ["users", "Team Augmentation", "b2b-solutions.html#team"],
      ["tag", "White-Label Solutions", "b2b-solutions.html#whitelabel"],
    ] },
    { id: "education", label: "Education", href: "teklms.html", sub: [
      ["graduation-cap", "TekLMS", "teklms.html"],
      ["bot", "STEMHub", "stemhub.html"],
    ] },
    { id: "career", label: "Career", href: "careers.html" },
    { id: "resources", label: "Resources", href: "blog.html", sub: [
      ["newspaper", "Blog & Insights", "blog.html"],
      ["mail", "Contact Us", "contact.html"],
    ] },
  ];

  const SOCIAL = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.6h.06c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.79 2.66 4.79 6.12v6.33h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.6 12z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.5h3.4l-7.4 8.4 8.7 11.6h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.5h7l4.8 6.4zm-1.2 18h1.9L7.1 4.4H5.1z"/></svg>',
  };
  window.TEKZOW_SOCIAL = SOCIAL;
  const socialHTML = () => Object.entries(SOCIAL).map(([k, s]) => `<a href="#" aria-label="${k}">${s}</a>`).join("");

  /* ---------- Header ---------- */
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container nav">
      <a href="index.html" class="logo" aria-label="Tekzow home"><img src="assets/img/logo.png" alt="Tekzow"></a>
      <ul class="menu" id="menu">
        ${NAV.map((n) => `
          <li>
            <a href="${n.href}" class="${n.id === page ? "active" : ""}">${n.label}${n.sub ? '<i data-lucide="chevron-down"></i>' : ""}</a>
            ${n.sub ? `<ul class="dropdown">${n.sub.map(([ic, l, h]) => `<li><a href="${h}"><i data-lucide="${ic}"></i>${l}</a></li>`).join("")}</ul>` : ""}
          </li>`).join("")}
        <li class="mobile-cta"><a href="contact.html" class="btn btn-primary">Get a Quote <i data-lucide="arrow-right"></i></a></li>
      </ul>
      <div class="nav-cta">
        <a class="phone" href="tel:${PHONE.replace(/\s/g, "")}"><i data-lucide="phone"></i>${PHONE}</a>
        <a href="contact.html" class="btn btn-primary btn-sm">Get a Quote <i data-lucide="arrow-right"></i></a>
      </div>
      <button class="burger" aria-label="Open menu"><i data-lucide="menu"></i></button>
    </div>`;
  document.body.prepend(header);

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container foot">
      <div>
        <a href="index.html" class="logo-chip"><img src="assets/img/logo.png" alt="Tekzow"></a>
        <p>A Bengaluru-based technology company building digital solutions, products and skills for a better tomorrow.</p>
        <div class="socials">${socialHTML()}</div>
      </div>
      <div><h5>Company</h5><ul>
        <li><a href="about.html">About Us</a></li><li><a href="careers.html">Careers</a></li>
        <li><a href="blog.html">Blog</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h5>Services</h5><ul>
        <li><a href="services.html#web">Web Development</a></li><li><a href="services.html#apps">Custom Applications</a></li>
        <li><a href="services.html#marketing">Digital Marketing</a></li><li><a href="services.html#ai">AI & Automation</a></li></ul></div>
      <div><h5>Get in Touch</h5><ul>
        <li><a href="tel:+919876543210">${PHONE}</a></li><li><a href="mailto:hello@tekzow.com">hello@tekzow.com</a></li>
        <li>Bengaluru, Karnataka, India</li><li>Mon – Sat, 10:00 AM – 7:00 PM</li></ul></div>
    </div>
    <div class="container foot-bottom"><span>© ${new Date().getFullYear()} Tekzow. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div>`;
  document.body.append(footer);

  const top = document.createElement("button");
  top.className = "to-top"; top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<i data-lucide="arrow-up"></i>';
  top.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(top);

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = '<i data-lucide="circle-check"></i><span></span>';
  document.body.append(toast);
  window.tekToast = (msg) => {
    toast.querySelector("span").textContent = msg;
    toast.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove("on"), 3500);
  };

  document.querySelectorAll("[data-social]").forEach((el) => (el.innerHTML = socialHTML()));

  /* ---------- Icons ---------- */
  if (window.lucide) lucide.createIcons();

  /* ---------- Header behaviour ---------- */
  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 10);
    top.classList.toggle("on", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const menu = header.querySelector("#menu");
  const burger = header.querySelector(".burger");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
    document.body.style.overflow = open ? "hidden" : "";
    if (window.lucide) lucide.createIcons();
  });
  menu.querySelectorAll(":scope > li").forEach((li) => {
    const a = li.querySelector(":scope > a");
    if (!li.querySelector(".dropdown")) return;
    a.addEventListener("click", (e) => {
      if (innerWidth <= 960) { e.preventDefault(); li.classList.toggle("open"); }
    });
  });

  /* ---------- Scroll reveal (auto-stagger children of [data-stagger]) ---------- */
  document.querySelectorAll("[data-stagger]").forEach((wrap) => {
    [...wrap.children].forEach((c, i) => {
      c.classList.add("reveal");
      c.style.setProperty("--d", `${i * 0.08}s`);
    });
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal, .reveal-zoom").forEach((el) => io.observe(el));

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach((el) => { el.textContent = "0" + (el.dataset.suffix || ""); cio.observe(el); });

  /* ---------- Typing code lines ---------- */
  document.querySelectorAll(".code-line").forEach((l, i) => (l.style.animationDelay = `${0.6 + i * 0.18}s`));

  /* ---------- Filter tabs (careers / blog) ---------- */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const target = document.querySelector(group.dataset.filterGroup);
    group.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        group.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const f = tab.dataset.filter;
        target.querySelectorAll("[data-cat]").forEach((item) => {
          const show = f === "all" || item.dataset.cat === f;
          item.classList.toggle("hide", !show);
          item.classList.remove("show"); void item.offsetWidth;
          if (show) item.classList.add("show");
        });
        const more = document.querySelector("[data-more]");
        if (more) more.style.display = "none";
      });
    });
  });

  /* ---------- Load more ---------- */
  document.querySelectorAll("[data-more]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(btn.dataset.more).forEach((p) => { p.classList.remove("hide"); p.classList.add("show"); });
      btn.style.display = "none";
    });
  });

  /* ---------- Forms ---------- */
  document.querySelectorAll("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((inp) => {
        const f = inp.closest(".field");
        const bad = !inp.value.trim() || (inp.type === "email" && !/^\S+@\S+\.\S+$/.test(inp.value));
        f.classList.toggle("err", bad);
        if (bad) ok = false;
      });
      if (!ok) return;
      form.reset();
      tekToast(form.dataset.success || "Thanks! We'll get back to you shortly.");
    });
    form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("err"));
  });

  /* ---------- Tilt on hero art ---------- */
  document.querySelectorAll(".hero").forEach((hero) => {
    const art = hero.querySelector(".hero-art > *");
    if (!art || matchMedia("(hover: none)").matches) return;
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      art.style.transform = `translate(${x * 14}px, ${y * 10}px)`;
    });
    hero.addEventListener("mouseleave", () => (art.style.transform = ""));
    art.style.transition = "transform .6s cubic-bezier(.22,.9,.3,1)";
  });
})();
