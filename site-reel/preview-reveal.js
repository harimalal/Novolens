/* Aperçu uniquement : le script d'origine du site (qui ajoute .show au scroll) n'est pas dans le snapshot .mht.
   Si votre dépôt contient déjà ce script, supprimez ce fichier et sa balise <script>. */
(function(){var els=document.querySelectorAll(".pre");
if(!("IntersectionObserver"in window)){els.forEach(function(e){e.classList.add("show")});return}
var o=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("show");o.unobserve(x.target)}})},{threshold:.1});
els.forEach(function(e){o.observe(e)})})();
