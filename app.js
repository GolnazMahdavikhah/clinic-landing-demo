// Bilingual toggle (FR/EN) + simple acquisition-channel tracking for the demo form.
const EN = {
  skip:"Skip to content", banner:"Demo project: fictional clinic, built for my portfolio.",
  navServices:"Services", navTeam:"Team", navFaq:"FAQ", navContact:"Contact",
  heroTitle:"Move better, live pain-free",
  heroText:"Chiropractic, physiotherapy and massage therapy in Longueuil. New patients welcome, book online in 2 minutes.",
  heroCta:"Book an appointment", servicesTitle:"Our services",
  s1:"Chiropractic", s1t:"Full assessment and adjustments for back, neck and joints.",
  s2:"Physiotherapy", s2t:"Rehabilitation after an injury, surgery or accident.",
  s3:"Massage therapy", s3t:"Therapeutic massage with insurance receipts.",
  st1:"professionals", st2:"clinics", st3:"bilingual service",
  faqTitle:"Frequently asked questions",
  q1:"Do I need a prescription?", a1:"No, you can book directly.",
  q2:"Is my care covered by insurance?", a2:"Most private insurance plans cover these services. You get a receipt after each visit.",
  q3:"How long is the first visit?", a3:"About 45 minutes, including the assessment.",
  contactTitle:"Book an appointment", fName:"Name", fEmail:"Email", fService:"Service",
  fSource:"How did you hear about us?", ref:"Referral", fSubmit:"Send",
  footer:"Portfolio demo by Golnaz Mahdavikhah, built with the help of AI tools (Claude). Not a real clinic."
};
const FR = {};
document.querySelectorAll("[data-i18n]").forEach(el => { FR[el.dataset.i18n] = el.textContent; });

let lang = localStorage.getItem("lang") || "fr";
const btn = document.getElementById("langBtn");
function apply() {
  const dict = lang === "en" ? EN : FR;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n]; if (v) el.textContent = v;
  });
  document.documentElement.lang = lang;
  btn.textContent = lang === "en" ? "FR" : "EN";
  btn.setAttribute("aria-label", lang === "en" ? "Passer en français" : "Switch to English");
}
btn.addEventListener("click", () => { lang = lang === "en" ? "fr" : "en"; localStorage.setItem("lang", lang); apply(); });
apply();

// Pre-fill "how did you hear about us" from ?utm_source=... so each new patient has an acquisition channel.
const params = new URLSearchParams(location.search);
const src = (params.get("utm_source") || "").toLowerCase();
const sel = document.querySelector("select[name=source]");
if ([...sel.options].some(o => o.value === src)) sel.value = src;

document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("formMsg");
  if (!f.name.value.trim() || !f.email.checkValidity()) {
    msg.textContent = lang === "en" ? "Please enter your name and a valid email." : "Veuillez entrer votre nom et un courriel valide.";
    return;
  }
  const log = JSON.parse(localStorage.getItem("leads") || "[]");
  log.push({ date: new Date().toISOString().slice(0,10), service: f.service.value, source: f.source.value });
  localStorage.setItem("leads", JSON.stringify(log));
  msg.textContent = lang === "en" ? "Thank you! (Demo: nothing was sent.)" : "Merci ! (Démo : rien n'a été envoyé.)";
  f.reset();
});
