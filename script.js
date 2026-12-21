// Kenya country code plus the business number, with no + sign or spaces.
const WHATSAPP_NUMBER = "254705832766";
document.getElementById("year")?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });


const contactOptions = document.createElement("nav");
contactOptions.className = "quick-contact";
contactOptions.setAttribute("aria-label", "Contact Felon Online Services");

const contactLinks = [
  { label: "Call us", href: "tel:+254705832766" },
  { label: "Text us", href: "sms:+254705832766?body=Hello%20Felon%20Online%20Services%2C%20I%20would%20like%20to%20ask%20about%20your%20services." },
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Felon Online Services, I would like to ask about your services.")}`, external: true }
];
contactLinks.forEach(({ label, href, external }) => {
  const link = document.createElement("a");
  link.className = "quick-contact-link";
  link.href = href;
  link.textContent = label;

  if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
  contactOptions.append(link);
});
document.body.append(contactOptions);


const requestedService = new URLSearchParams(window.location.search).get("service");
const serviceSelect = document.querySelector('#contactForm select[name="service"]');
if (requestedService && serviceSelect && [...serviceSelect.options].some((option) => option.value === requestedService || option.textContent === requestedService)) {
  serviceSelect.value = requestedService;
}

window.Tawk_API = window.Tawk_API || {};
window.Tawk_LoadStart = new Date();
const tawkScript = document.createElement("script");
tawkScript.async = true;
tawkScript.src = "https://embed.tawk.to/6b2885a7cdec3343c4b8e1a9/1kab4k5tu";
tawkScript.charset = "UTF-8";
tawkScript.setAttribute("crossorigin", "*");
document.body.append(tawkScript);


document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hello Felon Online Services. My name is ${data.get("name")}. Phone: ${data.get("phone") || "Not provided"}. Service: ${data.get("service")}. Message: ${data.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
