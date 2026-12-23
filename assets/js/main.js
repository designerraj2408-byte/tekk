/* Tekzow — shared layout + animations */
(function () {
  const page = document.body.dataset.page || "";
  const brand = { academy: 1, stemhub: 1 }[document.body.dataset.page] ? document.body.dataset.page : "";
  const lite = document.body.classList.contains("lite");

  /* Contact details and links used across the site */
  const PHONE = "+91 93458 95217";
  const EMAIL = "contactus@tekzow.com";
  const ACADEMY = "https://www.tekzowacademy.com/";
  const STEMHUB = "https://www.tekzowstemhub.com/";
  const LINKS = {
    linkedin: "https://www.linkedin.com/company/tekzow/",
    instagram: brand === "academy" ? "https://www.instagram.com/tekzowacademy" : "https://www.instagram.com/tekzow_official",
    facebook: brand === "academy" ? "https://www.facebook.com/share/12BVw9AMDCy/" : "https://www.facebook.com/p/Tekzow-61558996324847/",
    x: "https://x.com/Tekzow_official",
  };
  window.TEKZOW = { email: EMAIL, phone: PHONE };

  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About", href: "about.html" },
    { id: "services", label: "Services", href: "services.html", sub: [
      ["monitor", "Web Development", "web-development.html"],
      ["code-xml", "Custom Applications", "custom-application-development.html"],
      ["megaphone", "Digital Marketing & SEO", "digital-marketing-seo.html"],
      ["cpu", "AI & Automation", "ai-automation.html"],
      ["shopping-cart", "E-commerce Solutions", "ecommerce-solutions.html"],
      ["settings", "Business Automation", "business-automation.html"],
    ] },
    { id: "solutions", label: "Solutions", href: "b2b-solutions.html", sub: [
      ["handshake", "B2B Solutions", "b2b-solutions.html"],
      ["users", "Team Augmentation", "team-augmentation.html"],
      ["tag", "White-Label Solutions", "white-label-solutions.html"],
    ] },
    { id: "education", label: "Education", href: "education.html", sub: [
      ["book-open", "Our Education", "education.html"],
      ["graduation-cap", "Tekzow Academy", "tekzow-academy.html"],
      ["bot", "Tekzow StemHub", "stemhub.html"],
      ["external-link", "Academy Website", ACADEMY],
      ["external-link", "StemHub Website", STEMHUB],
    ] },
    { id: "career", label: "Career", href: "careers.html" },
    { id: "resources", label: "Resources", href: "blog.html", sub: [
      ["newspaper", "Blog & Insights", "blog.html"],
      ["calendar-check", "Book a Call", "contact.html#book"],
      ["mail", "Contact Us", "contact.html"],
    ] },
  ];

  /* Tekzow Academy and StemHub pages have their own logo and menu */
  const BRANDS = {
    academy: { name: "Tekzow Academy", logo: "assets/img/logo-academy.png", href: "tekzow-academy.html", cta: "Enroll Now", nav: [
      { id: "academy", label: "Home", href: "tekzow-academy.html" },
      { label: "Courses", href: "#courses", sub: [["graduation-cap", "All Courses", "#courses"], ["external-link", "Academy Website", ACADEMY]] },
      { label: "Programs", href: "education.html", sub: [["book-open", "Our Education", "education.html"], ["bot", "Tekzow StemHub", "stemhub.html"]] },
      { label: "About", href: "#about" },
      { label: "Career", href: "careers.html" },
      { label: "Tekzow.com", href: "index.html" },
    ] },
    stemhub: { name: "Tekzow StemHub", logo: "assets/img/logo-stemhub.png", href: "stemhub.html", cta: "Enquire Now", nav: [
      { id: "stemhub", label: "Home", href: "stemhub.html" },
      { label: "Programs", href: "#programs", sub: [["cpu", "STEM Programs", "#programs"], ["external-link", "StemHub Website", STEMHUB]] },
      { label: "Schools", href: "#schools" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "contact.html" },
      { label: "Tekzow.com", href: "index.html" },
    ] },
  };
  const B = BRANDS[brand] || { name: "Tekzow", logo: "assets/img/logo-color.png", href: "index.html", cta: "Get a Quote", nav: NAV };
  const ctaHref = brand ? "contact.html#message" : lite ? "contact.html#quote" : "contact.html";
  const out = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : "");

  const SOCIAL = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.6h.06c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.79 2.66 4.79 6.12v6.33h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 22v-8.200h2.800l.5-3.400H14V8.200c0-1 .4-1.800 1.900-1.800h1.500v-3C17 3.300 16 3.200 15 3.200c-2.700 0-4.500 1.700-4.500 4.600v2.600H7.500v3.400h3V22z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.5h3.4l-7.4 8.4 8.7 11.6h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.5h7l4.8 6.4zm-1.2 18h1.9L7.1 4.4H5.1z"/></svg>',
  };
  window.TEKZOW_SOCIAL = SOCIAL;
  const socialHTML = () => Object.entries(SOCIAL).map(([k, s]) => `<a href="${LINKS[k]}" target="_blank" rel="noopener" aria-label="Tekzow on ${k === "x" ? "X" : k[0].toUpperCase() + k.slice(1)}">${s}</a>`).join("");

  /* ---------- Header ---------- */
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container nav">
      <a href="${B.href}" class="logo" aria-label="${B.name} home"><img src="${B.logo}" alt="${B.name}"></a>
      <ul class="menu" id="menu">
        ${B.nav.map((n) => `
          <li>
            <a href="${n.href}" class="${n.id === page ? "active" : ""}">${n.label}${n.sub ? '<i data-lucide="chevron-down"></i>' : ""}</a>
            ${n.sub ? `<ul class="dropdown">${n.sub.map(([ic, l, h]) => `<li><a href="${h}"${out(h)}><i data-lucide="${ic}"></i>${l}</a></li>`).join("")}</ul>` : ""}
          </li>`).join("")}
        <li class="mobile-cta"><a href="${ctaHref}" class="btn btn-primary">${B.cta} <i data-lucide="arrow-right"></i></a></li>
      </ul>
      <div class="nav-cta">
        <a class="phone" href="tel:${PHONE.replace(/\s/g, "")}"><i data-lucide="phone"></i>${PHONE}</a>
        <a href="${ctaHref}" class="btn btn-primary btn-sm">${B.cta} <i data-lucide="arrow-right"></i></a>
      </div>
      <button class="burger" aria-label="Open menu"><i data-lucide="menu"></i></button>
    </div>`;
  document.body.prepend(header);

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  const col = (title, links) => `<div><h5>${title}</h5><ul>${links.map(([l, h]) => `<li><a href="${h}"${out(h)}>${l}${out(h) ? ' <i data-lucide="external-link"></i>' : ""}</a></li>`).join("")}</ul></div>`;
  footer.innerHTML = `
    <div class="container foot">
      <div>
        <a href="index.html" class="foot-logo" aria-label="Tekzow home"><img src="assets/img/logo-white.png" alt="Tekzow"></a>
        <p>Technology and digital solutions company based in Bengaluru.</p>
        <div class="socials">${socialHTML()}</div>
      </div>
      ${col("Quick Links", [["Home", "index.html"], ["About Us", "about.html"], ["Career", "careers.html"], ["Blog", "blog.html"], ["Contact", "contact.html"]])}
      ${col("Services", [["Web Development", "web-development.html"], ["Application Development", "custom-application-development.html"], ["Digital Marketing & SEO", "digital-marketing-seo.html"], ["AI & Automation", "ai-automation.html"]])}
      ${col("Solutions", [["Corporate Solutions", "b2b-solutions.html"], ["E-commerce Solutions", "ecommerce-solutions.html"], ["Business Automation", "business-automation.html"], ["Lead Generation", "digital-marketing-seo.html"]])}
      ${col("Education", [["Tekzow Academy", "tekzow-academy.html"], ["STEMHub", "stemhub.html"], ["Courses", "tekzow-academy.html#courses"], ["Book a Call", "contact.html#book"]])}
      <div class="foot-touch"><h5>Get in Touch</h5><ul>
        <li><i data-lucide="map-pin"></i>Bengaluru, Karnataka, India</li>
        <li><i data-lucide="mail"></i><a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li><i data-lucide="phone"></i><a href="tel:${PHONE.replace(/\s/g, "")}">${PHONE}</a></li></ul></div>
    </div>`;
  if (lite) {
    const intro = (t) => `<div><a href="index.html" class="foot-logo" aria-label="Tekzow home"><img src="assets/img/logo-color.png" alt="Tekzow"></a><p>${t}</p></div>`;
    const quick = [["Home", "index.html"], ["About", "about.html"], ["Services", "services.html"], ["Solutions", "b2b-solutions.html"], ["Education", "education.html"]];
    footer.innerHTML = page === "contact" ? `
      <div class="container"><div class="foot f4">
        ${intro("Digital Solutions for Education, Business and Companies.")}
        ${col("Quick Links", quick)}
        ${col("Support", [["Book a Meeting", "#book"], ["Send a Message", "#message"], ["Get a Quote", "#quote"], ["Tekzow Academy", ACADEMY], ["Tekzow StemHub", STEMHUB]])}
        <div><h5>Stay Connected</h5><div class="socials">${socialHTML()}</div></div>
      </div><div class="copy">© ${new Date().getFullYear()} Tekzow. All Rights Reserved.</div></div>` : `
      <div class="container foot">
        ${intro("Digital solutions to build, market and grow your business.")}
        ${col("Quick Links", quick)}
        ${col("Our Services", [["Web Development", "web-development.html"], ["Custom Application Development", "custom-application-development.html"], ["Digital Marketing & SEO", "digital-marketing-seo.html"], ["AI & Automation", "ai-automation.html"], ["Book a Call", "contact.html#book"]])}
        ${col("Resources", [["Blog", "blog.html"], ["Careers", "careers.html"], ["Contact", "contact.html"], ["Tekzow Academy", ACADEMY], ["Tekzow StemHub", STEMHUB]])}
        <div class="foot-touch"><h5>Get in Touch</h5><ul>
          <li><i data-lucide="phone"></i><a href="tel:${PHONE.replace(/\s/g, "")}">${PHONE}</a></li>
          <li><i data-lucide="mail"></i><a href="mailto:${EMAIL}">${EMAIL}</a></li>
          <li><i data-lucide="globe"></i><a href="https://www.tekzow.com/">www.tekzow.com</a></li></ul>
          <div class="socials">${socialHTML()}</div></div>
      </div>`;
  }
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
  menu.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (a && menu.classList.contains("open") && !(a.parentElement.parentElement === menu && a.parentElement.querySelector(".dropdown"))) burger.click();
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

  /* ---------- Testimonials: scroll when cards overflow, otherwise rotate them ---------- */
  const track = document.querySelector("#testimonials");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (track) document.querySelectorAll("[data-t]").forEach((btn) => btn.addEventListener("click", () => {
    const dir = +btn.dataset.t, max = track.scrollWidth - track.clientWidth;
    if (max > 5) {
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      let to = track.scrollLeft + dir * step;
      if (dir > 0 && track.scrollLeft >= max - 5) to = 0;
      if (dir < 0 && track.scrollLeft <= 5) to = max;
      track.scrollTo({ left: to, behavior: calm ? "auto" : "smooth" });
      return;
    }
    const cards = [...track.children], before = new Map(cards.map((c) => [c, c.offsetLeft]));
    if (dir > 0) track.append(cards[0]); else track.prepend(cards[cards.length - 1]);
    if (calm) return;
    const moved = dir > 0 ? cards[0] : cards[cards.length - 1];
    cards.forEach((c) => c.animate(
      c === moved ? [{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: "none" }]
        : [{ transform: `translateX(${before.get(c) - c.offsetLeft}px)` }, { transform: "none" }],
      { duration: 450, easing: "cubic-bezier(.22,.9,.3,1)" }));
  }));

  /* ---------- Forms ---------- */
  // Posts a form to send-mail.php. If the host can't run it, the visitor's
  // email app opens with the same message, so an enquiry is never lost.
  window.tekSend = async (form) => {
    const btn = form.querySelector("[type='submit']");
    if (btn.disabled) return;
    const data = new FormData(form);
    btn.disabled = true;
    let res = null;
    try {
      const r = await fetch("send-mail.php", { method: "POST", body: data, headers: { Accept: "application/json" } });
      res = await r.json();
      res.retry = r.status < 500;
    } catch { res = null; }
    btn.disabled = false;
    if (res && res.ok) { form.reset(); tekToast(res.message); return; }
    if (res && res.retry) { tekToast(res.message); return; }
    const text = [...data].filter(([k, v]) => v.trim() && k !== "form" && k !== "website")
      .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v.trim()}`).join("\n");
    tekToast("We couldn't send this from the website. Your email app is opening: press Send there.");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(text)}`;
  };
  document.querySelectorAll("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((inp) => {
        const f = inp.closest(".field");
        const bad = !inp.value.trim() || (inp.type === "email" && !/^\S+@\S+\.\S+$/.test(inp.value)) || (inp.type === "tel" && inp.value.replace(/\D/g, "").length < 10);
        f.classList.toggle("err", bad);
        if (bad) ok = false;
      });
      if (!ok) return;
      tekSend(form);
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
