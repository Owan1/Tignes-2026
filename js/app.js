// Pinta la web a partir de window.VIAJE (data/viaje.js).
(function () {
  "use strict";
  var V = window.VIAJE;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function chips(list, cls) {
    var box = el("div", cls);
    list.forEach(function (n) { box.appendChild(el("span", null, n)); });
    return box;
  }

  // Cuenta atrás
  function countdown() {
    var start = new Date(V.fechas.salida).getTime();
    var end = new Date(V.fechas.fin).getTime();
    var E = { d: $("d"), h: $("h"), m: $("m"), s: $("s") };
    var msg = $("msg");
    function setMsg(pre, big) {
      msg.textContent = pre;
      msg.appendChild(el("b", "grad-text", big));
    }
    function tick() {
      var now = Date.now(), diff = start - now;
      if (diff <= 0) {
        E.d.textContent = E.h.textContent = E.m.textContent = E.s.textContent = "00";
        if (now < end) setMsg("", "¡ESTAMOS EN TIGNES!");
        else setMsg("Hasta ", "TIGNES 2027");
        return;
      }
      var s = Math.floor(diff / 1000);
      E.d.textContent = pad(Math.floor(s / 86400));
      E.h.textContent = pad(Math.floor((s % 86400) / 3600));
      E.m.textContent = pad(Math.floor((s % 3600) / 60));
      E.s.textContent = pad(s % 60);
      setTimeout(tick, 1000 - (now % 1000));
    }
    tick();
  }

  function snow() {
    if (reduce) return;
    var box = $("snow");
    for (var i = 0; i < 60; i++) {
      var f = el("span", "flake");
      var z = 2 + Math.random() * 5;
      f.style.left = Math.random() * 100 + "%";
      f.style.width = f.style.height = z + "px";
      f.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      f.style.setProperty("--dx", Math.random() * 100 - 50 + "px");
      f.style.animationDuration = 9 + Math.random() * 12 + "s";
      f.style.animationDelay = -Math.random() * 20 + "s";
      box.appendChild(f);
    }
  }

  function marquee() {
    // Dos filas en sentidos opuestos; la segunda empieza a mitad del grupo
    var box = $("marquee"), g = V.grupo, mid = Math.ceil(g.length / 2);
    [g, g.slice(mid).concat(g.slice(0, mid))].forEach(function (names, i) {
      var t = el("div", "track" + (i ? " rev" : ""));
      names.concat(names).forEach(function (n) { t.appendChild(el("span", null, n)); });
      box.appendChild(t);
    });
  }

  function cifras() {
    var box = $("stats");
    V.cifras.forEach(function (c) {
      var d = el("div");
      d.appendChild(el("b", c.destacado ? "grad-text" : null, c.n));
      d.appendChild(el("span", null, c.t));
      box.appendChild(d);
    });
  }

  function coches() {
    var box = $("waves");
    V.coches.forEach(function (ola) {
      var day = el("div", "day");
      var h = el("h3", "rv", ola.dia);
      h.appendChild(el("small", null, ola.nota));
      day.appendChild(h);
      var t = el("div", "tickets");
      ola.coches.forEach(function (c) {
        var a = el("article", "ticket rv");
        var top = el("div", "t-top");
        var left = el("div");
        left.appendChild(el("h4", null, c.nombre));
        if (c.portaesquis === true) left.appendChild(el("span", "badge", "Portaesquís"));
        if (c.portaesquis === false) left.appendChild(el("span", "badge no", "Sin portaesquís"));
        if (c.externo) left.appendChild(el("span", "badge no", "Coche amigo"));
        var time = el("div", "t-time", c.hora);
        time.appendChild(el("small", null, ola.dia.split(" ")[0].toLowerCase()));
        top.appendChild(left); top.appendChild(time);
        a.appendChild(top);
        a.appendChild(chips(c.gente, "pax"));
        t.appendChild(a);
      });
      day.appendChild(t);
      box.appendChild(day);
    });
    var rules = $("rules");
    V.normasCoches.forEach(function (r, i) {
      var d = el("div", "rule rv");
      d.appendChild(el("b", null, pad(i + 1)));
      d.appendChild(el("h4", null, r.t));
      d.appendChild(el("p", null, r.p));
      rules.appendChild(d);
    });
    $("skis").textContent = V.notaEsquis;
    if (/^https:\/\//.test(V.tricount || "")) {
      var tc = el("a", "btn dark rv", "Abrir el Tricount ↗");
      tc.href = V.tricount; tc.target = "_blank"; tc.rel = "noopener";
      var tb = el("div", "btns");
      tb.appendChild(tc);
      $("skis").after(tb);
    }
  }

  function mapsLinks() {
    document.querySelectorAll("[data-maps]").forEach(function (a) {
      a.href = V.residencias[a.getAttribute("data-maps")].maps;
    });
  }

  function pisos() {
    var box = $("lodges");
    V.pisos.forEach(function (p) {
      var res = V.residencias[p.residencia];
      var a = el("article", "lodge rv");
      var pics = el("div", "pics");
      p.fotos.forEach(function (f) {
        var w = el("div");
        var img = el("img");
        img.src = f[0]; img.alt = f[1]; img.loading = "lazy";
        w.appendChild(img); pics.appendChild(w);
      });
      var txt = el("div", "txt");
      txt.appendChild(el("p", "res", res.nombre));
      var h = el("h3", null, p.nombre);
      h.appendChild(el("em", null, p.resumen));
      txt.appendChild(h);
      txt.appendChild(el("p", "spec", p.detalle));
      txt.appendChild(chips(p.gente, "chips"));
      var b = el("div", "btns");
      var link = el("a", "btn ghost", "Cómo llegar ↗");
      link.href = res.maps; link.target = "_blank"; link.rel = "noopener";
      b.appendChild(link); txt.appendChild(b);
      a.appendChild(pics); a.appendChild(txt);
      box.appendChild(a);
    });
    $("amen").textContent = V.notaPisos;
  }

  function comidas() {
    var box = $("days");
    V.comidas.forEach(function (c) {
      var d = el("div", "d" + (c.destacado ? " star" : ""));
      d.appendChild(el("div", "dn", c.n));
      d.appendChild(el("div", "dw", c.dia));
      d.appendChild(el("div", "k", "Comida"));
      d.appendChild(el("div", "v", c.comida));
      d.appendChild(el("div", "k", "Cena"));
      d.appendChild(el("div", "v", c.cena));
      box.appendChild(d);
    });
    $("bf-text").textContent = " " + V.desayuno;
  }

  // Lista con casillas que se guardan en el móvil (compra y equipaje)
  function checklist(boxId, data, KEY) {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
    function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }
    var box = $(boxId);
    Object.keys(data).forEach(function (cat) {
      var card = el("div", "list rv");
      var hd = el("header");
      hd.appendChild(el("h4", null, cat));
      var ct = el("span", "ct");
      hd.appendChild(ct);
      card.appendChild(hd);
      var bar = el("div", "bar"), fill = el("i");
      bar.appendChild(fill); card.appendChild(bar);
      var boxes = [];
      function upd() {
        var n = boxes.filter(function (b) { return b.checked; }).length;
        ct.textContent = n + "/" + boxes.length;
        fill.style.width = (n / boxes.length) * 100 + "%";
      }
      data[cat].forEach(function (item) {
        var key = cat + "|" + item;
        var lab = el("label");
        var cb = el("input"); cb.type = "checkbox"; cb.checked = !!saved[key];
        cb.addEventListener("change", function () { saved[key] = cb.checked; save(); upd(); });
        boxes.push(cb);
        lab.appendChild(cb); lab.appendChild(el("span", null, item));
        card.appendChild(lab);
      });
      upd();
      box.appendChild(card);
    });
  }

  function pasos(boxId, list) {
    var how = $(boxId);
    list.forEach(function (s, i) {
      var d = el("div", "rv");
      d.appendChild(el("b", "grad-text", pad(i + 1)));
      d.appendChild(el("h4", null, s.t));
      d.appendChild(el("p", null, s.p));
      how.appendChild(d);
    });
  }

  function compra() {
    checklist("shop", V.compra, "tignes26-compra");
    pasos("how", V.pasosCompra);
    $("diet").textContent = V.notaDietas;
  }

  function equipaje() {
    checklist("pack", V.equipaje, "tignes26-equipaje");
    pasos("pack-how", V.pasosEquipaje);
  }

  function reveal() {
    var els = document.querySelectorAll(".rv");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function activeNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = [].slice.call(document.querySelectorAll(".nav ul a"));
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + e.target.id;
          a.classList.toggle("on", on);
          if (on) {
            // En móvil el menú se desplaza: centra la sección activa
            var ul = a.closest("ul");
            ul.scrollTo({ left: a.offsetLeft - ul.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) io.observe(s);
    });
  }

  countdown();
  snow();
  marquee();
  cifras();
  coches();
  mapsLinks();
  pisos();
  comidas();
  compra();
  equipaje();
  reveal();
  activeNav();
})();
