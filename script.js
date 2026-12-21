// Replace this with your WhatsApp number, including country code, without + or spaces.
// Example for Kenya: 254705832766
const WHATSAPP_NUMBER = 254705832766";
document.getElementById("year")?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (WHATSAPP_NUMBER === 254705832766) {
    alert("Please add your business WhatsApp number in script.js before using this form.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = `Hello Felon Online Services. My name is ${data.get("name")}. Phone: ${data.get("phone") || "Not provided"}. Service: ${data.get("service")}. Message: ${data.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});