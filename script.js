// Kenya country code plus the business number, with no + sign or spaces.
const WHATSAPP_NUMBER = "254705832766";

document.getElementById("year")?.replaceChildren(
  document.createTextNode(new Date().getFullYear())
);

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hello Felon Online Services. My name is ${data.get("name")}. Phone: ${data.get("phone") || "Not provided"}. Service: ${data.get("service")}. Message: ${data.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
