/* Imágenes: una idea, todos los formatos. Dibuja con canvas y muestra cada pieza como imagen (clic derecho → guardar). */
(function(){
  var K = SC, E = K.esc;
  K.IMG_FORMATOS = [
    {id:"ig-feed",   nombre:"Instagram feed 4:5",              w:1080, h:1350},
    {id:"vertical",  nombre:"Reel, historia y TikTok 9:16",    w:1080, h:1920},
    {id:"cuadro",    nombre:"Cuadrado 1:1 (Instagram, Facebook, LinkedIn)", w:1080, h:1080},
    {id:"fb",        nombre:"Facebook horizontal 1200×630",    w:1200, h:630},
    {id:"li",        nombre:"LinkedIn horizontal 1200×627",    w:1200, h:627}
  ];
  K.imgRef = {fondo: null, logo: null};

  K.imgDef = function(){
    return {formato:"ig-feed", plantilla:"titular",
      titular:"Tu empresa, ordenada en un solo sistema", sub:"Sistemas a la medida, webs e IA privada en Santa Cruz",
      cta:"Pide tu demo", nota:"", logoTxt:"", escena:""};
  };

  K.formatoImg = function(im){
    return K.IMG_FORMATOS.filter(function(f){ return f.id === im.formato; })[0] || K.IMG_FORMATOS[0];
  };

  function marcaJSON(state){
    var m = K.marcaActiva(state), b = {};
    if (m) { try { b = JSON.parse(m.json) || {}; } catch (e) { b = {}; } }
    return b;
  }

  K.coloresMarca = function(state){
    var b = marcaJSON(state), c = b.color || {};
    var ok = function(v, d){ return /^#[0-9A-Fa-f]{6}$/.test(v || "") ? v : d; };
    return {
      fondo: ok(c.fondo, "#141414"), texto: ok(c.texto, "#FFFFFF"),
      primario: ok(c.primario, "#1B1B1B"), secundario: ok(c.secundario || c.acento, "#C9A24A")
    };
  };

  K.fuentesMarca = function(state){
    var t = marcaJSON(state).tipografia || {};
    var tit = t.titulos && t.titulos.fuente ? "\"" + t.titulos.fuente + "\", " : "";
    var cue = t.cuerpo && t.cuerpo.fuente ? "\"" + t.cuerpo.fuente + "\", " : "";
    return {tit: tit + "Georgia, \"Times New Roman\", serif", cue: cue + "Arial, Helvetica, sans-serif"};
  };

  function parrafo(c, txt, x, y, maxW, lh){
    var palabras = String(txt || "").split(/\s+/).filter(Boolean), linea = "", yy = y;
    palabras.forEach(function(p){
      var prueba = linea ? linea + " " + p : p;
      if (c.measureText(prueba).width > maxW && linea){ c.fillText(linea, x, yy); yy += lh; linea = p; }
      else linea = prueba;
    });
    if (linea){ c.fillText(linea, x, yy); yy += lh; }
    return yy;
  }

  function boton(c, texto, x, y, col, fuente, fs){
    c.font = "700 " + fs + "px " + fuente;
    var w = c.measureText(texto).width + fs * 2, h = fs * 2.2, r = h / 2;
    c.fillStyle = col.secundario;
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
    c.lineTo(x + r, y + h); c.arc(x + r, y + r, r, Math.PI / 2, -Math.PI / 2); c.closePath(); c.fill();
    c.fillStyle = col.fondo; c.textBaseline = "middle";
    c.fillText(texto, x + fs, y + h / 2);
    c.textBaseline = "top";
    return y + h;
  }

  K.dibujar = function(f, o){
    var cv = document.createElement("canvas");
    var W = f.w, H = f.h, M = Math.round(W * 0.075), c = cv.getContext("2d");
    cv.width = W; cv.height = H;
    c.fillStyle = o.col.fondo; c.fillRect(0, 0, W, H);
    if (o.fondo){
      var s = Math.max(W / o.fondo.width, H / o.fondo.height);
      var dw = o.fondo.width * s, dh = o.fondo.height * s;
      c.drawImage(o.fondo, (W - dw) / 2, (H - dh) / 2, dw, dh);
      c.fillStyle = "rgba(0,0,0,0.45)"; c.fillRect(0, 0, W, H);
    }
    c.textBaseline = "top"; c.fillStyle = o.col.texto;
    var fsT = Math.round(W * 0.072), fsS = Math.round(W * 0.034), fsN = Math.round(W * 0.026);
    var tit = o.fuentes.tit, cue = o.fuentes.cue;

    if (o.logo){
      var lh = Math.round(W * 0.085), lw = o.logo.width * lh / o.logo.height;
      c.drawImage(o.logo, M, M, lw, lh);
    } else if (o.logoTxt){
      c.font = "700 " + Math.round(W * 0.032) + "px " + cue;
      c.fillStyle = o.col.secundario; c.fillText(o.logoTxt.toUpperCase(), M, M);
      c.fillStyle = o.col.texto;
    }

    var vertical = H > W * 1.2;
    var y0 = vertical ? Math.round(H * 0.5) : Math.round(H * 0.28);
    var maxW = W - M * 2;

    if (o.plantilla === "testimonio"){
      c.font = "700 " + Math.round(W * 0.2) + "px " + tit; c.fillStyle = o.col.secundario;
      c.fillText("“", M, y0 - Math.round(W * 0.06));
      c.fillStyle = o.col.texto;
      c.font = "italic 600 " + fsT + "px " + tit;
      var yq = parrafo(c, o.titular, M, y0 + Math.round(W * 0.09), maxW, fsT * 1.25);
      c.font = "500 " + fsS + "px " + cue;
      yq = parrafo(c, o.sub, M, yq + Math.round(W * 0.02), maxW, fsS * 1.4);
      if (o.cta) boton(c, o.cta, M, Math.min(yq + Math.round(H * 0.04), H - M - fsS * 4), o.col, cue, fsS);
    } else if (o.plantilla === "dato"){
      c.font = "700 " + Math.round(W * 0.24) + "px " + tit; c.fillStyle = o.col.secundario;
      c.fillText(o.titular, M, y0);
      c.fillStyle = o.col.texto;
      c.font = "600 " + fsT * 0.7 + "px " + cue;
      var yd = parrafo(c, o.sub, M, y0 + Math.round(W * 0.3), maxW, fsT * 0.9);
      if (o.cta) boton(c, o.cta, M, Math.min(yd + Math.round(H * 0.03), H - M - fsS * 4), o.col, cue, fsS);
    } else {
      c.font = "700 " + fsT + "px " + tit;
      var yt = parrafo(c, o.titular, M, y0, maxW, fsT * 1.08);
      c.font = "500 " + fsS + "px " + cue;
      var ys = parrafo(c, o.sub, M, yt + Math.round(W * 0.025), maxW, fsS * 1.4);
      if (o.cta) boton(c, o.cta, M, ys + Math.round(W * 0.03), o.col, cue, fsS);
    }

    if (o.nota){
      c.font = "500 " + fsN + "px " + cue; c.fillStyle = o.col.texto; c.globalAlpha = 0.85;
      c.fillText(o.nota, M, H - M - fsN);
      c.globalAlpha = 1;
    }
    return cv.toDataURL("image/jpeg", 0.92);
  };

  K.opcionesImg = function(state){
    var im = state.imagen || K.imgDef();
    return {
      plantilla: im.plantilla, titular: im.titular || "", sub: im.sub || "", cta: im.cta || "", nota: im.nota || "",
      logoTxt: im.logoTxt || (marcaJSON(state).marca || {}).nombre || state.negocio || "",
      col: K.coloresMarca(state), fuentes: K.fuentesMarca(state),
      fondo: K.imgRef.fondo, logo: K.imgRef.logo
    };
  };

  var tmr = null;
  K.liveImagenes = function(state){
    var t = document.getElementById("img-prompt");
    if (t) t.value = K.promptFondo(state);
    clearTimeout(tmr);
    tmr = setTimeout(function(){ pintar(state); }, 250);
  };

  function pintar(state){
    var prev = document.getElementById("img-prev"), grid = document.getElementById("img-grid");
    if (!prev || !grid) return;
    var im = state.imagen || K.imgDef(), o = K.opcionesImg(state);
    prev.src = K.dibujar(K.formatoImg(im), o);
    grid.innerHTML = K.IMG_FORMATOS.map(function(f){
      return "<figure style=\"margin:0;display:grid;gap:6px\"><img alt=\"" + E(f.nombre) + "\" src=\"" + K.dibujar(f, o) + "\">"
        + "<figcaption class=\"hint\">" + E(f.nombre) + "</figcaption></figure>";
    }).join("");
  }

  K.cargaImagen = function(clave, file, cb){
    if (!file){ cb(false); return; }
    var r = new FileReader();
    r.onload = function(){
      var img = new Image();
      img.onload = function(){ K.imgRef[clave] = img; cb(true); };
      img.onerror = function(){ cb(false); };
      img.src = r.result;
    };
    r.onerror = function(){ cb(false); };
    r.readAsDataURL(file);
  };

  K.promptFondo = function(state){
    var f = K.formatoImg(state.imagen || K.imgDef()), im = state.imagen || K.imgDef();
    var ev = marcaJSON(state).estilo_visual || {};
    var pro = (marcaJSON(state).prohibiciones || []).concat(["texto dentro de la imagen", "logotipos", "marcas de agua", "ruido visual"]);
    var estilo = [ev.fotografia, ev.composicion, ev.tratamiento_imagenes].filter(Boolean).join(". ")
      || "[DESCRIBE EL ESTILO: tipo de foto, composición y luz, según el JSON de marca]";
    return [
      "Crea una imagen de fondo para una publicación de " + (state.negocio || "la marca") + ". Formato " + f.nombre + ", " + f.w + " × " + f.h + " px.",
      "Escena: " + (im.escena || "[DESCRIBE LA ESCENA: qué se ve en primer plano y qué va al fondo]") + ".",
      "Estilo: " + estilo + ".",
      "Deja libre la parte de arriba (o de abajo) para escribir el titular encima. No escribas letras, números ni logotipos dentro de la imagen.",
      "Si aparecen personas: estudiantes en situación real, vestimenta formal, sin rostros reconocibles si no hay permiso de imagen, fondo ordenado y sin ruido visual.",
      "Evita: " + pro.join(", ") + "."
    ].join("\n");
  };

  K.brief = function(state, c){
    var red = K.REDES[c.red] ? K.REDES[c.red].nombre : "[RED]";
    var p = state.pilares.filter(function(x){ return x.id === c.pilar; })[0];
    return [
      "BRIEF PARA LA PRODUCTORA",
      "Pieza: " + (c.tema || "[TEMA]"),
      "Red y formato: " + red,
      "Fecha prevista de publicación: " + (c.fecha ? c.fecha.replace(/-/g, " / ") : "[FECHA]"),
      "Pilar: " + (p ? p.nombre : "[PILAR]") + (p && p.objetivo ? ". Objetivo del pilar: " + p.objetivo : ""),
      "Qué debe mostrar: [describe la escena: qué se ve en primer plano y qué va al fondo]",
      "Personas: si aparece alguien, confirmar permiso de imagen antes de grabar. Vestimenta formal y sin accesorios que distraigan.",
      "Lo que no debe aparecer: ruido o gritos de fondo, desorden detrás de la persona, mala luz, y lo que indique la lista de prohibiciones del JSON de marca.",
      "Texto en pantalla y voz: [escribe el texto de cada bloque]",
      "Formato de entrega: vertical 9:16 (1080 × 1920 px) con subtítulos. Si la pieza es horizontal, 16:9.",
      "Aprobación: la pieza pasa por el equipo comercial y de marketing antes de publicarse."
    ].join("\n");
  };

  K.V.imagenes = function(state){
    var im = state.imagen || K.imgDef();
    var fOpts = K.IMG_FORMATOS.map(function(f){ return "<option value=\"" + f.id + "\" " + (im.formato === f.id ? "selected" : "") + ">" + E(f.nombre) + "</option>"; }).join("");
    var pOpts = [["titular","Titular con imagen"],["testimonio","Testimonio (cita)"],["dato","Dato o cifra grande"]]
      .map(function(p){ return "<option value=\"" + p[0] + "\" " + (im.plantilla === p[0] ? "selected" : "") + ">" + p[1] + "</option>"; }).join("");
    return ''
    + '<header class="pagehead"><p class="kicker">Creación de imágenes</p><h1>Una idea, todos los formatos</h1>'
    + '<p class="lead">Escribe el texto una vez y obtén la pieza en cada formato de red. Usa los colores y la tipografía del JSON de marca. Para el fondo, sube una foto propia o crea una con el prompt de abajo.</p></header>'
    + '<div class="split">'
    +   '<section class="card"><h2>1. Texto y plantilla</h2>'
    +     '<label class="f"><span>Plantilla</span><select data-bind="imagen.plantilla">' + pOpts + '</select></label>'
    +     '<label class="f"><span>Titular</span><textarea rows="2" data-bind="imagen.titular">' + E(im.titular) + '</textarea></label>'
    +     '<label class="f"><span>Subtítulo</span><textarea rows="2" data-bind="imagen.sub">' + E(im.sub) + '</textarea></label>'
    +     '<label class="f"><span>Botón (llamado a la acción)</span><input data-bind="imagen.cta" value="' + E(im.cta) + '"></label>'
    +     '<label class="f"><span>Nota pequeña abajo (fecha, lugar o web)</span><input data-bind="imagen.nota" value="' + E(im.nota) + '"></label>'
    +     '<label class="f"><span>Nombre arriba, si no subes logo</span><input data-bind="imagen.logoTxt" value="' + E(im.logoTxt) + '" placeholder="Por defecto, el nombre de la marca"></label>'
    +     '<label class="f"><span>Foto de fondo (opcional)</span><input type="file" id="img-fondo" accept="image/*"></label>'
    +     '<label class="f"><span>Logo en PNG con fondo transparente (opcional)</span><input type="file" id="img-logo" accept="image/*"></label>'
    +     '<div class="row"><button data-act="img-quitar-fondo">Quitar foto de fondo</button><span id="img-msg" class="msg"></span></div>'
    +   '</section>'
    +   '<section class="card"><h2>2. Vista previa</h2>'
    +     '<label class="f"><span>Formato</span><select data-bind="imagen.formato">' + fOpts + '</select></label>'
    +     '<img id="img-prev" alt="Vista previa de la imagen" style="width:100%;height:auto;border-radius:8px;border:1px solid var(--rule)">'
    +     '<p class="hint">Clic derecho en la imagen y «Guardar imagen como». Se guarda en JPG con el tamaño del formato.</p>'
    +   '</section>'
    + '</div>'
    + '<section class="card"><h2>3. Todos los formatos de esta idea</h2>'
    +   '<div id="img-grid" class="img-grid"></div>'
    + '</section>'
    + '<section class="card"><h2>4. Prompt para crear el fondo con IA</h2>'
    +   '<p class="hint">Pégalo en ChatGPT, Gemini u otra herramienta de imágenes. Describe la escena en el campo de abajo; el resto sale de la marca.</p>'
    +   '<label class="f"><span>Escena (qué se ve en primer plano y qué va al fondo)</span><textarea rows="2" data-bind="imagen.escena">' + E(im.escena) + '</textarea></label>'
    +   '<textarea id="img-prompt" class="mono" rows="10" aria-label="Prompt para el fondo"></textarea>'
    +   '<div class="row"><button data-act="img-copia-prompt">Copiar prompt</button></div>'
    +   '<p class="hint">Cuidado con lo que genera la IA: revisa que no aparezcan letras, logotipos de otras marcas ni personas reconocibles sin permiso.</p>'
    + '</section>'
    + '<section class="card"><h2>5. Antes de publicar</h2><ul class="ul-plain">'
    +   '<li>Vestimenta, luz y lo que se ve detrás de la persona.</li>'
    +   '<li>Que no haya ruido visual ni texto de otras marcas.</li>'
    +   '<li>El titular se lee en el teléfono, sin hacer zoom.</li>'
    +   '<li>La imagen pasa por la revisión humana antes de salir a Aprobado.</li>'
    + '</ul></section>';
  };
})();
