/* Núcleo: estado, utilidades, validadores y generadores. Sin tocar el DOM salvo storage. */
var K = SC;
K.KEY = "sistema-contenido-v1";

K.$ = function(s){ return document.querySelector(s); };
K.esc = function(v){ return String(v == null ? "" : v).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); };
K.norm = function(s){ return String(s == null ? "" : s).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase(); };
K.toks = function(s){ return K.norm(s).match(/[a-z0-9]+/g) || []; };
K.slug = function(s){ return K.norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
K.coma = function(n, d){ return Number(n).toFixed(d == null ? 2 : d).replace(".", ","); };
K.uid = function(){ return "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
K.STOP = ["de","la","el","los","las","en","y","a","un","una","unos","unas","del","al","por","para","con","que","su","sus","lo","o","e","u","se","es","como","mas","sin"];

K.cuentaSeq = function(arr, seq){
  if (!seq.length) return 0;
  var n = 0;
  for (var i = 0; i + seq.length <= arr.length; i++){
    var ok = true;
    for (var j = 0; j < seq.length; j++){ if (arr[i + j] !== seq[j]) { ok = false; break; } }
    if (ok) n++;
  }
  return n;
};

K.defaults = function(){
  var pilar = function(id, nombre, pct){ return {id:id, nombre:nombre, objetivo:"", publico:"", formatos:"", porcentaje:pct, justificacion:""}; };
  var ref = function(){ return {nombre:"",tipo:"",redes:"",frecuencia:"",formatos:"",temas:"",tono:"",mejor:"",sinCubrir:""}; };
  return {
    negocio: "",
    checklist: [false,false,false,false,false,false,false,false],
    entrevista: {fecha:"", modalidad:"", grabacion:false, evidencia:"", respuestas: K.PREG.map(function(){ return ""; }), resumen:""},
    competencia: [ref(), ref(), ref()],
    pilares: [pilar("p1","Educativo",30), pilar("p2","Comunidad",25), pilar("p3","Empresas miembro",25), pilar("p4","Eventos y agenda",20)],
    tablero: [],
    palabras: [],
    marcas: [],
    marcaActiva: "",
    superDraft: {tipo:"linkedin", pilar:"", tema:"", formato:"", publico:"", objetivo:"", palabra:"", secundarias:"", intencion:"informacional", longitud:"1200"},
    seo: {palabra:"", secundarias:"", titulo:"", snippet:"", enlace:"", toc:"", articulo:"", imgfile:"", alt:"", imgdesc:""},
    tolerancia: {min:1.2, max:1.8},
    mes: ""
  };
};

K.loadState = function(){
  var base = K.defaults();
  try {
    var raw = localStorage.getItem(K.KEY);
    if (raw) { var o = JSON.parse(raw); if (o && typeof o === "object") Object.assign(base, o); }
  } catch (e) {}
  return base;
};

K.save = function(state){
  try { localStorage.setItem(K.KEY, JSON.stringify(state)); } catch (e) {}
};

K.setPath = function(obj, path, val){
  var ks = path.split("."), o = obj;
  for (var i = 0; i < ks.length - 1; i++){ if (o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; }
  o[ks[ks.length - 1]] = val;
};

K.nombreArchivo = function(state, c){
  var f = c.fecha ? c.fecha.replace(/-/g, " ") : "sin fecha";
  var r = K.REDES[c.red] ? K.REDES[c.red].nombre : "Red";
  var p = state.pilares.filter(function(x){ return x.id === c.pilar; })[0];
  var pn = p ? (p.nombre || "Sin nombre") : "Sin pilar";
  return (f + " " + r + " " + pn + " " + (c.tema || "Sin tema")).replace(/[\\\/:*?"<>|]/g, "").replace(/\s+/g, " ").trim();
};

/* ---------- Marca ---------- */
K.marcaActiva = function(state){
  var found = state.marcas.filter(function(m){ return m.id === state.marcaActiva; })[0];
  return found || state.marcas[0] || null;
};

K.revisaMarca = function(txt){
  var o;
  try { o = JSON.parse(txt); }
  catch (e) { return {ok:false, errores:["No es JSON válido: " + e.message + ". Revisa comas, comillas y llaves."], avisos:[]}; }
  if (!o || typeof o !== "object" || Array.isArray(o)) return {ok:false, errores:["El JSON debe ser un objeto entre llaves { }."], avisos:[]};
  var errores = [], avisos = [];
  K.REQ.forEach(function(k){ if (!(k in o)) errores.push("Falta la sección \"" + k + "\"."); });
  if (o.color){
    K.HEX_KEYS.forEach(function(k){
      var v = o.color[k];
      if (!v) errores.push("color." + k + " está vacío: escribe el código exacto, por ejemplo #1B1B1B.");
      else if (!/^#[0-9A-Fa-f]{6}$/.test(v)) errores.push("color." + k + " debe ser un código hexadecimal de 6 dígitos, por ejemplo #1B1B1B.");
    });
  }
  if (o.voz){
    if (!/^(tú|tu|usted)$/i.test(String(o.voz.tratamiento || ""))) errores.push("voz.tratamiento debe ser \"tú\" o \"usted\".");
    if (typeof o.voz.max_emojis_por_pieza !== "number") errores.push("voz.max_emojis_por_pieza debe ser un número.");
    if (!Array.isArray(o.voz.emojis_permitidos)) errores.push("voz.emojis_permitidos debe ser una lista, aunque esté vacía: [].");
  }
  if (o.tipografia){
    ["titulos","cuerpo"].forEach(function(k){
      if (!o.tipografia[k] || !o.tipografia[k].fuente) errores.push("tipografia." + k + ".fuente está vacía: escribe el nombre exacto de la fuente.");
    });
  }
  if (o.prohibiciones && !Array.isArray(o.prohibiciones)) errores.push("prohibiciones debe ser una lista.");
  if (o.referencias && !Array.isArray(o.referencias)) errores.push("referencias debe ser una lista.");
  var vac = [], txts = [];
  (function w(v, p){
    if (Array.isArray(v)){
      if (!v.length) vac.push(p);
      v.forEach(function(x, i){ w(x, p + "[" + i + "]"); });
    } else if (v && typeof v === "object"){
      var ks = Object.keys(v);
      if (!ks.length) vac.push(p);
      ks.forEach(function(k){ w(v[k], p ? p + "." + k : k); });
    } else if (v === "" || v === null){
      vac.push(p);
    } else if (typeof v === "string"){
      txts.push([p, v]);
    }
  })(o, "");
  if (vac.length) avisos.push("Campos vacíos: " + vac.join(", ") + ".");
  txts.forEach(function(pair){
    var hit = K.ADJ.filter(function(a){ return K.toks(pair[1]).indexOf(a) >= 0; })[0];
    if (hit) avisos.push("\"" + hit + "\" en " + pair[0] + " es un adjetivo: cámbialo por un valor concreto (código, nombre de fuente o posición).");
  });
  return {ok: errores.length === 0, errores: errores, avisos: avisos, obj: o};
};

K.brandText = function(state){
  var m = K.marcaActiva(state);
  if (!m) return "[PEGAR AQUÍ EL JSON MAESTRO: créalo en la pestaña JSON de marca]";
  return m.json.trim();
};

/* ---------- Validador SEO ---------- */
K.evalSEO = function(f, tol){
  var kw = (f.palabra || "").trim(), kwT = K.toks(kw), kwN = K.norm(kw).trim();
  var sec = (f.secundarias || "").split(",").map(function(s){ return s.trim(); }).filter(Boolean);
  var art = f.articulo || "", T = K.toks(art), total = T.length;
  var occ = K.cuentaSeq(T, kwT);
  var dens = total ? occ * kwT.length / total * 100 : 0;
  var lineas = art.split("\n").map(function(l){ return l.trim(); }).filter(Boolean);
  var H = lineas.filter(function(l){ return /^#{2,3}\s/.test(l); });
  var H2 = lineas.filter(function(l){ return /^##\s/.test(l); });
  var H1 = lineas.filter(function(l){ return /^#\s/.test(l); });
  var parrafos = lineas.filter(function(l){ return !/^#/.test(l); });
  var primero = parrafos[0] || "", ultimo = parrafos[parrafos.length - 1] || "";
  var tieneFrase = function(txt){ return kwT.length > 0 && K.cuentaSeq(K.toks(txt), kwT) > 0; };
  var mn = Number(tol.min), mx = Number(tol.max);
  var C = [];
  var add = function(t, s, d){ C.push({t:t, s:s, d:d}); };

  add("Palabra clave principal", kw ? "ok" : "fail", kw ? "«" + kw + "», " + kwT.length + " palabra(s)." : "Escribe la palabra clave principal.");
  add("Palabras clave secundarias: de 3 a 5", (sec.length >= 3 && sec.length <= 5) ? "ok" : "fail", sec.length + " escritas, separadas por comas.");

  var tl = (f.titulo || "").length;
  add("Título: de 50 a 60 caracteres", (tl >= 50 && tl <= 60) ? "ok" : "fail", tl + " caracteres.");
  var tpos = kwN ? K.norm(f.titulo || "").indexOf(kwN) : -1;
  add("Título con la palabra clave cerca del inicio",
      tpos < 0 ? "fail" : (tpos <= 30 ? "ok" : "warn"),
      tpos < 0 ? "La palabra clave no aparece en el título." : (tpos <= 30 ? "Aparece cerca del inicio." : "Aparece lejos del inicio: muévela hacia la izquierda."));

  var sl = (f.snippet || "").length;
  add("Snippet: de 140 a 160 caracteres", (sl >= 140 && sl <= 160) ? "ok" : "fail", sl + " caracteres.");
  add("Snippet con la palabra clave", tieneFrase(f.snippet || "") ? "ok" : "fail", "Debe aparecer la palabra clave en el snippet.");
  add("Snippet con invitación a leer",
      /\b(descubre|conoce|lee|aprende|entera|revisa|sigue|encuentra|explora|compara|averigua)/.test(K.norm(f.snippet || "")) ? "ok" : "warn",
      "Usa un verbo de invitación: descubre, conoce, lee, aprende…");

  var en = f.enlace || "";
  var limpio = /^[a-z0-9-]+$/.test(en) && en.indexOf("--") < 0 && !/^-|-$/.test(en);
  add("Enlace: minúsculas, sin tildes ni eñes, guiones medios", (en && limpio) ? "ok" : "fail",
      en ? (limpio ? "Formato correcto." : "Solo minúsculas sin acento, números y guiones simples.") : "Falta el enlace.");
  add("Enlace con la palabra clave", (kw && en.indexOf(K.slug(kw)) >= 0) ? "ok" : "fail", kw ? "Debe contener «" + K.slug(kw) + "»." : "Primero escribe la palabra clave.");
  var relleno = en.split("-").filter(function(w){ return K.STOP.indexOf(w) >= 0 && kwT.indexOf(w) < 0; });
  add("Enlace sin palabras de relleno", relleno.length ? "warn" : "ok", relleno.length ? "Quita: " + relleno.join(", ") + "." : "Sin palabras de relleno.");
  add("Enlace corto: máximo 60 caracteres", en.length <= 60 ? "ok" : "warn", en.length + " caracteres.");

  var tocItems = (f.toc || "").split("\n").map(function(l){ return l.trim(); }).filter(function(l){ return /^(-|\*|\d+[.)])\s/.test(l); });
  add("Tabla de contenido: un ítem por cada H2 y H3",
      (H.length && tocItems.length === H.length) ? "ok" : "warn",
      tocItems.length + " ítems en la tabla; " + H.length + " subtítulos H2 y H3 en el artículo.");

  add("Artículo: mínimo 100 palabras", total >= 100 ? "ok" : "fail", total + " palabras.");
  add("Un solo H1", H1.length === 1 ? "ok" : "fail", H1.length + " encabezado(s) H1.");
  add("Subtítulos H2 y H3", H2.length ? "ok" : "fail", H2.length + " H2 y " + (H.length - H2.length) + " H3.");
  add("Palabra clave en el primer párrafo", tieneFrase(primero) ? "ok" : "fail", primero ? "Revisa el primer párrafo." : "No hay párrafo.");
  add("Palabra clave en al menos un subtítulo", H.some(tieneFrase) ? "ok" : "fail", "Debe aparecer en un H2 o H3.");
  add("Palabra clave en el cierre", tieneFrase(ultimo) ? "ok" : "fail", "Debe aparecer en el último párrafo.");
  var dentro = dens >= mn && dens <= mx;
  add("Densidad dentro de " + K.coma(mn) + " % a " + K.coma(mx) + " %", dentro ? "ok" : "fail",
      occ + " aparición(es) de " + kwT.length + " palabra(s) en " + total + " palabras: " + K.coma(dens) + " %.");

  var fi = f.imgfile || "", base = fi.replace(/\.[a-z0-9]+$/i, "");
  add("Nombre de imagen con la palabra clave", (kwT.length && K.slug(base).indexOf(K.slug(kw)) >= 0) ? "ok" : "fail", fi ? "«" + fi + "»" : "Falta el nombre de archivo.");
  add("Nombre de imagen con extensión de imagen", /\.(jpe?g|png|webp)$/i.test(fi) ? "ok" : "warn", "Termina en .jpg, .png o .webp.");
  var alt = f.alt || "";
  add("Texto alt: de 1 a 125 caracteres", (alt.length >= 1 && alt.length <= 125) ? "ok" : "fail", alt.length + " caracteres (máximo 125).");
  var fr = (f.imgdesc || "").split(/[.!?]+/).map(function(x){ return x.trim(); }).filter(Boolean).length;
  add("Descripción de la imagen: 1 o 2 frases", (fr >= 1 && fr <= 2) ? "ok" : "fail", fr + " frase(s).");

  var NA = K.norm(art);
  var rel = K.RELLENO.filter(function(p){ return NA.indexOf(p) >= 0; });
  add("Sin frases de relleno", rel.length ? "warn" : "ok", rel.length ? "Revisa: " + rel.join(", ") + "." : "No se encontraron muletillas de la lista.");
  var campos = [f.palabra, f.secundarias, f.titulo, f.snippet, f.enlace, f.toc, f.articulo, (f.imgfile && f.alt) ? "x" : "", f.imgdesc].filter(Boolean).length;
  add("Los nueve campos completos", campos === 9 ? "ok" : "warn", campos + " de 9.");

  return {
    checks: C,
    fails: C.filter(function(c){ return c.s === "fail"; }).length,
    warns: C.filter(function(c){ return c.s === "warn"; }).length,
    total: total, occ: occ, dens: dens, min: mn, max: mx
  };
};

/* ---------- Analizador de la salida del superprompt ---------- */
K.CAMPOS = [
  ["palabra", /^palabra clave principal\s*:/],
  ["secundarias", /^palabras clave secundarias\s*:/],
  ["titulo", /^titulo\s*:/],
  ["snippet", /^(snippet|meta ?descripcion)\s*:/],
  ["enlace", /^(enlace|slug|url)( seo friendly)?\s*:/],
  ["toc", /^tabla de contenido( \(toc\))?\s*:/],
  ["articulo", /^articulo\s*:/],
  ["imgfile", /^nombre de archivo( de imagen)?\s*:/],
  ["alt", /^texto alt\s*:/],
  ["imgdesc", /^descripcion de la imagen\s*:/],
  ["control", /^control de densidad\s*:/]
];

K.parseSalida = function(text){
  var out = {}, cur = null;
  String(text).split(/\r?\n/).forEach(function(raw){
    var clean = raw.replace(/\*\*/g, "").replace(/^[\s#>*\-]*(\d+[.)]\s*)?/, "");
    var n = K.norm(clean).trim();
    var hit = null;
    for (var i = 0; i < K.CAMPOS.length; i++){ if (K.CAMPOS[i][1].test(n)) { hit = K.CAMPOS[i][0]; break; } }
    if (hit){
      cur = hit;
      var idx = clean.indexOf(":");
      out[cur] = ((out[cur] ? out[cur] + "\n" : "") + clean.slice(idx + 1)).trim();
    } else if (cur){
      out[cur] = (out[cur] ? out[cur] + "\n" : "") + raw;
    }
  });
  return out;
};

/* ---------- Generadores de superprompts ---------- */
K.buildSocial = function(state){
  var d = state.superDraft, R = K.REDES[d.tipo];
  var F = R.formatos.filter(function(f){ return f.nombre === (d.formato || R.formatos[0].nombre); })[0] || R.formatos[0];
  var pil = state.pilares.filter(function(p){ return p.id === d.pilar; })[0];
  var cl = (state.negocio || "").trim() || "[NOMBRE DEL NEGOCIO]";
  var pub = (d.publico || "").trim() || (pil && pil.publico) || R.publicoDefault;
  var obj = (d.objetivo || "").trim() || (pil && pil.objetivo) || "[OBJETIVO DE LA PIEZA]";
  var tema = (d.tema || "").trim() || "[ESCRIBE EL TEMA]";
  var L = [];
  L.push("# SUPERPROMPT " + R.nombre.toUpperCase() + (pil ? " · " + pil.nombre.toUpperCase() : ""), "");
  L.push("Pega este bloque completo en tu herramienta de IA. Lo que cambia en cada uso es el TEMA. Sustituye cada texto entre corchetes por tu contenido.", "");
  L.push("## 1. ROL", "Eres la persona que escribe las redes de " + cl + ". Eres " + R.rol + ". Escribes para " + pub + ". No eres un asistente: escribes como alguien del equipo que conoce el sector.", "");
  L.push("## 2. MARCA", "Usa estos valores de línea gráfica tal cual. Si un dato no está aquí, no lo inventes.", "```json", K.brandText(state), "```", "");
  L.push("## 3. PILAR Y OBJETIVO", "Pilar: " + (pil ? pil.nombre : "[PILAR]") + ".", "Objetivo del pilar: " + (pil && pil.objetivo ? pil.objetivo : "[OBJETIVO DEL PILAR]") + ".", "Objetivo de esta pieza: " + obj + ".", "Público de esta pieza: " + pub + ".", "");
  L.push("## 4. TEMA", "TEMA: «" + tema + "»", "(Solo cambia el texto entre comillas cada vez.)", "");
  L.push("## 5. FORMATO Y REGLAS DE " + R.nombre.toUpperCase(), "Formato de esta pieza: " + F.nombre + ".", "Medidas y formatos:");
  R.medidas.forEach(function(x){ L.push("- " + x); });
  L.push("Longitud:");
  R.longitud.forEach(function(x){ L.push("- " + x); });
  L.push("Hashtags: " + R.hashtags, "Hábitos de la plataforma:");
  R.habitos.forEach(function(x){ L.push("- " + x); });
  L.push("Fuentes de estos datos (verificar antes de usar):");
  R.fuentes.forEach(function(p){ L.push("- " + p[0] + ": " + p[1]); });
  L.push("", "## 6. REGLAS PARA QUE NO PAREZCA IA");
  K.ANTI_IA.forEach(function(x){ L.push("- " + x); });
  L.push("", "## 7. ENTREGA EXACTA", "Devuelve solo lo siguiente, en este orden, sin texto antes ni después:");
  F.entrega.forEach(function(x, i){ L.push((i + 1) + ". " + x); });
  return L.join("\n");
};

K.buildSEO = function(state){
  var d = state.superDraft, pil = state.pilares.filter(function(p){ return p.id === d.pilar; })[0];
  var cl = (state.negocio || "").trim() || "[NOMBRE DEL NEGOCIO]";
  var kw = (d.palabra || "").trim() || "[PALABRA CLAVE PRINCIPAL]";
  var n = K.toks(kw).length || 1, lon = parseInt(d.longitud, 10) || 1200;
  var apar = Math.max(1, Math.round(lon * 0.015 / n));
  var pub = (d.publico || "").trim() || (pil && pil.publico) || "[PÚBLICO DEL ARTÍCULO]";
  var intencion = d.intencion || "informacional";
  var L = [];
  L.push("# SUPERPROMPT ARTÍCULO SEO", "", "Pega este bloque completo en tu herramienta de IA. Cambia solo el texto entre comillas en TAREA. Sustituye cada texto entre corchetes por tu contenido.", "");
  L.push("## ROL", "Eres redactor SEO del " + cl + ". Escribes para " + pub + ", en español, con voz de persona del sector. Escribes para que se lea bien primero y para el buscador después.", "");
  L.push("## CONTEXTO Y MARCA (JSON maestro, no lo modifiques)", "```json", K.brandText(state), "```", "");
  L.push("## TAREA",
    "TEMA: «" + ((d.tema || "").trim() || "[TEMA]") + "»",
    "PALABRA CLAVE PRINCIPAL: «" + kw + "»",
    "PALABRAS CLAVE SECUNDARIAS: «" + ((d.secundarias || "").trim() || "[3 A 5 RELACIONADAS: propónlas tú]") + "»",
    "PÚBLICO: «" + pub + "»",
    "INTENCIÓN DE BÚSQUEDA: «" + intencion + "»",
    "LONGITUD: «" + lon + " palabras»", "");
  L.push("## REGLAS DE REDACCIÓN",
    "- Un solo H1 con el título. Subtítulos H2 y H3 para dividir el texto.",
    "- La palabra clave principal aparece en el primer párrafo, en al menos un subtítulo y en el cierre.",
    "- Densidad objetivo de 1,5 %: unas " + apar + " apariciones en un texto de " + lon + " palabras (clave de " + n + " palabra(s)). Cuenta las apariciones antes de entregar.",
    "- Mínimo 100 palabras.",
    "- Escribe la clave tal cual. Si una frase suena forzada por la clave, reescríbela.",
    "- Frases de longitud variada. Párrafos de cuatro líneas como máximo.", "");
  L.push("## REGLAS CONTRA RELLENO Y DATOS INVENTADOS",
    "- Cada sección aporta algo concreto del tema. No repitas una idea con otras palabras para llegar a la longitud.",
    "- Prohibido: \"en el mundo actual\", \"en la era digital\", \"sin duda\", \"cabe destacar\", \"es importante destacar\", \"en conclusión\", \"hoy en día\", \"innovador\", \"revolucionario\".",
    "- No inventes cifras, fechas, nombres, estadísticas ni citas. Si falta un dato, escribe [FALTA DATO: qué dato hace falta].", "");
  L.push("## FORMATO EXACTO DE ENTREGA", "Devuelve solo lo siguiente, en este orden, con estas etiquetas exactas:",
    "1. PALABRA CLAVE PRINCIPAL: [la clave]",
    "2. PALABRAS CLAVE SECUNDARIAS: [de 3 a 5, separadas por comas]",
    "3. TÍTULO: [de 50 a 60 caracteres; la clave lo más cerca posible del inicio]",
    "4. SNIPPET: [de 140 a 160 caracteres; la clave y una invitación clara a leer]",
    "5. ENLACE: [minúsculas, sin tildes ni eñes, sin palabras de relleno, palabras separadas por guion medio]",
    "6. TABLA DE CONTENIDO: [una línea con guion por cada H2 y H3]",
    "7. ARTÍCULO: [texto completo en Markdown, con un H1, H2 y H3]",
    "8. NOMBRE DE ARCHIVO DE IMAGEN: [descriptivo, con la clave, en minúsculas con guiones, terminado en .jpg]",
    "   TEXTO ALT: [máximo 125 caracteres; describe lo que se ve]",
    "9. DESCRIPCIÓN DE LA IMAGEN: [una o dos frases]",
    "CONTROL DE DENSIDAD: palabras: [N] | apariciones: [N] | densidad: [X] %");
  return L.join("\n");
};
