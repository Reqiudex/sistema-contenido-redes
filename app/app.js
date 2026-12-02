/* App: estado, navegación por hash, eventos, acciones y vistas en vivo. */
(function(){
  "use strict";
  var K = SC, E = K.esc;
  var state = K.loadState();
  if (!state.imagen) state.imagen = K.imgDef();
  var ui = {filtro: {red: "", pilar: ""}};
  var cur = "inicio";
  var pending = null;
  var app = document.getElementById("app");

  function save(){ K.save(state); }

  function msg(id, text, kind){
    var el = document.getElementById(id);
    if (el){ el.className = "msg " + (kind || ""); el.textContent = text; }
    else pending = {id: id, text: text, kind: kind};
  }
  function conMensaje(id, text, kind){ pending = {id: id, text: text, kind: kind}; render(); }

  function flash(btn, t){
    if (!btn) return;
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = t;
    setTimeout(function(){ btn.textContent = btn.dataset.label; }, 1600);
  }

  function copia(text, btn){
    var fallback = function(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      flash(btn, ok ? "Copiado" : "Selecciona el texto y cópialo");
    };
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ flash(btn, "Copiado"); }, fallback);
    } else fallback();
  }

  function dosPasos(btn, fn){
    if (btn.dataset.armed === "1"){ fn(); return; }
    btn.dataset.armed = "1";
    btn.dataset.label = btn.textContent;
    btn.textContent = "Confirmar";
    setTimeout(function(){
      if (btn.isConnected){ btn.dataset.armed = ""; btn.textContent = btn.dataset.label; }
    }, 3000);
  }

  function updateBrand(){
    var el = document.getElementById("brand-sub");
    if (el) el.textContent = state.negocio || "Tu marca";
  }

  /* ---------- Vistas en vivo ---------- */
  var LIVE = {};

  LIVE.pilares = function(){
    var el = document.getElementById("pil-res"); if (!el) return;
    var pct = state.pilares.reduce(function(a, p){ return a + (+p.porcentaje || 0); }, 0);
    var n = state.pilares.length;
    var pills = [];
    if (n < 4 || n > 6) pills.push("<span class=\"pill warn\">Deben ser de 4 a 6 pilares</span>");
    if (pct !== 100) pills.push("<span class=\"pill warn\">Los porcentajes deben sumar 100</span>");
    if (!pills.length) pills.push("<span class=\"pill ok\">Pilares listos</span>");
    el.innerHTML = "<div class=\"metrics\">"
      + "<div class=\"metric\"><b>" + n + "</b><span>Pilares (meta: de 4 a 6)</span></div>"
      + "<div class=\"metric\"><b>" + pct + " %</b><span>Suma de porcentajes (meta: 100 %)</span></div>"
      + "<div class=\"metric\"><b>" + state.tablero.length + "</b><span>Ideas en el tablero</span></div>"
      + "</div><p>" + pills.join(" ") + "</p>";
  };

  LIVE.tablero = function(){
    document.querySelectorAll("[data-nombre]").forEach(function(el){
      var c = state.tablero[+el.dataset.nombre];
      if (c) el.textContent = K.nombreArchivo(state, c);
    });
  };

  LIVE.superprompts = function(){
    var out = document.getElementById("super-out"); if (!out) return;
    out.value = state.superDraft.tipo === "seo" ? K.buildSEO(state) : K.buildSocial(state);
    var st = document.getElementById("super-estado");
    var m = K.marcaActiva(state), t, k;
    if (!m){ t = "Sin JSON maestro: el bloque Marca tendrá un recordatorio. Créalo en JSON de marca."; k = "warn"; }
    else {
      var r = K.revisaMarca(m.json);
      if (!r.ok){ t = "El JSON de la marca tiene errores. Corrígelos en JSON de marca."; k = "fail"; }
      else { t = "Marca usada: " + (m.nombre || "sin nombre"); k = "ok"; }
    }
    st.className = "pill " + k; st.textContent = t;
  };

  LIVE.seo = function(){
    var el = document.getElementById("seo-res"); if (!el) return;
    var r = K.evalSEO(state.seo, state.tolerancia);
    var LBL = {ok: "Cumple", fail: "No cumple", warn: "Revisar"};
    el.innerHTML = "<div class=\"metrics\">"
      + "<div class=\"metric\"><b>" + r.total + "</b><span>Palabras del artículo</span></div>"
      + "<div class=\"metric\"><b>" + r.occ + "</b><span>Apariciones de la clave</span></div>"
      + "<div class=\"metric\"><b>" + K.coma(r.dens) + " %</b><span>Densidad</span></div>"
      + "<div class=\"metric\"><b>" + K.coma(r.min) + " a " + K.coma(r.max) + " %</b><span>Tolerancia</span></div>"
      + "</div>"
      + "<p style=\"margin-top:12px\"><span class=\"pill " + (r.fails ? "fail" : "ok") + "\">"
      + (r.fails ? "No cumple: " + r.fails + " criterio(s) por corregir" : "Cumple todos los criterios obligatorios")
      + "</span>" + (r.warns ? " <span class=\"pill warn\">" + r.warns + " aviso(s)</span>" : "") + "</p>"
      + "<ul class=\"checks\">" + r.checks.map(function(c){
          return "<li><span class=\"pill " + c.s + "\">" + LBL[c.s] + "</span><div><b>" + E(c.t) + "</b><div class=\"hint\">" + E(c.d) + "</div></div></li>";
        }).join("") + "</ul>";
  };

  LIVE.marca = function(){
    var el = document.getElementById("marca-res"); if (!el) return;
    var m = K.marcaActiva(state);
    if (!m){ el.innerHTML = "<h2>Validación</h2><p class=\"muted\">Crea o elige una marca para validarla.</p>"; return; }
    var r = K.revisaMarca(m.json);
    var estado = r.ok ? (r.avisos.length ? "<span class=\"pill warn\">JSON válido, con avisos</span>" : "<span class=\"pill ok\">JSON válido y completo</span>") : "<span class=\"pill fail\">Todavía no es válido</span>";
    var lista = function(arr, k){ return arr.map(function(x){ return "<li><span class=\"pill " + k + "\">" + (k === "fail" ? "Error" : "Aviso") + "</span> " + E(x) + "</li>"; }).join(""); };
    el.innerHTML = "<h2>Validación</h2><p>" + estado + "</p>"
      + "<ul class=\"ul-plain\" style=\"list-style:none;padding-left:0\">" + lista(r.errores, "fail") + lista(r.avisos, "warn") + "</ul>"
      + "<p class=\"hint\">Esta revisión comprueba la estructura obligatoria. Antes de usarlo, pásalo también por un validador de sintaxis JSON.</p>";
  };

  LIVE.imagenes = function(){ K.liveImagenes(state); };

  function live(){ if (LIVE[cur]) LIVE[cur](); }

  /* ---------- Render y ruteo ---------- */
  function render(){
    app.innerHTML = K.V[cur](state, ui);
    if (pending){ var p = pending; pending = null; msg(p.id, p.text, p.kind); }
    live();
  }

  function route(){
    var h = (location.hash || "").replace(/^#/, "");
    cur = K.SECC.some(function(s){ return s[0] === h; }) ? h : "inicio";
    document.querySelectorAll("#nav a").forEach(function(a){
      var on = a.dataset.id === cur;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    render();
  }

  /* ---------- Eventos ---------- */
  function onInput(e){
    var t = e.target;
    if (t.dataset && t.dataset.filter){ ui.filtro[t.dataset.filter] = t.value; render(); return; }
    var p = t.dataset ? t.dataset.bind : null;
    if (!p) return;
    var v;
    if (t.type === "checkbox") v = t.checked;
    else if (t.hasAttribute("data-num")) v = parseFloat(String(t.value).replace(",", ".")) || 0;
    else v = t.value;
    K.setPath(state, p, v);
    save();
    if (p === "negocio") updateBrand();
    if (t.hasAttribute("data-rerender")) render(); else live();
  }

  function onClick(e){
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b || b.disabled) return;
    var f = ACT[b.dataset.act];
    if (f) f(b);
  }

  var ACT = {
    "ref-add": function(){
      if (state.competencia.length >= 5){ conMensaje("ref-msg", "Son 5 referentes como máximo.", "fail"); return; }
      state.competencia.push({nombre:"",tipo:"",redes:"",frecuencia:"",formatos:"",temas:"",tono:"",mejor:"",sinCubrir:""});
      save(); render();
    },
    "ref-del": function(b){ dosPasos(b, function(){ state.competencia.splice(+b.dataset.idx, 1); save(); render(); }); },
    "pil-add": function(){
      if (state.pilares.length >= 6){ conMensaje("pil-msg", "Son 6 pilares como máximo.", "fail"); return; }
      state.pilares.push({id:K.uid(), nombre:"", objetivo:"", publico:"", formatos:"", porcentaje:0, justificacion:""});
      save(); render();
    },
    "pil-del": function(b){ dosPasos(b, function(){ state.pilares.splice(+b.dataset.idx, 1); save(); render(); }); },
    "card-add": function(){
      var tema = document.getElementById("new-tema").value.trim();
      if (!tema){ msg("tab-msg", "Escribe el tema de la idea.", "fail"); return; }
      state.tablero.push({
        id: K.uid(), tema: tema,
        red: document.getElementById("new-red").value,
        pilar: document.getElementById("new-pilar").value,
        fecha: document.getElementById("new-fecha").value,
        estado: "ideas", texto: ""
      });
      save();
      conMensaje("tab-msg", "Idea agregada en Ideas.", "ok");
    },
    "card-del": function(b){ dosPasos(b, function(){ state.tablero.splice(+b.dataset.idx, 1); save(); render(); }); },
    "card-copia": function(b){ var c = state.tablero[+b.dataset.idx]; if (c) copia(K.nombreArchivo(state, c), b); },
    "card-super": function(b){
      var c = state.tablero[+b.dataset.idx]; if (!c) return;
      state.superDraft = Object.assign({}, state.superDraft, {tipo: c.red, pilar: c.pilar, tema: c.tema, formato: ""});
      save();
      location.hash = "superprompts";
    },
    "sup-tipo": function(b){ state.superDraft.tipo = b.dataset.val; state.superDraft.formato = ""; save(); render(); },
    "sup-copia": function(b){ copia(document.getElementById("super-out").value, b); },
    "sup-idea": function(){
      var d = state.superDraft;
      state.tablero.push({id: K.uid(), tema: (d.tema || "").trim() || "Sin tema", red: d.tipo, pilar: d.pilar, fecha: "", estado: "ideas", texto: ""});
      save();
      conMensaje("sup-msg", "Guardado en Tablero, columna Ideas.", "ok");
    },
    "seo-parse": function(){
      var o = K.parseSalida(document.getElementById("seo-paste").value);
      if (!Object.keys(o).length){
        conMensaje("seo-msg", "No encontré las etiquetas del superprompt (PALABRA CLAVE PRINCIPAL, TÍTULO…). Pega la salida completa.", "fail");
        return;
      }
      var q = function(s){ return (s || "").replace(/^[«"'“”]+|[»"'“”]+$/g, "").trim(); };
      var S = state.seo;
      if (o.palabra) S.palabra = q(o.palabra);
      if (o.secundarias) S.secundarias = q(o.secundarias);
      if (o.titulo) S.titulo = q(o.titulo);
      if (o.snippet) S.snippet = q(o.snippet);
      if (o.enlace) S.enlace = q(o.enlace);
      if (o.toc) S.toc = o.toc;
      if (o.articulo) S.articulo = o.articulo.split("\n").filter(function(l){ return !/^\s*```/.test(l); }).join("\n");
      if (o.imgfile) S.imgfile = q(o.imgfile);
      if (o.alt) S.alt = q(o.alt);
      if (o.imgdesc) S.imgdesc = q(o.imgdesc);
      save();
      conMensaje("seo-msg", "Campos llenados desde la salida. Revisa los criterios.", "ok");
    },
    "seo-clear": function(){
      state.seo = K.defaults().seo; save();
      conMensaje("seo-msg", "Campos vaciados.", "ok");
    },
    "kw-add": function(){ state.palabras.push({palabra:"", intencion:"", herramienta:"", decision:"", fecha:""}); save(); render(); },
    "kw-del": function(b){ dosPasos(b, function(){ state.palabras.splice(+b.dataset.idx, 1); save(); render(); }); },
    "marca-nueva": function(){
      var m = {id: K.uid(), nombre: "Nueva marca", json: JSON.stringify(K.PLANTILLA, null, 2)};
      state.marcas.push(m); state.marcaActiva = m.id; save(); render();
    },
    "marca-ejemplo": function(){
      var m = {id: K.uid(), nombre: "Ejemplo: CERICE 360", json: JSON.stringify(K.EJEMPLO, null, 2)};
      var m2 = {id: K.uid(), nombre: "Ejemplo: Cherry Tech", json: JSON.stringify(K.EJEMPLO2, null, 2)};
      state.marcas.push(m, m2); state.marcaActiva = m.id; save(); render();
    },
    "marca-formato": function(){
      var m = K.marcaActiva(state); if (!m) return;
      try { m.json = JSON.stringify(JSON.parse(m.json), null, 2); save(); render(); }
      catch (e){ conMensaje("marca-msg", "No se puede dar formato: el JSON tiene errores de sintaxis.", "fail"); }
    },
    "marca-copia": function(b){ var m = K.marcaActiva(state); if (m) copia(m.json, b); },
    "marca-borrar": function(b){
      var m = K.marcaActiva(state); if (!m) return;
      dosPasos(b, function(){
        state.marcas = state.marcas.filter(function(x){ return x.id !== m.id; });
        state.marcaActiva = state.marcas[0] ? state.marcas[0].id : "";
        save(); render();
      });
    },
    "copia-arbol": function(b){ copia(document.getElementById("arbol").textContent, b); },
    "backup-copia": function(b){ copia(JSON.stringify(state, null, 2), b); },
    "backup-importa": function(){
      var txt = document.getElementById("restore").value;
      var o;
      try { o = JSON.parse(txt); } catch (e){ msg("backup-msg", "El respaldo no es válido: " + e.message, "fail"); return; }
      if (!o || typeof o !== "object" || !Array.isArray(o.pilares)){ msg("backup-msg", "Ese texto no parece un respaldo de este sistema.", "fail"); return; }
      state = Object.assign(K.defaults(), o); save(); updateBrand();
      conMensaje("backup-msg", "Respaldo restaurado.", "ok");
    },
    "img-quitar-fondo": function(){
      K.imgRef.fondo = null;
      msg("img-msg", "Foto de fondo quitada. Se usa el color de la marca.", "ok");
      live();
    },
    "img-copia-prompt": function(b){ copia(document.getElementById("img-prompt").value, b); },
    "card-brief": function(b){ var c = state.tablero[+b.dataset.idx]; if (c) copia(K.brief(state, c), b); },
    "neg-carga": function(){
      var N = K.NEGOCIO;
      state.entrevista.respuestas = N.respuestas.slice();
      state.entrevista.resumen = N.resumen;
      state.entrevista.evidencia = N.evidencia;
      if (!state.negocio) state.negocio = N.nombre;
      save(); updateBrand();
      conMensaje("neg-msg", "Diagnóstico de ejemplo cargado. Revísalo y ajústalo a tu negocio.", "ok");
    },
    "neg-pilares": function(b){
      dosPasos(b, function(){
        state.pilares = K.NEGOCIO.pilares.map(function(p){ return Object.assign({}, p, {id: K.uid()}); });
        save(); render();
      });
    },
    "reset": function(b){
      dosPasos(b, function(){ state = K.defaults(); save(); updateBrand(); render(); });
    }
  };

  function onArchivo(e){
    var id = e.target && e.target.id;
    if (id !== "img-fondo" && id !== "img-logo") return;
    K.cargaImagen(id === "img-fondo" ? "fondo" : "logo", e.target.files[0], function(ok){
      msg("img-msg", ok ? "Imagen cargada." : "No pude leer ese archivo. Prueba con JPG o PNG.", ok ? "ok" : "fail");
      live();
    });
  }

  /* ---------- Arranque ---------- */
  document.addEventListener("input", onInput);
  document.addEventListener("change", onInput);
  document.addEventListener("change", onArchivo);
  document.addEventListener("click", onClick);
  window.addEventListener("hashchange", route);
  document.getElementById("nav").innerHTML = K.SECC.map(function(s){
    return "<a href=\"#" + s[0] + "\" data-id=\"" + s[0] + "\">" + s[1] + "</a>";
  }).join("");
  updateBrand();
  route();
})();
