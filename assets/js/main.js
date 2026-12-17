/* Netzwerk Risikomanagement Österreich – Seitenlogik */
(function () {
  "use strict";

  /* Mobiles Menü */
  var knopf = document.querySelector(".menue-knopf");
  var nav = document.getElementById("nav");
  if (knopf && nav) {
    knopf.addEventListener("click", function () {
      var offen = nav.classList.toggle("offen");
      knopf.setAttribute("aria-expanded", offen ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); }
    });
  }

  /* Dialog „Programm 2027" */
  var dlg = document.getElementById("programm");
  document.querySelectorAll("[data-programm]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (dlg && dlg.showModal) dlg.showModal();
      else alert("Das Programm 2027 erscheint im Juni 2027. Wir bitten Sie noch um etwas Geduld.");
    });
  });
  if (dlg) {
    dlg.querySelectorAll("[data-schliessen]").forEach(function (b) { b.addEventListener("click", function () { dlg.close(); }); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* Einblenden beim Scrollen */
  var elemente = document.querySelectorAll(".einblenden");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("da"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    elemente.forEach(function (el) { io.observe(el); });
  } else { elemente.forEach(function (el) { el.classList.add("da"); }); }

  /* Newsletter (Rapidmail) */
  var form = document.getElementById("nl-form");
  var meldung = document.getElementById("nl-meldung");
  if (form) {
    form.addEventListener("submit", function (e) {
      if (form.querySelector(".hp").value) { e.preventDefault(); return; }
      if (form.getAttribute("action").indexOf("RAPIDMAIL") === 0) {
        e.preventDefault();
        meldung.innerHTML = "Die Online-Anmeldung wird in Kürze freigeschaltet. Bis dahin nehmen wir Sie gerne per E-Mail auf: " +
          "<a href=\"mailto:kontakt@netzwerk-risikomanagement.at?subject=Newsletter-Anmeldung\">kontakt@netzwerk-risikomanagement.at</a>";
        meldung.classList.add("sichtbar");
        return;
      }
      meldung.innerHTML = "Vielen Dank! Bitte bestätigen Sie Ihre Anmeldung über den Link in der E-Mail, die wir Ihnen soeben gesendet haben.";
      meldung.classList.add("sichtbar");
      setTimeout(function () { form.reset(); }, 400);
    });
  }

  /* Risiko-Kompass */
  var FRAGEN = [
    { f: "Ihnen wird eine Führungsposition in einem neu gegründeten Unternehmensbereich angeboten – mit großem Gestaltungsspielraum, aber ungewissem Ausgang. Wie reagieren Sie?",
      a: ["Ich bleibe in meiner bewährten Position.", "Ich sage nur zu, wenn eine Rückkehroption besteht.", "Ich prüfe die Rahmenbedingungen gründlich und sage dann zu.", "Ich sage zu – genau solche Aufgaben reizen mich."] },
    { f: "Ein Projekt gerät unerwartet in Verzug. Was ist Ihr erster Impuls?",
      a: ["Den ursprünglichen Plan konsequent absichern und keine Experimente wagen.", "Ursachen analysieren und vorsichtig nachsteuern.", "Mehrere Alternativen parallel prüfen.", "Den Plan grundlegend neu denken – Krisen bieten Raum für Neues."] },
    { f: "Wie treffen Sie Entscheidungen unter Unsicherheit?",
      a: ["Ich entscheide erst, wenn alle Informationen vorliegen.", "Ich warte, bis die wesentlichen Fakten belastbar sind.", "Ich entscheide auf Basis der verfügbaren Daten und justiere später.", "Ich vertraue früh meiner Erfahrung und Intuition."] },
    { f: "Wie legen Sie privat einen größeren Geldbetrag an?",
      a: ["Auf dem Sparbuch oder Festgeldkonto.", "Überwiegend sicher, mit einem kleinen Anteil an Wertpapieren.", "Breit gestreut, mit einem nennenswerten Aktienanteil.", "Chancenorientiert, auch in Einzelwerte oder junge Unternehmen."] },
    { f: "In einer Besprechung vertreten Sie eine Position, die der Mehrheit widerspricht. Was tun Sie?",
      a: ["Ich behalte meine Einschätzung lieber für mich.", "Ich äußere sie vorsichtig im kleinen Kreis.", "Ich bringe sie sachlich und begründet ein.", "Ich vertrete sie offensiv – Widerspruch belebt die Diskussion."] },
    { f: "Welche Aussage über Fehler entspricht am ehesten Ihrer Haltung?",
      a: ["Fehler sind unbedingt zu vermeiden.", "Fehler sind ärgerlich, aber lehrreich.", "Fehler gehören zu jeder Weiterentwicklung.", "Wer keine Fehler macht, wagt zu wenig."] },
    { f: "Sie planen eine Reise in ein Land, das Sie noch nicht kennen. Wie gehen Sie vor?",
      a: ["Pauschalreise mit vollständig organisiertem Programm.", "Unterkunft und Route sind vorab fest gebucht.", "Grobe Route, vieles entscheide ich vor Ort.", "Nur der Hinflug ist gebucht – der Rest ergibt sich."] },
    { f: "Wie reagieren Sie auf eine neue, noch wenig erprobte Technologie in Ihrem Arbeitsumfeld?",
      a: ["Ich warte ab, bis sie sich allgemein durchgesetzt hat.", "Ich nutze sie, sobald erste Erfahrungen anderer vorliegen.", "Ich teste sie früh in einem überschaubaren Rahmen.", "Ich gehöre zu den Ersten, die sie einsetzen."] }
  ];
  var PROFILE = [
    { max: 14, name: "Der Bewahrer", text: "Sie schätzen Verlässlichkeit, Ordnung und Planbarkeit. Ihre Stärke liegt darin, Gefahren früh zu erkennen und Stabilität zu sichern – unverzichtbare Eigenschaften im Risikomanagement. Achten Sie darauf, dass Vorsicht nicht zum Verzicht auf lohnende Chancen führt." },
    { max: 20, name: "Der Abwägende", text: "Sie verbinden Umsicht mit Offenheit: Sie wägen Chancen und Risiken sorgfältig gegeneinander ab, bevor Sie handeln. Damit verkörpern Sie das Grundprinzip der ISO 31000 – Entscheidungen auf Grundlage einer fundierten Risikobeurteilung." },
    { max: 26, name: "Der Gestalter", text: "Sie gehen kalkulierte Risiken bewusst ein, um Ziele zu erreichen und Neues zu bewegen. Ihr Gespür für Chancen ist ein Gewinn für jede Organisation – zumal dann, wenn es durch ein systematisches Risikomanagement abgesichert wird." },
    { max: 32, name: "Der Pionier", text: "Sie lieben das Unbekannte und betreten mit Entschlossenheit neues Terrain. Diese Haltung treibt Innovation voran. Umso wertvoller ist ein strukturiertes Risikomanagement, das Ihrem Mut ein tragfähiges Fundament verleiht – damit aus dem Sprung kein Absturz wird." }
  ];

  var box = document.getElementById("test");
  if (!box) return;
  var schritt = 0, punkte = [];

  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

  function start() {
    box.innerHTML =
      '<div style="text-align:center">' +
      '<p class="frage" style="margin-top:0">Bereit für eine kleine Standortbestimmung?</p>' +
      '<p style="color:var(--text-sanft)">Wählen Sie jeweils die Antwort, die Ihrem Verhalten am nächsten kommt – es gibt kein Richtig oder Falsch.</p>' +
      '<button class="btn btn-primaer" type="button" id="kompass-start"><span class="pfeil">Risiko-Kompass starten</span></button></div>';
    document.getElementById("kompass-start").addEventListener("click", function () { schritt = 0; punkte = []; frage(); });
  }

  function frage() {
    var q = FRAGEN[schritt];
    var html = '<div class="fortschritt"><i style="width:' + (schritt / FRAGEN.length * 100) + '%"></i></div>' +
      '<div class="frage-nr">Frage ' + (schritt + 1) + ' von ' + FRAGEN.length + '</div>' +
      '<p class="frage">' + esc(q.f) + '</p><div class="antworten">';
    q.a.forEach(function (t, i) { html += '<button class="antwort" type="button" data-w="' + (i + 1) + '">' + esc(t) + '</button>'; });
    html += '</div><div class="test-fuss">' + (schritt > 0 ? '<button class="zurueck" type="button">← Zurück</button>' : '<span></span>') + '</div>';
    box.innerHTML = html;
    box.querySelectorAll(".antwort").forEach(function (b) {
      b.addEventListener("click", function () {
        punkte[schritt] = +b.getAttribute("data-w");
        schritt++;
        if (schritt < FRAGEN.length) frage(); else ergebnis();
      });
    });
    var z = box.querySelector(".zurueck");
    if (z) z.addEventListener("click", function () { schritt--; frage(); });
  }

  function ergebnis() {
    var summe = punkte.reduce(function (s, p) { return s + p; }, 0);
    var p = PROFILE.filter(function (x) { return summe <= x.max; })[0];
    var pos = (summe - 8) / 24 * 100;
    box.innerHTML =
      '<div class="ergebnis">' +
      '<div class="fortschritt"><i style="width:100%"></i></div>' +
      '<div class="frage-nr">Ihr Ergebnis · ' + summe + ' von 32 Punkten</div>' +
      '<h3 class="profil">' + p.name + '</h3>' +
      '<div class="skala"><i style="left:0%"></i></div>' +
      '<div class="skala-text"><span>Sicherheitsorientiert</span><span>Chancenorientiert</span></div>' +
      '<p class="beschreibung">' + p.text + '</p>' +
      '<p class="beschreibung" style="color:var(--text-sanft)">Gleich welche Neigung Sie mitbringen: Professionelles Risikomanagement macht aus persönlichem Temperament eine nachvollziehbare, belastbare Entscheidungsgrundlage.</p>' +
      '<div class="knoepfe"><a class="btn btn-primaer" href="#lehrgang"><span class="pfeil">Zum Lehrgang 2027</span></a>' +
      '<button class="btn btn-rand" type="button" id="kompass-neu">Erneut durchführen</button></div></div>';
    requestAnimationFrame(function () { setTimeout(function () { box.querySelector(".skala i").style.left = pos + "%"; }, 60); });
    document.getElementById("kompass-neu").addEventListener("click", function () { schritt = 0; punkte = []; frage(); });
  }

  start();
})();
