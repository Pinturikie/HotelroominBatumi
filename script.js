/* =====================================================================
   SITE SETTINGS: edit these values to update contact details and prices
   everywhere on the page at once.
   ===================================================================== */
const CONFIG = {
  email: "you@example.com",        // booking requests are sent here
  phone: "+995 000 00 00 00",      // shown on the page
  whatsapp: "995000000000",        // digits only, with country code
  address: "Street name 00, Batumi, Georgia",
  currency: "GEL",
  priceLow: 90,                    // per night, November to April
  priceHigh: 150,                  // per night, May to October
  highSeasonMonths: [5, 6, 7, 8, 9, 10],
  weeklyDiscount: 15,              // % off for stays of 7+ nights
};

/* ---------- Fill the page from CONFIG ---------- */
const fill = { email: CONFIG.email, phone: CONFIG.phone, address: CONFIG.address,
  priceLow: CONFIG.priceLow, priceHigh: CONFIG.priceHigh, discount: CONFIG.weeklyDiscount };
document.querySelectorAll("[data-config]").forEach((el) => {
  const v = fill[el.dataset.config];
  if (v !== undefined) el.textContent = v;
});
const hrefs = {
  tel: "tel:" + CONFIG.phone.replace(/[^\d+]/g, ""),
  whatsapp: "https://wa.me/" + CONFIG.whatsapp,
  mailto: "mailto:" + CONFIG.email,
};
document.querySelectorAll("[data-config-href]").forEach((el) => {
  el.href = hrefs[el.dataset.configHref];
});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Gallery lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach((btn) =>
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lightbox.hidden = false;
    lightbox.querySelector(".lightbox-close").focus();
  })
);
const closeLightbox = () => { lightbox.hidden = true; };
lightbox.addEventListener("click", (e) => { if (e.target !== lbImg) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* ---------- Booking form ---------- */
const form = document.getElementById("booking-form");
const estimateEl = document.getElementById("estimate");
const errorEl = document.getElementById("form-error");
const today = new Date().toISOString().split("T")[0];
form.checkin.min = today;
form.checkout.min = today;

function nightsAndTotal() {
  const a = new Date(form.checkin.value);
  const b = new Date(form.checkout.value);
  if (isNaN(a) || isNaN(b) || b <= a) return null;
  let total = 0, nights = 0;
  for (let d = new Date(a); d < b; d.setDate(d.getDate() + 1)) {
    nights++;
    total += CONFIG.highSeasonMonths.includes(d.getMonth() + 1) ? CONFIG.priceHigh : CONFIG.priceLow;
  }
  if (nights >= 7) total = Math.round(total * (1 - CONFIG.weeklyDiscount / 100));
  return { nights, total };
}

function updateEstimate() {
  if (form.checkin.value) form.checkout.min = form.checkin.value;
  const r = nightsAndTotal();
  estimateEl.textContent = r
    ? `${r.nights} night${r.nights > 1 ? "s" : ""}: about ${r.total} ${CONFIG.currency}` +
      (r.nights >= 7 ? ` (incl. ${CONFIG.weeklyDiscount}% weekly discount)` : "")
    : "";
}
form.checkin.addEventListener("change", updateEstimate);
form.checkout.addEventListener("change", updateEstimate);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.textContent = "";
  const missing = ["checkin", "checkout", "name", "contact"].filter((n) => !form[n].value.trim());
  if (missing.length) {
    errorEl.textContent = "Please fill in your dates, name and contact details.";
    form[missing[0]].focus();
    return;
  }
  const r = nightsAndTotal();
  if (!r) {
    errorEl.textContent = "Check-out must be after check-in.";
    form.checkout.focus();
    return;
  }
  const subject = `Booking request: ${form.checkin.value} to ${form.checkout.value}`;
  const body = [
    `Name: ${form.name.value}`,
    `Contact: ${form.contact.value}`,
    `Check-in: ${form.checkin.value}`,
    `Check-out: ${form.checkout.value}`,
    `Nights: ${r.nights}`,
    `Guests: ${form.guests.value}`,
    `Estimated price: ${r.total} ${CONFIG.currency}`,
    "",
    form.message.value,
  ].join("\n");
  window.location.href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
