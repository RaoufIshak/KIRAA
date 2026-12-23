"use strict";
document.getElementById("an").textContent = Math.max(2026, new Date().getFullYear());

// Captures de KIRAA
const tabs = document.querySelectorAll(".tabs button"), view = document.getElementById("view"), shot = document.getElementById("tabimg");
tabs.forEach(b => b.addEventListener("click", () => {
  tabs.forEach(x => x.setAttribute("aria-pressed", x === b));
  view.classList.toggle("tall", "tall" in b.dataset);
  shot.src = b.dataset.src; shot.alt = b.dataset.alt;
}));

// Contact : ouvre WhatsApp (ou l'e-mail) avec le message prêt. Coordonnées dans config.js
const form = document.getElementById("f"), info = document.getElementById("info"), send = form.querySelector("button");
const phone = WHATSAPP.replace(/\D/g, "");
if (!phone && EMAIL) { send.textContent = "Envoyer par e-mail"; info.textContent = "Votre messagerie s'ouvre avec le message prêt."; }
else if (phone && EMAIL) {
  const a = document.createElement("a"); a.href = "mailto:" + EMAIL; a.textContent = EMAIL;
  info.append(" Ou par e-mail : ", a);
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const text = "Bonjour, je suis " + form.nom.value.trim() + " (" + form.parc.value.toLowerCase() + " voitures). Je souhaite essayer KIRAA. " + form.msg.value.trim();
  if (phone) window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(text.trim()), "_blank", "noopener");
  else if (EMAIL) location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Demande de démo KIRAA") + "&body=" + encodeURIComponent(text);
  else info.textContent = "Le contact n'est pas encore configuré : ajoutez votre numéro dans config.js.";
});
