/* Contact page: tabs, message and quote forms.
   Meetings are booked in the embedded Google Calendar. The site has no server,
   so the two forms go out from the visitor's own email app. */
(function () {
  const box = document.querySelector("#booking");
  if (!box) return;
  const EMAIL = window.TEKZOW.email;
  const valid = (form) => {
    let bad = null;
    form.querySelectorAll("input, select, textarea").forEach((i) => {
      const v = i.value.trim();
      const wrong = (i.required && !v) || (i.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) || (i.type === "tel" && v && v.replace(/\D/g, "").length < 10);
      i.closest(".field").classList.toggle("err", !!wrong);
      i.setAttribute("aria-invalid", !!wrong);
      if (wrong && !bad) bad = i;
    });
    form.querySelector(".er").textContent = bad ? "Please fill in the highlighted fields correctly." : "";
    if (bad) bad.focus();
    return !bad;
  };
  const lines = (form) => [...form.querySelectorAll("[name]")].filter((i) => i.value.trim()).map((i) => `${i.name}: ${i.value.trim()}`).join("\n");
  const mail = (subject, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  box.querySelectorAll("form[data-mail]").forEach((f) => (f.onsubmit = (e) => {
    e.preventDefault();
    if (!valid(f)) return;
    location.href = mail(f.dataset.mail, `Hello Tekzow team,\n\n${lines(f)}\n`);
    tekToast("Your email app is opening. Press Send there to reach us.");
  }));
  box.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("err"));

  /* Tabs, also opened by links such as contact.html#quote */
  const tabs = [...box.querySelectorAll("[role='tab']")];
  const show = (id) => tabs.forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    box.querySelector(`#tab-${t.dataset.tab}`).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.onclick = () => show(t.dataset.tab);
    t.onkeydown = (e) => {
      const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return;
      const to = tabs[(i + n + tabs.length) % tabs.length]; show(to.dataset.tab); to.focus();
    };
  });
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (!["book", "message", "quote"].includes(id)) return;
    show(id); box.scrollIntoView();
  };
  addEventListener("hashchange", fromHash);
  fromHash();
})();
