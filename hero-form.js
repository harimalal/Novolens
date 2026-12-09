/* Formulaire du héros. Renseignez ENDPOINT (ex. Formspree, Make, Zapier…) pour envoyer les inscriptions. */
(function () {
  var ENDPOINT = "";
  var f = document.getElementById("inscription");
  if (!f) return;
  var st = f.querySelector(".hf-status");
  function msg(t, c) { st.textContent = t; st.className = "micro hf-status " + (c || ""); }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, d = {};
    f.querySelectorAll("input").forEach(function (i) {
      var v = i.value.trim(), bad = !v;
      if (i.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = true;
      if (i.name === "tel" && v.replace(/\D/g, "").length < 9) bad = true;
      i.classList.toggle("invalid", bad);
      i.parentNode.querySelector(".err").textContent = bad ? "À compléter" : "";
      if (bad) ok = false; d[i.name] = v;
    });
    if (!ok) { msg("Merci de vérifier les champs signalés.", "ko"); return; }
    if (!ENDPOINT) { msg("Aperçu : ce formulaire n'est relié à aucun service, rien n'a été envoyé.", "ok"); return; }
    msg("Envoi en cours…");
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
      .then(function (r) { if (!r.ok) throw 0; f.reset(); msg("Merci ! Nous vous recontactons sous 24 h.", "ok"); })
      .catch(function () { msg("Envoi impossible, écrivez-nous à contact@novolens.fr.", "ko"); });
  });
})();
