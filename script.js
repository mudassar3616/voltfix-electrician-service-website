// VoltFix Electrician Service — sample practice website
// All services and prices below are fictional sample data.

const services = [
  { name: "Fault Finding & Repair", cat: "repair", price: 60, per: "visit",
    desc: "Tripping breakers, dead sockets or flickering lights traced and repaired safely." },
  { name: "Switch & Socket Replacement", cat: "repair", price: 25, per: "point",
    desc: "Worn or broken switches and sockets replaced with sample quality fittings." },
  { name: "Ceiling Fan Installation", cat: "install", price: 45, per: "fan",
    desc: "Fan mounting, wiring and balancing, including a sample remote-control setup." },
  { name: "LED Lighting Installation", cat: "install", price: 30, per: "point",
    desc: "Downlights, battens and strip lighting installed for homes and small offices." },
  { name: "Distribution Board Upgrade", cat: "install", price: 350, per: "board",
    desc: "Old fuse boards replaced with a modern sample breaker board and labelling." },
  { name: "Home Electrical Safety Check", cat: "safety", price: 90, per: "home",
    desc: "A sample inspection of wiring, earthing, breakers and high-load points with a report." },
];

const faqs = [
  { q: "Is this a real electrician business?",
    a: "No. VoltFix is a fictional sample business created for front-end practice. All services and prices are sample data." },
  { q: "How is the estimate calculated?",
    a: "The calculator multiplies the sample service price by the quantity, adds an optional parts allowance, then applies the timing surcharge for evening or urgent visits." },
  { q: "What should I do in a real electrical emergency?",
    a: "Switch off the main breaker if it is safe to do so and contact a licensed local electrician or your electricity provider immediately." },
  { q: "Does the booking form send my details anywhere?",
    a: "No. The form only validates your input in your browser as a JavaScript practice demo. Nothing is submitted or stored." },
];

const money = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const catLabel = { repair: "Repair", install: "Installation", safety: "Safety" };

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
menuBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

// Service catalogue: render + search + filter
const grid = document.getElementById("serviceGrid");
const emptyMsg = document.getElementById("emptyMsg");
const searchInput = document.getElementById("searchInput");
let activeCat = "all";

function renderServices() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = services.filter((s) =>
    (activeCat === "all" || s.cat === activeCat) &&
    (s.name + " " + s.desc).toLowerCase().includes(term)
  );
  grid.innerHTML = visible.map((s) => `
    <article class="card">
      <span class="tag">${catLabel[s.cat]}</span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <div class="meta"><span class="price">from ${money(s.price)}</span><span class="per">sample · per ${s.per}</span></div>
    </article>`).join("");
  emptyMsg.hidden = visible.length > 0;
}
searchInput.addEventListener("input", renderServices);
document.getElementById("catFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#catFilters .chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCat = btn.dataset.cat;
  renderServices();
});
renderServices();

// Fill calculator + booking service dropdowns from the same sample data
const serviceSelect = document.getElementById("serviceSelect");
const interestSelect = document.getElementById("interestSelect");
services.forEach((s, i) => {
  serviceSelect.insertAdjacentHTML("beforeend",
    `<option value="${i}">${s.name} — from ${money(s.price)} / ${s.per} (sample)</option>`);
  interestSelect.insertAdjacentHTML("beforeend", `<option>${s.name}</option>`);
});

// Estimate calculator
const qtyInput = document.getElementById("qtyInput");
const timingSelect = document.getElementById("timingSelect");
const partsInput = document.getElementById("partsInput");
const calcResult = document.getElementById("calcResult");

function calculate() {
  const service = services[Number(serviceSelect.value) || 0];
  const qty = Math.max(1, Math.min(100, Number(qtyInput.value) || 1));
  const timing = Number(timingSelect.value);
  const labour = service.price * qty;
  const parts = partsInput.checked ? 20 * qty : 0;
  const total = (labour + parts) * timing;
  calcResult.innerHTML =
    `Sample estimate for <strong>${service.name}</strong> × ${qty}: ` +
    `<strong>${money(Math.round(total))}</strong>` +
    `<br>Labour ${money(labour)}` +
    (parts ? ` + sample parts ${money(parts)}` : "") +
    (timing > 1 ? `, with ${Math.round((timing - 1) * 100)}% timing surcharge` : "") +
    `. Final sample quote is confirmed before work starts.`;
}
[serviceSelect, qtyInput, timingSelect, partsInput].forEach((el) =>
  el.addEventListener("input", calculate));
calculate();

// Booking form validation (front-end demo only)
const bookingForm = document.getElementById("bookingForm");
const formMsg = document.getElementById("formMsg");
document.getElementById("dateInput").min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  const phone = document.getElementById("phoneInput").value.replace(/[\s-]/g, "");
  const interest = interestSelect.value;
  const date = document.getElementById("dateInput").value;
  const phoneOk = /^\+?\d{10,13}$/.test(phone);

  let error = "";
  if (name.length < 2) error = "Please enter your full name.";
  else if (!phoneOk) error = "Please enter a valid phone number (10–13 digits).";
  else if (!interest) error = "Please choose the service you need.";
  else if (!date) error = "Please pick a preferred visit date.";

  if (error) {
    formMsg.textContent = error;
    formMsg.className = "form-msg error";
    return;
  }
  formMsg.textContent = `Thanks, ${name}! Your sample visit request for “${interest}” on ${date} is noted. (Demo only — nothing was sent.)`;
  formMsg.className = "form-msg success";
  bookingForm.reset();
});

// FAQ accordion
const faqList = document.getElementById("faqList");
faqList.innerHTML = faqs.map((f) => `
  <div class="faq-item">
    <button class="faq-q" type="button">${f.q}<span>+</span></button>
    <div class="faq-a"><p>${f.a}</p></div>
  </div>`).join("");
faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-q");
  if (!btn) return;
  const item = btn.parentElement;
  const wasOpen = item.classList.contains("open");
  faqList.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
  if (!wasOpen) item.classList.add("open");
});
