/* Contact page: meeting calendar, message and quote forms.
   The site has no server, so a request goes out from the visitor's own email
   or Google Calendar, addressed to Tekzow. */
(function () {
  const box = document.querySelector("#booking");
  if (!box) return;
  const EMAIL = window.TEKZOW.email;
  const SLOTS = [10, 11, 12, 15, 16, 17]; // start hours, India time
  const CLOSED = [0];                     // Sunday
  const MONTHS_AHEAD = 3;
  const MINUTES = 30;

  const $ = (s) => box.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");
  // "Now" in India, whatever the visitor's own time zone is
  const ist = () => new Date(Date.now() + 330 * 60000);
  const nowIst = ist();
  const today = Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate());
  const first = { y: nowIst.getUTCFullYear(), m: nowIst.getUTCMonth() };
  const view = { ...first };
  let day = null, hour = null;

  const free = (d, h) => {
    const n = ist();
    return d > today || h * 60 > n.getUTCHours() * 60 + n.getUTCMinutes() + 30;
  };
  const open = (d) => d >= today && !CLOSED.includes(new Date(d).getUTCDay()) && SLOTS.some((h) => free(d, h));
  const hourText = (h) => `${pad(h % 12 || 12)}:00 ${h < 12 ? "AM" : "PM"}`;
  const dateText = (d) => new Date(d).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  function drawMonth() {
    $("#cal-title").textContent = new Date(Date.UTC(view.y, view.m, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
    const start = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay();
    const total = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    let html = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<span>${d}</span>`).join("");
    for (let n = 1; n <= total; n++) {
      const d = Date.UTC(view.y, view.m, n);
      html += `<button type="button" data-day="${d}" ${n === 1 ? `style="grid-column-start:${start + 1}"` : ""} ${open(d) ? "" : "disabled"} aria-pressed="${d === day}" aria-label="${dateText(d)}">${n}</button>`;
    }
    $("#cal-days").innerHTML = html;
    const at = (view.y - first.y) * 12 + view.m - first.m;
    $("#cal-prev").disabled = at <= 0;
    $("#cal-next").disabled = at >= MONTHS_AHEAD;
  }
  function drawSlots() {
    $("#cal-slots").innerHTML = SLOTS.map((h) =>
      `<button type="button" data-hour="${h}" ${day && free(day, h) ? "" : "disabled"} aria-pressed="${h === hour}">${hourText(h)}</button>`).join("");
  }
  const move = (n) => {
    const d = new Date(Date.UTC(view.y, view.m + n, 1));
    view.y = d.getUTCFullYear(); view.m = d.getUTCMonth(); drawMonth();
  };
  $("#cal-prev").onclick = () => move(-1);
  $("#cal-next").onclick = () => move(1);
  $("#cal-days").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    day = +b.dataset.day;
    if (hour !== null && !free(day, hour)) hour = null;
    drawMonth(); drawSlots(); $("#cal-error").textContent = "";
    $(`[data-day="${day}"]`).focus();
  };
  $("#cal-slots").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    hour = +b.dataset.hour; drawSlots(); $("#cal-error").textContent = "";
    $(`[data-hour="${hour}"]`).focus();
  };

  /* Steps: pick a slot, give details, send */
  const step = (n) => {
    box.querySelectorAll("[data-step]").forEach((s) => (s.hidden = +s.dataset.step !== n));
  };
  const slotText = () => `${dateText(day)}, ${hourText(hour)} IST`;
  $("#cal-go").onclick = () => {
    if (!day || hour === null) { $("#cal-error").textContent = day ? "Please choose a time." : "Please choose a date and a time."; return; }
    box.querySelectorAll("[data-slot]").forEach((s) => (s.textContent = slotText()));
    step(2); box.querySelector("[data-step='2'] input").focus();
  };
  box.querySelectorAll("[data-back]").forEach((b) => (b.onclick = () => step(1)));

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

  $("#book-form").onsubmit = (e) => {
    e.preventDefault();
    const f = e.target; if (!valid(f)) return;
    const name = f.elements.Name.value.trim(), info = lines(f);
    const startAt = day + (hour * 60 - 330) * 60000;
    const stamp = (t) => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, "");
    $("#send-cal").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
      action: "TEMPLATE", text: `Tekzow call with ${name}`, dates: `${stamp(startAt)}/${stamp(startAt + MINUTES * 60000)}`, details: info, add: EMAIL,
    });
    $("#send-mail").href = mail(`Meeting request: ${slotText()}`, `Hello Tekzow team,\n\nI would like to book a call.\n\nWhen: ${slotText()}\n${info}\n`);
    step(3); $("#send-cal").focus();
  };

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
  drawMonth(); drawSlots(); fromHash();
})();
