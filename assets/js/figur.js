/* Netzwerk Risikomanagement Österreich – animierte Figur in der Startbühne
   Ablauf (Schleife, ca. 11,9 s): geht von rechts zum Felsrand → blickt hinab →
   geht einige Schritte zurück → geht in die Hocke → nimmt Anlauf → springt über die
   Kluft → landet → geht links aus dem Bild → 1 s Pause → von vorn.
   Gezeichnet als SVG-Gelenkfigur (Vorwärtskinematik), ohne externe Bibliotheken. */
(function () {
  "use strict";
  var szene = document.querySelector(".szene");
  if (!szene) return;

  var NS = "http://www.w3.org/2000/svg";
  var FARBE = { anzug: "#1B2C40", anzugHinten: "#0F1C2B", haut: "#E8C2A0", hautHinten: "#D4A985", haar: "#2A2522", hemd: "#FFFFFF", krawatte: "#4383B8", schuh: "#0B0F14", koffer: "#3A2A1E", kofferRand: "#5A4330" };

  /* Maße im Figurenmaßstab (Gesamthöhe ≈ 190) */
  var OS = 46, US = 46, RUMPF = 58, OA = 28, UA = 26;

  function el(tag, attrs, eltern) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (eltern) eltern.appendChild(e);
    return e;
  }

  var svg = el("svg", { "class": "figur-svg", "aria-hidden": "true", focusable: "false" });
  szene.appendChild(svg);
  var schatten = el("ellipse", { rx: 30, ry: 5, fill: "rgba(20,38,58,.22)" }, svg);
  var figur = el("g", {}, svg);

  function bein(hinten) {
    var f = hinten ? FARBE.anzugHinten : FARBE.anzug;
    var o = el("g", {}, figur);
    el("line", { x1: 0, y1: 0, x2: 0, y2: OS, stroke: f, "stroke-width": 15, "stroke-linecap": "round" }, o);
    var u = el("g", {}, o);
    el("line", { x1: 0, y1: 0, x2: 0, y2: US, stroke: f, "stroke-width": 12, "stroke-linecap": "round" }, u);
    var fuss = el("g", {}, u);
    el("path", { d: "M-5,-2 L-5,5 Q-5,8 -2,8 L15,8 Q19,8 18,4 Q16,0 8,-1 L2,-3 Z", fill: FARBE.schuh }, fuss);
    return { o: o, u: u, f: fuss };
  }
  function arm(hinten) {
    var f = hinten ? FARBE.anzugHinten : FARBE.anzug;
    var o = el("g", {}, null);
    el("line", { x1: 0, y1: 0, x2: 0, y2: OA, stroke: f, "stroke-width": 11, "stroke-linecap": "round" }, o);
    var u = el("g", {}, o);
    el("line", { x1: 0, y1: 0, x2: 0, y2: UA, stroke: f, "stroke-width": 9, "stroke-linecap": "round" }, u);
    el("circle", { cx: 0, cy: UA + 3, r: 4.6, fill: hinten ? FARBE.hautHinten : FARBE.haut }, u);
    return { o: o, u: u };
  }

  /* Zeichenreihenfolge: hinterer Arm (mit Koffer), hinteres Bein, Rumpf+Kopf, vorderes Bein, vorderer Arm */
  var rumpf = el("g", {}, null);
  var armH = arm(true);
  var koffer = el("g", {}, armH.u);
  el("rect", { x: -16, y: UA + 5, width: 32, height: 23, rx: 3, fill: FARBE.koffer }, koffer);
  el("rect", { x: -16, y: UA + 12, width: 32, height: 2.4, fill: FARBE.kofferRand }, koffer);
  el("path", { d: "M-5," + (UA + 5) + " L-5," + (UA + 1) + " L5," + (UA + 1) + " L5," + (UA + 5), fill: "none", stroke: FARBE.koffer, "stroke-width": 2.4 }, koffer);
  var schulterH = el("g", {}, rumpf); schulterH.appendChild(armH.o);
  var beinH = bein(true);
  figur.appendChild(rumpf);
  el("path", { d: "M-11,6 L12,6 L15,-38 Q15,-57 4,-61 L-7,-61 Q-15,-57 -14,-40 Z", fill: FARBE.anzug }, rumpf);
  el("path", { d: "M5,-60 L13,-52 L9,-40 Z", fill: FARBE.hemd }, rumpf);
  el("path", { d: "M10.5,-50 L12.5,-46 L11.5,-30 L9.2,-33 Z", fill: FARBE.krawatte }, rumpf);
  el("line", { x1: 1, y1: -61, x2: 2, y2: -68, stroke: FARBE.haut, "stroke-width": 8, "stroke-linecap": "round" }, rumpf);
  var kopf = el("g", {}, rumpf);
  el("circle", { cx: 0, cy: -11, r: 11.5, fill: FARBE.haut }, kopf);
  el("path", { d: "M10.6,-12 L14.2,-8.5 L10.4,-7 Z", fill: FARBE.haut }, kopf);
  el("path", { d: "M-11.6,-8 Q-13.5,-24 1,-23.5 Q11,-23 11.8,-15 Q4,-18.5 -3,-15 Q-6,-10 -8,-3 Z", fill: FARBE.haar }, kopf);
  el("circle", { cx: -2.5, cy: -10, r: 2.6, fill: FARBE.hautHinten }, kopf);
  el("line", { x1: 5, y1: -13, x2: 11.5, y2: -13, stroke: "#1a1a1a", "stroke-width": 1.4 }, kopf);
  var beinV = bein(false);
  var armV = arm(false);
  // vorderen Arm über das vordere Bein legen: Rumpf-Gruppe enthält ihn bereits; vorderes Bein nach dem Rumpf
  figur.insertBefore(beinH.o, rumpf);
  figur.appendChild(beinV.o);
  // vorderer Arm muss über dem vorderen Bein liegen: eigene Ebene mit gleicher Rumpftransformation
  var armEbene = el("g", {}, figur);
  var armEbeneRumpf = el("g", {}, armEbene);
  var schulterV2 = el("g", {}, armEbeneRumpf); schulterV2.appendChild(armV.o);

  /* ---------- Posen (Winkel in Grad; Beine/Arme: negativ = nach vorn) ---------- */
  function stehen() { return { r: 2, k: 0, vt: -3, vk: 4, ht: 3, hk: 4, vs: 6, ve: -10, hs: -4, he: -8 }; }
  function schauen() { return { r: 28, k: 50, vt: -8, vk: 6, ht: 6, hk: 10, vs: 18, ve: -6, hs: 8, he: -4 }; }
  function hocke() { return { r: 32, k: 10, vt: -62, vk: 92, ht: -28, hk: 88, vs: 50, ve: -40, hs: 45, he: -30 }; }
  function sprung() { return { r: 14, k: -8, vt: -78, vk: 28, ht: 40, hk: 70, vs: -105, ve: -20, hs: 62, he: -8 }; }
  function landung() { return { r: 26, k: 4, vt: -55, vk: 85, ht: -10, hk: 70, vs: -40, ve: -30, hs: 30, he: -20 }; }

  function gehen(phi, staerke) {
    var A = 24 * staerke, s = Math.sin(phi), c = Math.cos(phi);
    var vt = -A * s, ht = A * s;
    var vk = 4 + 42 * Math.pow(Math.max(0, c), 1.4) * staerke;
    var hk = 4 + 42 * Math.pow(Math.max(0, -c), 1.4) * staerke;
    return { r: 4, k: 0, vt: vt, vk: vk, ht: ht, hk: hk, vs: 20 * s * staerke, ve: -14, hs: -20 * s * staerke, he: -10 };
  }
  function rennen(phi) {
    var s = Math.sin(phi), c = Math.cos(phi);
    return { r: 15, k: -4, vt: -42 * s - 8, vk: 18 + 85 * Math.pow(Math.max(0, c), 1.2), ht: 42 * s - 8, hk: 18 + 85 * Math.pow(Math.max(0, -c), 1.2), vs: 48 * s, ve: -80, hs: -48 * s, he: -75 };
  }
  function mische(a, b, t) {
    var o = {};
    for (var k in a) o[k] = a[k] + (b[k] - a[k]) * t;
    return o;
  }
  function glatt(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* Vorwärtskinematik: tiefster Punkt der Füße relativ zur Hüfte (y nach unten) */
  function rad(g) { return g * Math.PI / 180; }
  function fussTiefe(t, k) {
    var a1 = rad(t), a2 = rad(t + k);
    var ky = OS * Math.cos(a1), ay = ky + US * Math.cos(a2);
    return ay + 8; // Schuhsohle
  }
  function fussX(t, k) {
    var a1 = rad(t), a2 = rad(t + k);
    return -(OS * Math.sin(a1) + US * Math.sin(a2));
  }


  /* Oberkante der Felsen (Anteil der Bildhöhe, 41 Stützstellen von links nach rechts) */
  var PROFIL = {
    "fels-l": [0.034,0.026,0.013,0.004,0.013,0.021,0.038,0.06,0.102,0.115,0.128,0.128,0.136,0.157,0.2,0.234,0.251,0.251,0.26,0.264,0.255,0.243,0.238,0.238,0.255,0.268,0.272,0.268,0.281,0.298,0.319,0.362,0.43,0.46,0.511,0.566,0.596,0.647,0.843,0.872,0.987],
    "fels-r": [0.905,0.65,0.544,0.504,0.479,0.444,0.421,0.41,0.387,0.324,0.292,0.178,0.155,0.126,0.092,0.092,0.092,0.069,0.072,0.066,0.057,0.049,0.052,0.052,0.06,0.06,0.046,0.026,0.003,0.006,0.029,0.043,0.08,0.092,0.106,0.112,0.106,0.1,0.097,0.126,0.115]
  };
  var felsen = [];
  function vermesse() {
    var b = szene.getBoundingClientRect();
    felsen = [].slice.call(szene.querySelectorAll(".fels")).map(function (img) {
      var r = img.getBoundingClientRect();
      var k = img.classList.contains("fels-l") ? "fels-l" : "fels-r";
      return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height, p: PROFIL[k] };
    });
  }
  function bodenBei(px) { // y-Koordinate der Felsoberkante bei px (Infinity = Kluft)
    var best = Infinity;
    px = Math.max(1, Math.min(aktuelleBreite - 1, px));
    felsen.forEach(function (f) {
      var u = (px - f.x) / f.w;
      if (u < 0 || u > 1) return;
      var i = u * 40, i0 = Math.floor(i), i1 = Math.min(40, i0 + 1), t = i - i0;
      var y = f.y + (f.p[i0] * (1 - t) + f.p[i1] * t) * f.h;
      if (y < best) best = y;
    });
    return best;
  }
  function boden(px, spanne) { // höchster Punkt unter beiden Füßen
    var y = Math.min(bodenBei(px - spanne), bodenBei(px), bodenBei(px + spanne));
    return y === Infinity ? null : y;
  }

  /* ---------- Zeitleiste ---------- */
  var DAUER = 11.9;
  var schritteStrecke = 0; // für Phasenberechnung
  function zustand(t) {
    // liefert {x (Anteil der Breite), pose, luft (0..1 Höhe), sichtbar}
    var p;
    if (t < 3.0) { // hereingehen
      p = t / 3.0;
      var x = 1.1 + (0.60 - 1.1) * p;
      var pose = gehen(weg(1.1 - x, 0.33), 1);
      if (t > 2.6) pose = mische(pose, stehen(), glatt((t - 2.6) / 0.4));
      return { x: x, pose: pose };
    }
    if (t < 4.8) { // stehen, hinabblicken
      var q = t < 4.4 ? glatt((t - 3.2) / 0.45) : 1 - glatt((t - 4.4) / 0.4);
      return { x: 0.60, pose: mische(stehen(), schauen(), q) };
    }
    if (t < 6.0) { // zurückgehen (Anlauf vorbereiten)
      p = (t - 4.8) / 1.2;
      var xr = 0.60 + (0.72 - 0.60) * glatt(p);
      var pz = gehen(-weg(xr - 0.60, 0.33), 0.75);
      if (p > 0.8) pz = mische(pz, stehen(), glatt((p - 0.8) / 0.2));
      return { x: xr, pose: pz };
    }
    if (t < 6.45) { // in die Hocke
      return { x: 0.72, pose: mische(stehen(), hocke(), glatt((t - 6.0) / 0.4)) };
    }
    if (t < 7.25) { // Anlauf
      p = (t - 6.45) / 0.8;
      var xa = 0.72 + (0.585 - 0.72) * (p * p * 0.45 + p * 0.55);
      var pa = rennen(weg(0.72 - xa, 0.62) + Math.PI * 0.5);
      if (p < 0.25) pa = mische(hocke(), pa, glatt(p / 0.25));
      return { x: xa, pose: pa };
    }
    if (t < 8.2) { // Sprung
      p = (t - 7.25) / 0.95;
      var ps = p < 0.25 ? mische(rennen(0), sprung(), glatt(p / 0.25)) : (p > 0.78 ? mische(sprung(), landung(), glatt((p - 0.78) / 0.22)) : sprung());
      return { x: 0.585 + (0.235 - 0.585) * p, pose: ps, luft: 4 * p * (1 - p), sprung: p };
    }
    if (t < 8.6) { // Landung, abfedern und aufrichten
      p = (t - 8.2) / 0.4;
      return { x: 0.235 - 0.012 * glatt(p), pose: mische(landung(), stehen(), glatt(p)) };
    }
    if (t < 10.9) { // gemächlich nach links hinausgehen
      p = (t - 8.6) / 2.3;
      var xo = 0.223 + (-0.13 - 0.223) * p;
      var pg = gehen(weg(0.223 - xo, 0.33), 1);
      if (p < 0.12) pg = mische(stehen(), pg, glatt(p / 0.12));
      return { x: xo, pose: pg };
    }
    return { x: -0.3, pose: stehen(), versteckt: true };
  }
  // Schrittphase aus zurückgelegter Strecke (Anteil der Breite) → keine rutschenden Füße
  var aktuelleBreite = 1000, aktuelleGroesse = 100, letzteBreite = 0;
  function weg(strecke, zyklusInKoerperhoehen) {
    var px = strecke * aktuelleBreite;
    var zyklus = zyklusInKoerperhoehen * 4.2 * aktuelleGroesse; // Strecke pro Doppelschritt
    return 2 * Math.PI * px / zyklus;
  }

  /* ---------- Zeichnen ---------- */
  function setze(g, txt) { g.setAttribute("transform", txt); }
  function zeichne(t) {
    var W = szene.clientWidth, H = szene.clientHeight;
    aktuelleBreite = W;
    var groesse = W < 700 ? 0.21 * W : 0.115 * W; // Figurenhöhe in px
    aktuelleGroesse = groesse;
    var s = groesse / 190;
    var bodenStandard = H - 0.098 * W;
    if (!felsen.length || W !== letzteBreite) { vermesse(); letzteBreite = W; }
    var z = zustand(t);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    if (z.versteckt) { figur.setAttribute("visibility", "hidden"); schatten.setAttribute("visibility", "hidden"); return; }
    figur.setAttribute("visibility", "visible");
    var P = z.pose;
    var tiefe = Math.max(fussTiefe(P.vt, P.vk), fussTiefe(P.ht, P.hk));
    var hx = z.x * W, spanne = groesse * 0.12, grund;
    if (z.sprung !== undefined) { // Absprung- und Landehöhe linear verbinden, Bogen darüber
      var g0 = boden(0.585 * W, spanne), g1 = boden(0.235 * W, spanne);
      grund = (g0 === null ? bodenStandard : g0) * (1 - z.sprung) + (g1 === null ? bodenStandard : g1) * z.sprung;
    } else {
      grund = boden(hx, spanne);
      if (grund === null) grund = bodenStandard;
    }
    var luft = (z.luft || 0) * groesse * 0.7;
    var hy = grund - tiefe * s - luft;
    // Figur blickt nach links: horizontal spiegeln
    setze(figur, "translate(" + hx.toFixed(1) + "," + hy.toFixed(1) + ") scale(" + (-s).toFixed(4) + "," + s.toFixed(4) + ")");
    var rumpfT = "rotate(" + P.r + ")";
    setze(rumpf, rumpfT); setze(armEbeneRumpf, rumpfT);
    setze(kopf, "translate(2,-68) rotate(" + P.k + ")");
    // Beine: SVG-rotate positiv = im Uhrzeigersinn = nach hinten (lokal +x = vorn)
    setze(beinV.o, "rotate(" + P.vt + ")"); setze(beinV.u, "translate(0," + OS + ") rotate(" + P.vk + ")");
    setze(beinH.o, "rotate(" + P.ht + ")"); setze(beinH.u, "translate(0," + OS + ") rotate(" + P.hk + ")");
    // Fuß waagrecht halten: Gegenrotation zur Summe aus Ober- und Unterschenkel
    var fk = z.luft ? 0.55 : 1;
    setze(beinV.f, "translate(0," + US + ") rotate(" + (-(P.vt + P.vk) * fk) + ")");
    setze(beinH.f, "translate(0," + US + ") rotate(" + (-(P.ht + P.hk) * fk) + ")");
    // Arme
    setze(schulterV2, "translate(1,-54)"); setze(schulterH, "translate(-1,-54)");
    setze(armV.o, "rotate(" + (P.vs) + ")"); setze(armV.u, "translate(0," + OA + ") rotate(" + (P.ve) + ")");
    setze(armH.o, "rotate(" + (P.hs) + ")"); setze(armH.u, "translate(0," + OA + ") rotate(" + (P.he) + ")");
    // Koffer hängt senkrecht
    var kw = -(P.r + P.hs + P.he);
    setze(koffer, "translate(0," + (UA + 3) + ") rotate(" + kw + ") translate(0," + (-(UA + 3)) + ")");
    // Schatten
    var sw = Math.max(0.25, 1 - (z.luft || 0) * 0.85);
    schatten.setAttribute("cx", (hx).toFixed(1));
    var sb = z.sprung !== undefined ? boden(hx, spanne) : grund;
    schatten.setAttribute("cy", ((sb === null ? grund : sb) + 2).toFixed(1));
    schatten.setAttribute("visibility", (z.sprung !== undefined && boden(hx, spanne) === null) ? "hidden" : "visible");
    schatten.setAttribute("rx", (groesse * 0.2 * sw).toFixed(1));
    schatten.setAttribute("ry", (groesse * 0.03 * sw).toFixed(1));
    schatten.setAttribute("opacity", z.luft ? 0.12 : 1);
  }

  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.NRMFigur = { zeichne: zeichne, DAUER: DAUER }; // für Tests
  if (still) { zeichne(3.5); window.addEventListener("resize", function () { zeichne(3.5); }); return; }

  var sichtbar = true, start = null, laeuft = false;
  function bild(ts) {
    if (!sichtbar) { laeuft = false; return; }
    if (start === null) start = ts;
    zeichne(((ts - start) / 1000) % DAUER);
    requestAnimationFrame(bild);
  }
  function los() { if (!laeuft) { laeuft = true; requestAnimationFrame(bild); } }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; if (sichtbar) los(); }).observe(szene);
  }
  los();
})();
