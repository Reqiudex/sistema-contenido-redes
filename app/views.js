/* Vistas: cada función recibe el estado y devuelve HTML. */
var K2 = SC;
K2.V = {};
K2.LIVE = {};
var E = K2.esc;

function pilarOpts(state, sel){
  return state.pilares.map(function(p){
    return "<option value=\"" + p.id + "\" " + (sel === p.id ? "selected" : "") + ">" + E(p.nombre || "Sin nombre") + "</option>";
  }).join("");
}

K2.V.inicio = function(state){
  var pct = state.pilares.reduce(function(a, p){ return a + (+p.porcentaje || 0); }, 0);
  var aprob = state.tablero.filter(function(c){ return c.estado === "aprobado" || c.estado === "publicado"; }).length;
  var marcasOK = state.marcas.filter(function(m){ return K2.revisaMarca(m.json).ok; }).length;
  var checks = K2.CHECK.map(function(t, i){
    return "<li><label class=\"chk\"><input type=\"checkbox\" data-bind=\"checklist." + i + "\" " + (state.checklist[i] ? "checked" : "") + "><span>" + E(t) + "</span></label></li>";
  }).join("");
  return ''
  + '<header class="pagehead"><p class="kicker">Sistema de producción de contenido</p>'
  + '<h1>Del tema a la publicación, en un solo sistema</h1>'
  + '<p class="lead">Diagnóstico, pilares, ideas, superprompts para artículos y para cuatro redes, validador de densidad y JSON de la línea gráfica. Una sola persona puede usarlo sin ayuda de una agencia.</p></header>'
  + '<div class="metrics">'
  +   '<a class="metric" href="#pilares" style="text-decoration:none;color:inherit"><b>' + state.pilares.length + '</b><span>Pilares · suman ' + pct + ' %</span></a>'
  +   '<a class="metric" href="#tablero" style="text-decoration:none;color:inherit"><b>' + state.tablero.length + '</b><span>Piezas en el tablero</span></a>'
  +   '<a class="metric" href="#tablero" style="text-decoration:none;color:inherit"><b>' + aprob + '</b><span>Aprobadas o publicadas</span></a>'
  +   '<a class="metric" href="#marca" style="text-decoration:none;color:inherit"><b>' + marcasOK + ' / ' + state.marcas.length + '</b><span>Marcas con JSON válido</span></a>'
  + '</div>'
  + '<section class="card"><h2>Cómo se usa</h2><ol class="ol-plain steps">'
  +   '<li><a href="#diagnostico">Entrevista y competencia</a>: anota lo que dice la persona que maneja las redes y lo que hacen otros referentes.</li>'
  +   '<li><a href="#pilares">Pilares</a>: entre 4 y 6, cada uno con al menos 10 ideas y una justificación.</li>'
  +   '<li><a href="#marca">JSON de marca</a>: pega aquí la línea gráfica. El generador la incluye sola en cada superprompt.</li>'
  +   '<li><a href="#superprompts">Superprompts</a>: escribe el tema, copia el superprompt de la red y pégalo en tu herramienta de IA.</li>'
  +   '<li><a href="#imagenes">Imágenes</a>: crea la pieza en todos los formatos con los colores de la marca, o genera el fondo con IA.</li>'
  +   '<li><a href="#tablero">Tablero</a>: pega el resultado en Borradores. Si es artículo, valídalo en <a href="#seo">SEO</a>.</li>'
  +   '<li>Revisa con la lista de control de abajo, mueve la pieza a Aprobado y después a Publicado.</li>'
  + '</ol></section>'
  + '<section class="card"><h2>Manual de uso</h2>'
  +   '<h3>1. Cómo generar un artículo SEO</h3><ol class="ol-plain">'
  +     '<li>Elige el tema en Pilares y la palabra clave en Banco de palabras (SEO). Justifícala con una herramienta de investigación, no a ojo.</li>'
  +     '<li>En Superprompts elige Artículo SEO, escribe tema, palabra clave, público, intención y longitud. Copia el superprompt.</li>'
  +     '<li>Pégalo en tu herramienta de IA y copia la salida completa.</li>'
  +     '<li>En SEO pega la salida y pulsa "Llenar campos desde la salida".</li>'
  +     '<li>Todos los criterios obligatorios deben estar en "Cumple". La densidad debe quedar dentro de la tolerancia.</li>'
  +     '<li>Guarda el texto en el Tablero como borrador. Tras la revisión humana, muévelo a Aprobado y después a Publicado.</li>'
  +   '</ol>'
  +   '<p class="hint">Referencia de apariciones por longitud: en la sección SEO, tabla "Apariciones de referencia".</p>'
  +   '<h3>2. Cómo generar contenido para redes sociales</h3><ol class="ol-plain">'
  +     '<li>En Tablero, filtra por red y por pilar. Crea la idea con su tema, o escribe el tema en Superprompts.</li>'
  +     '<li>Abre el superprompt de la red. El bloque Marca ya trae el JSON maestro. Solo cambias el TEMA entre comillas.</li>'
  +     '<li>Copia el superprompt y pégalo en tu herramienta de IA.</li>'
  +     '<li>Pega el resultado en el campo "Pega aquí el resultado" de la idea y muévela a Borradores.</li>'
  +     '<li>Después de la revisión, muévela a Aprobado. Al publicarla, muévela a Publicado.</li>'
  +   '</ol>'
  +   '<h3>3. Revisión humana antes de publicar</h3>'
  +   '<p>Ninguna pieza sale sin que una persona la lea. Marca cada punto antes de mover la pieza a Aprobado.</p>'
  +   '<ul class="checks" style="display:grid;gap:6px">' + checks + '</ul>'
  +   '<h3>4. Si el resultado no convence</h3><ul class="ul-plain">'
  +     '<li><b>Pide un ajuste puntual</b> en la misma conversación cuando el problema es de una sola pieza: un gancho débil, una frase con muletilla. Di qué cambiar y qué conservar.</li>'
  +     '<li><b>Cambia el superprompt</b> cuando el mismo problema se repite en varias piezas de una red: todas abren igual, usan los mismos emojis o suenan parecidas.</li>'
  +     '<li><b>Cambia el JSON maestro</b> cuando el problema es de marca: colores, tono, palabras prohibidas o logo.</li>'
  +     '<li>Si falta un dato, no lo inventes. Escribe [FALTA DATO] y consíguelo en el diagnóstico o en la fuente.</li>'
  +   '</ul></section>'
  + '<section class="card"><h2>Nombre del negocio</h2>'
  +   '<label class="f"><span>Nombre que aparece en los superprompts</span><input data-bind="negocio" value="' + E(state.negocio) + '" placeholder="ej. CERICE 360"></label></section>'
  + '<section class="card"><h2>Respaldo de tu trabajo</h2>'
  +   '<p>Los datos se guardan en este navegador. Copia el respaldo de vez en cuando y guárdalo en la carpeta de la marca.</p>'
  +   '<div class="row"><button data-act="backup-copia">Copiar respaldo</button><button class="danger" data-act="reset">Borrar todo</button></div>'
  +   '<label class="f"><span>Pegar un respaldo para restaurar</span><textarea id="restore" class="mono" rows="4" aria-label="Respaldo para restaurar"></textarea></label>'
  +   '<div class="row"><button data-act="backup-importa">Restaurar desde el respaldo</button><span id="backup-msg" class="msg"></span></div>'
  + '</section>';
};

K2.V.diagnostico = function(state){
  var e = state.entrevista;
  var preguntas = K2.PREG.map(function(q, i){
    return "<label class=\"f\"><span>" + (i + 1) + ". " + E(q) + "</span><textarea rows=\"3\" data-bind=\"entrevista.respuestas." + i + "\" aria-label=\"Respuesta " + (i + 1) + "\">" + E(e.respuestas[i] || "") + "</textarea></label>";
  }).join("");
  var thead = K2.COMP.map(function(c){ return "<th>" + E(c[1]) + "</th>"; }).join("");
  var filas = state.competencia.map(function(r, i){
    var celdas = K2.COMP.map(function(c){
      return "<td><input data-bind=\"competencia." + i + "." + c[0] + "\" value=\"" + E(r[c[0]]) + "\" aria-label=\"" + E(c[1]) + ", referente " + (i + 1) + "\"></td>";
    }).join("");
    return "<tr>" + celdas + "<td><button data-act=\"ref-del\" data-idx=\"" + i + "\" class=\"danger\">Quitar</button></td></tr>";
  }).join("");
  var modal = ["En persona", "Videollamada"].map(function(m){ return "<option " + (e.modalidad === m ? "selected" : "") + ">" + m + "</option>"; }).join("");
  return ''
  + '<header class="pagehead"><p class="kicker">Fase 1 · Paso 1 y 2</p><h1>Diagnóstico</h1>'
  + '<p class="lead">La entrevista y la competencia son la base de los pilares. Sin estas respuestas, los pilares serían genéricos.</p></header>'
  + '<section class="card"><h2>1. Entrevista</h2>'
  +   '<p class="muted">Hazla en persona o por videollamada, con permiso para grabar. Las preguntas son un punto de partida: adáptalas, pero cubre los ocho temas.</p>'
  +   '<div class="grid2">'
  +     '<label class="f"><span>Fecha</span><input type="date" data-bind="entrevista.fecha" value="' + E(e.fecha) + '"></label>'
  +     '<label class="f"><span>Modalidad</span><select data-bind="entrevista.modalidad"><option value="">Elegir</option>' + modal + '</select></label>'
  +     '<label class="chk"><input type="checkbox" data-bind="entrevista.grabacion" ' + (e.grabacion ? "checked" : "") + '><span>Tiene permiso para grabar</span></label>'
  +     '<label class="f"><span>Evidencia: enlace o ubicación de la grabación o las notas</span><input data-bind="entrevista.evidencia" value="' + E(e.evidencia) + '"></label>'
  +   '</div>'
  +   preguntas
  +   '<label class="f"><span>Resumen de respuestas (de 3 a 5 hallazgos)</span><textarea rows="4" data-bind="entrevista.resumen">' + E(e.resumen) + '</textarea></label>'
  +   '<div class="row"><button class="primary" data-act="neg-carga">Cargar el diagnóstico de ejemplo (CERICE 360)</button><span id="neg-msg" class="msg"></span></div>'
  +   '<p class="hint">Llena las ocho respuestas, el resumen y la evidencia con un ejemplo real. Puedes editarlas o reemplazarlas con las de tu negocio.</p>'
  + '</section>'
  + '<section class="card"><h2>2. Competencia</h2>'
  +   '<p class="muted">Elige de 3 a 5 referentes: otras empresas de tu rubro, locales o internacionales. Anota los datos de cada uno. Las capturas reales van en la carpeta 02 Diagnóstico, Competencia.</p>'
  +   '<div class="tablewrap"><table><thead><tr>' + thead + '<th></th></tr></thead><tbody>' + filas + '</tbody></table></div>'
  +   '<div class="row"><button data-act="ref-add">Agregar referente</button><span id="ref-msg" class="msg"></span></div>'
  + '</section>';
};

K2.V.pilares = function(state){
  var cards = state.pilares.map(function(p, i){
    var k = state.tablero.filter(function(c){ return c.pilar === p.id; }).length;
    return "<article class=\"card\">"
      + "<div class=\"row between\"><h3>Pilar " + (i + 1) + "</h3><button class=\"danger\" data-act=\"pil-del\" data-idx=\"" + i + "\">Quitar pilar</button></div>"
      + "<div class=\"grid2\">"
      +   "<label class=\"f\"><span>Nombre</span><input data-bind=\"pilares." + i + ".nombre\" value=\"" + E(p.nombre) + "\"></label>"
      +   "<label class=\"f\"><span>Porcentaje del total</span><input type=\"number\" min=\"0\" max=\"100\" data-num data-bind=\"pilares." + i + ".porcentaje\" value=\"" + E(p.porcentaje) + "\"></label>"
      +   "<label class=\"f\"><span>Público</span><input data-bind=\"pilares." + i + ".publico\" value=\"" + E(p.publico) + "\"></label>"
      +   "<label class=\"f\"><span>Formatos recomendados</span><input data-bind=\"pilares." + i + ".formatos\" value=\"" + E(p.formatos) + "\" placeholder=\"ej. carrusel, video corto, post de texto\"></label>"
      + "</div>"
      + "<label class=\"f\"><span>Objetivo del pilar</span><textarea rows=\"2\" data-bind=\"pilares." + i + ".objetivo\">" + E(p.objetivo) + "</textarea></label>"
      + "<label class=\"f\"><span>Justificación: respuesta de la entrevista o hallazgo de la competencia</span><textarea rows=\"2\" data-bind=\"pilares." + i + ".justificacion\">" + E(p.justificacion) + "</textarea></label>"
      + "<p class=\"hint\">Ideas en el tablero: " + k + " de 10</p>"
      + "</article>";
  }).join("");
  return ''
  + '<header class="pagehead"><p class="kicker">Fase 1 · Paso 3</p><h1>Pilares de contenido</h1>'
  + '<p class="lead">Entre 4 y 6 pilares. Cada uno sale de la entrevista o de un hallazgo de la competencia, y tiene al menos 10 ideas. Los nombres de partida son sugerencias: reemplázalos con lo que encontraste.</p></header>'
  + '<div id="pil-res"></div>'
  + '<div class="stack">' + cards + '</div>'
  + '<div class="row"><button class="primary" data-act="pil-add">Agregar pilar</button><span id="pil-msg" class="msg"></span></div>'
  + '<section class="card"><h2>Pilares de ejemplo (CERICE 360)</h2>'
  + '<p class="hint">Salen del diagnóstico de ejemplo. Úsalos como punto de partida y ajústalos a tu negocio.</p>'
  + '<ul class="ul-plain">' + K2.NEGOCIO.pilares.map(function(p){ return '<li><b>' + E(p.nombre) + '</b> (' + p.porcentaje + ' %). ' + E(p.justificacion) + '</li>'; }).join('') + '</ul>'
  + '<div class="row"><button data-act="neg-pilares">Usar estos pilares (reemplaza los actuales)</button></div></section>';
};

K2.V.tablero = function(state, ui){
  var redOpts = "<option value=\"\">Todas</option>" + K2.RED_LIST.map(function(r){ return "<option value=\"" + r.id + "\" " + (ui.filtro.red === r.id ? "selected" : "") + ">" + r.nombre + "</option>"; }).join("");
  var pilFiltro = "<option value=\"\">Todos</option>" + state.pilares.map(function(p){ return "<option value=\"" + p.id + "\" " + (ui.filtro.pilar === p.id ? "selected" : "") + ">" + E(p.nombre || "Sin nombre") + "</option>"; }).join("");
  var redNew = K2.RED_LIST.map(function(r){ return "<option value=\"" + r.id + "\">" + r.nombre + "</option>"; }).join("");

  var tarjeta = function(c, i){
    var red = K2.REDES[c.red] ? K2.REDES[c.red].nombre : "Red";
    var p = state.pilares.filter(function(x){ return x.id === c.pilar; })[0];
    var redSel = K2.RED_LIST.map(function(r){ return "<option value=\"" + r.id + "\" " + (c.red === r.id ? "selected" : "") + ">" + r.nombre + "</option>"; }).join("");
    var pilSel = "<option value=\"\">Sin pilar</option>" + pilarOpts(state, c.pilar);
    var estSel = K2.ESTADOS.map(function(e){ return "<option value=\"" + e[0] + "\" " + (c.estado === e[0] ? "selected" : "") + ">" + e[1] + "</option>"; }).join("");
    return "<article class=\"kcard\">"
      + "<div class=\"row\"><span class=\"tag\">" + E(red) + "</span><span class=\"tag mute\">" + E(p ? p.nombre : "Sin pilar") + "</span></div>"
      + "<input data-bind=\"tablero." + i + ".tema\" value=\"" + E(c.tema) + "\" aria-label=\"Tema de la idea\">"
      + "<code class=\"nombre\" data-nombre=\"" + i + "\">" + E(K2.nombreArchivo(state, c)) + "</code>"
      + "<label class=\"f\"><span>Estado</span><select data-bind=\"tablero." + i + ".estado\" data-rerender>" + estSel + "</select></label>"
      + "<details><summary>Texto de la pieza y datos</summary>"
      +   "<div class=\"grid2\">"
      +     "<label class=\"f\"><span>Red</span><select data-bind=\"tablero." + i + ".red\" data-rerender>" + redSel + "</select></label>"
      +     "<label class=\"f\"><span>Pilar</span><select data-bind=\"tablero." + i + ".pilar\" data-rerender>" + pilSel + "</select></label>"
      +     "<label class=\"f\"><span>Fecha de publicación prevista</span><input type=\"date\" data-bind=\"tablero." + i + ".fecha\" data-rerender value=\"" + E(c.fecha) + "\"></label>"
      +   "</div>"
      +   "<label class=\"f\"><span>Pega aquí el resultado del superprompt</span><textarea rows=\"7\" data-bind=\"tablero." + i + ".texto\">" + E(c.texto) + "</textarea></label>"
      + "</details>"
      + "<div class=\"row\"><button data-act=\"card-super\" data-idx=\"" + i + "\">Abrir superprompt</button><button data-act=\"card-brief\" data-idx=\"" + i + "\">Brief productora</button><button data-act=\"card-copia\" data-idx=\"" + i + "\">Copiar nombre</button><button class=\"danger\" data-act=\"card-del\" data-idx=\"" + i + "\">Eliminar</button></div>"
      + "</article>";
  };

  var columnas = K2.ESTADOS.map(function(e){
    var items = [];
    state.tablero.forEach(function(c, i){
      if (c.estado !== e[0]) return;
      if (ui.filtro.red && c.red !== ui.filtro.red) return;
      if (ui.filtro.pilar && c.pilar !== ui.filtro.pilar) return;
      items.push(tarjeta(c, i));
    });
    return "<div class=\"col\"><div class=\"col-h\"><span>" + e[1] + "</span><span class=\"muted\">" + items.length + "</span></div>"
      + (items.join("") || "<p class=\"hint\">Sin piezas en este estado.</p>") + "</div>";
  }).join("");

  return ''
  + '<header class="pagehead"><p class="kicker">Fase 3 · Carpetas 04 y 03</p><h1>Tablero de ideas y piezas</h1>'
  + '<p class="lead">Cada pieza pasa por cuatro estados: Ideas, Borradores, Aprobado y Publicado. Filtra por red y pilar para trabajar una carpeta a la vez.</p></header>'
  + '<section class="card"><h2>Nueva idea</h2>'
  +   '<div class="grid2">'
  +     '<label class="f"><span>Tema</span><input id="new-tema" placeholder="ej. Qué es un ERP y cuándo lo necesita una pyme"></label>'
  +     '<label class="f"><span>Red</span><select id="new-red">' + redNew + '</select></label>'
  +     '<label class="f"><span>Pilar</span><select id="new-pilar"><option value="">Sin pilar</option>' + pilarOpts(state, "") + '</select></label>'
  +     '<label class="f"><span>Fecha prevista</span><input id="new-fecha" type="date"></label>'
  +   '</div>'
  +   '<div class="row"><button class="primary" data-act="card-add">Agregar a Ideas</button><span id="tab-msg" class="msg"></span></div>'
  + '</section>'
  + '<div class="grid2 filtros">'
  +   '<label class="f"><span>Ver red</span><select data-filter="red">' + redOpts + '</select></label>'
  +   '<label class="f"><span>Ver pilar</span><select data-filter="pilar">' + pilFiltro + '</select></label>'
  + '</div>'
  + '<div class="board">' + columnas + '</div>';
};

K2.V.superprompts = function(state){
  var d = state.superDraft, R = K2.REDES[d.tipo];
  var curF = d.formato || R.formatos[0].nombre;
  var tipos = K2.RED_LIST.map(function(r){ return "<button type=\"button\" class=\"seg\" data-act=\"sup-tipo\" data-val=\"" + r.id + "\" aria-pressed=\"" + (d.tipo === r.id) + "\">" + r.nombre + "</button>"; }).join("");
  var fOpts = R.formatos.map(function(f){ return "<option value=\"" + E(f.nombre) + "\" " + (f.nombre === curF ? "selected" : "") + ">" + E(f.nombre) + "</option>"; }).join("");
  var intOpts = K2.INTENCIONES.map(function(x){ return "<option value=\"" + x[0] + "\" " + (d.intencion === x[0] ? "selected" : "") + ">" + E(x[1]) + "</option>"; }).join("");
  var seoExtra = d.tipo === "seo" ? (
      "<label class=\"f\"><span>Palabra clave principal</span><input data-bind=\"superDraft.palabra\" value=\"" + E(d.palabra) + "\" placeholder=\"ej. café de origen en México\"></label>"
    + "<label class=\"f\"><span>Palabras clave secundarias (de 3 a 5, separadas por comas)</span><input data-bind=\"superDraft.secundarias\" value=\"" + E(d.secundarias) + "\"></label>"
    + "<div class=\"grid2\"><label class=\"f\"><span>Intención de búsqueda</span><select data-bind=\"superDraft.intencion\">" + intOpts + "</select></label>"
    + "<label class=\"f\"><span>Longitud (palabras)</span><input type=\"number\" min=\"100\" step=\"50\" data-num data-bind=\"superDraft.longitud\" value=\"" + E(d.longitud) + "\"></label></div>"
  ) : "";
  var lista = function(arr){ return "<ul class=\"ul-plain\">" + arr.map(function(x){ return "<li>" + E(x) + "</li>"; }).join("") + "</ul>"; };
  var fuentes = "<ul class=\"ul-plain\">" + R.fuentes.map(function(p){ return "<li><a href=\"" + p[1] + "\" target=\"_blank\" rel=\"noopener\">" + E(p[0]) + "</a></li>"; }).join("") + "</ul>";
  return ''
  + '<header class="pagehead"><p class="kicker">Fase 3</p><h1>Generador de superprompts</h1>'
  + '<p class="lead">Elige la red, escribe el tema y copia el superprompt. El bloque de marca ya trae tu JSON maestro. Cada superprompt tiene siete bloques: rol, marca, pilar y objetivo, tema, formato y reglas, reglas anti IA y entrega exacta.</p></header>'
  + '<div class="row" role="group" aria-label="Red">' + tipos + '</div>'
  + '<div class="split">'
  +   '<section class="card"><h2>1. Datos de esta pieza</h2>'
  +     '<label class="f"><span>Tema: lo único que escribes cada vez</span><input data-bind="superDraft.tema" value="' + E(d.tema) + '" placeholder="ej. Alquilar o comprar una PC gamer: qué conviene"></label>'
  +     '<div class="grid2">'
  +       '<label class="f"><span>Pilar</span><select data-bind="superDraft.pilar"><option value="">Sin pilar</option>' + pilarOpts(state, d.pilar) + '</select></label>'
  +       '<label class="f"><span>Formato</span><select data-bind="superDraft.formato">' + fOpts + '</select></label>'
  +       '<label class="f"><span>Público de esta pieza</span><input data-bind="superDraft.publico" value="' + E(d.publico) + '" placeholder="Si está vacío, usa el del pilar"></label>'
  +       '<label class="f"><span>Objetivo de la pieza</span><input data-bind="superDraft.objetivo" value="' + E(d.objetivo) + '" placeholder="ej. que pidan información de afiliación"></label>'
  +     '</div>'
  +     seoExtra
  +   '</section>'
  +   '<section class="card"><h2>2. Datos de la red y fuentes</h2>'
  +     '<p class="hint">' + E(K2.REVISADO) + ' Confirma en la documentación oficial antes de usar.</p>'
  +     '<h3>Medidas y formatos</h3>' + lista(R.medidas)
  +     '<h3>Longitud</h3>' + lista(R.longitud)
  +     '<h3>Hashtags</h3><p>' + E(R.hashtags) + '</p>'
  +     '<h3>Fuentes</h3>' + fuentes
  +   '</section>'
  + '</div>'
  + '<section class="card"><div class="row between"><h2>3. Superprompt listo para copiar</h2><span id="super-estado" class="pill warn">Cargando…</span></div>'
  +   '<textarea id="super-out" class="mono" rows="22" aria-label="Superprompt generado"></textarea>'
  +   '<div class="row"><button class="primary" data-act="sup-copia">Copiar superprompt</button><button data-act="sup-idea">Guardar como idea en el Tablero</button><span id="sup-msg" class="msg"></span></div>'
  +   '<p class="hint">Si cambias un campo de arriba, el superprompt se regenera y tus ediciones directas en este cuadro se pierden. Después de la IA, pega el resultado en el Tablero, o en SEO si es un artículo.</p>'
  + '</section>';
};

K2.V.seo = function(state){
  var s = state.seo, T = state.tolerancia;
  var meses = [[300],[500],[800],[1000],[1200],[1500]];
  var filasRef = meses.map(function(m){
    var L = m[0];
    return "<tr><td>" + L + "</td>" + [1,2,3].map(function(n){ return "<td>" + Math.max(1, Math.round(L * 0.015 / n)) + "</td>"; }).join("") + "</tr>";
  }).join("");
  var filasBanco = state.palabras.map(function(p, i){
    var dec = ["", "Usar", "Descartar", "En revisión"].map(function(o){ return "<option " + (p.decision === o ? "selected" : "") + " value=\"" + o + "\">" + (o || "Elegir") + "</option>"; }).join("");
    return "<tr>"
      + "<td><input data-bind=\"palabras." + i + ".palabra\" value=\"" + E(p.palabra) + "\" aria-label=\"Palabra clave " + (i + 1) + "\"></td>"
      + "<td><input data-bind=\"palabras." + i + ".intencion\" value=\"" + E(p.intencion) + "\"></td>"
      + "<td><input data-bind=\"palabras." + i + ".herramienta\" value=\"" + E(p.herramienta) + "\" placeholder=\"ej. Google Keyword Planner\"></td>"
      + "<td><select data-bind=\"palabras." + i + ".decision\">" + dec + "</select></td>"
      + "<td><input type=\"date\" data-bind=\"palabras." + i + ".fecha\" value=\"" + E(p.fecha) + "\"></td>"
      + "<td><button class=\"danger\" data-act=\"kw-del\" data-idx=\"" + i + "\">Quitar</button></td></tr>";
  }).join("");
  return ''
  + '<header class="pagehead"><p class="kicker">Fase 2 · Sistema SEO</p><h1>Validador de artículos</h1>'
  + '<p class="lead">Pega la salida del superprompt de artículo. La hoja llena los nueve campos, calcula la densidad de la palabra clave y revisa cada regla del sistema.</p></header>'
  + '<section class="card"><h2>Pegar la salida del superprompt</h2>'
  +   '<label class="f"><span>Salida completa, con las etiquetas 1 a 9 y CONTROL DE DENSIDAD</span><textarea id="seo-paste" rows="6" class="mono" aria-label="Salida del superprompt"></textarea></label>'
  +   '<div class="row"><button class="primary" data-act="seo-parse">Llenar campos desde la salida</button><button data-act="seo-clear">Vaciar campos</button><span id="seo-msg" class="msg"></span></div>'
  + '</section>'
  + '<div class="split">'
  +   '<section class="card"><h2>Campos del artículo</h2>'
  +     '<label class="f"><span>1. Palabra clave principal</span><input data-bind="seo.palabra" value="' + E(s.palabra) + '"></label>'
  +     '<label class="f"><span>2. Palabras clave secundarias</span><input data-bind="seo.secundarias" value="' + E(s.secundarias) + '"><small class="hint">De 3 a 5, separadas por comas.</small></label>'
  +     '<label class="f"><span>3. Título</span><input data-bind="seo.titulo" value="' + E(s.titulo) + '"><small class="hint">De 50 a 60 caracteres, con la palabra clave cerca del inicio.</small></label>'
  +     '<label class="f"><span>4. Snippet (meta descripción)</span><textarea rows="2" data-bind="seo.snippet">' + E(s.snippet) + '</textarea><small class="hint">De 140 a 160 caracteres.</small></label>'
  +     '<label class="f"><span>5. Enlace SEO friendly</span><input class="mono" data-bind="seo.enlace" value="' + E(s.enlace) + '"><small class="hint">Minúsculas, sin tildes ni eñes, palabras separadas por guion medio.</small></label>'
  +     '<label class="f"><span>6. Tabla de contenido</span><textarea rows="4" data-bind="seo.toc">' + E(s.toc) + '</textarea><small class="hint">Una línea con guion por cada H2 y H3.</small></label>'
  +     '<label class="f"><span>7. Artículo</span><textarea rows="14" data-bind="seo.articulo">' + E(s.articulo) + '</textarea><small class="hint">Markdown: un H1 con #, subtítulos con ## y ###.</small></label>'
  +     '<label class="f"><span>8. Nombre de archivo de la imagen</span><input class="mono" data-bind="seo.imgfile" value="' + E(s.imgfile) + '"></label>'
  +     '<label class="f"><span>8. Texto alt</span><input data-bind="seo.alt" value="' + E(s.alt) + '"><small class="hint">Máximo 125 caracteres.</small></label>'
  +     '<label class="f"><span>9. Descripción de la imagen</span><textarea rows="2" data-bind="seo.imgdesc">' + E(s.imgdesc) + '</textarea><small class="hint">Una o dos frases.</small></label>'
  +   '</section>'
  +   '<div class="stack">'
  +     '<section class="card"><h2>Resultado</h2><div id="seo-res"></div></section>'
  +     '<section class="card"><h2>Tolerancia de densidad</h2>'
  +       '<div class="grid2"><label class="f"><span>Mínimo (%)</span><input type="number" step="0.1" data-num data-bind="tolerancia.min" value="' + T.min + '"></label>'
  +       '<label class="f"><span>Máximo (%)</span><input type="number" step="0.1" data-num data-bind="tolerancia.max" value="' + T.max + '"></label></div>'
  +       '<p class="hint">La meta recomendada es 1,5 %. Define aquí la tolerancia que vas a usar.</p></section>'
  +     '<section class="card"><h2>Apariciones de referencia</h2>'
  +       '<p class="hint">Apariciones = palabras × 1,5 % ÷ palabras de la clave.</p>'
  +       '<div class="tablewrap"><table><thead><tr><th>Palabras del texto</th><th>Clave de 1 palabra</th><th>Clave de 2</th><th>Clave de 3</th></tr></thead><tbody>' + filasRef + '</tbody></table></div>'
  +     '</section>'
  +   '</div>'
  + '</div>'
  + '<section class="card"><h2>Banco de palabras clave</h2>'
  +   '<p class="hint">Justifica cada clave con una herramienta de investigación. Guarda aquí la decisión.</p>'
  +   '<div class="tablewrap"><table><thead><tr><th>Palabra clave</th><th>Intención</th><th>Herramienta</th><th>Decisión</th><th>Fecha</th><th></th></tr></thead><tbody>' + filasBanco + '</tbody></table></div>'
  +   '<div class="row"><button data-act="kw-add">Agregar palabra clave</button></div>'
  + '</section>';
};

K2.V.marca = function(state){
  var ms = state.marcas, m = K2.marcaActiva(state), idx = m ? state.marcas.indexOf(m) : -1;
  var sel = ms.length ? "<label class=\"f\"><span>Marca activa</span><select data-bind=\"marcaActiva\" data-rerender>" + ms.map(function(x){ return "<option value=\"" + x.id + "\" " + (m && x.id === m.id ? "selected" : "") + ">" + E(x.nombre || "Sin nombre") + "</option>"; }).join("") + "</select></label>" : "";
  var cuerpo = m
    ? "<label class=\"f\"><span>Nombre de la marca en tu lista</span><input data-bind=\"marcas." + idx + ".nombre\" value=\"" + E(m.nombre) + "\"></label>"
      + "<label class=\"f\"><span>JSON maestro de línea gráfica</span><textarea id=\"marca-json\" class=\"mono\" rows=\"24\" spellcheck=\"false\" data-bind=\"marcas." + idx + ".json\">" + E(m.json) + "</textarea></label>"
      + "<div class=\"row\"><button data-act=\"marca-formato\">Dar formato</button><button data-act=\"marca-copia\">Copiar JSON</button><button class=\"danger\" data-act=\"marca-borrar\">Eliminar marca</button><span id=\"marca-msg\" class=\"msg\"></span></div>"
    : "<p class=\"muted\">Todavía no hay marcas. Crea una con la plantilla vacía y llénala, o carga el ejemplo para ver cómo queda completo.</p>";
  var secciones = [
    ["marca","nombre, descripción en una frase y público."],
    ["voz","tono, tratamiento (tú o usted), palabras que usa y que evita, emojis permitidos y máximo por pieza."],
    ["color","códigos exactos de cada color y una regla de uso."],
    ["tipografia","nombre exacto de cada fuente y jerarquía entre título y cuerpo."],
    ["estilo_visual","tipo de fotografía, composición, formas y tratamiento de imágenes."],
    ["logo","posición, tamaño y zona de respeto."],
    ["prohibiciones","lo que nunca debe aparecer en una pieza de la marca."],
    ["formatos_por_red","medidas de cada formato en cada red."],
    ["referencias","enlaces a piezas reales que representan la línea."]
  ];
  return ''
  + '<header class="pagehead"><p class="kicker">Carpeta 01 Marca</p><h1>JSON maestro de línea gráfica</h1>'
  + '<p class="lead">Describe cómo se ve y cómo suena tu marca. Se pega en el bloque Marca de cada superprompt, así todas las piezas salen igual, sin importar quién las genere. Si hay marcas distintas, crea un JSON por marca.</p></header>'
  + '<section class="card"><div class="row">' + sel + '</div>'
  +   '<div class="row"><button class="primary" data-act="marca-nueva">Nueva marca (plantilla vacía)</button><button data-act="marca-ejemplo">Cargar ejemplos: CERICE 360 y Cherry Tech</button></div>'
  +   '<p class="hint">Los ejemplos son las marcas CERICE 360 y Cherry Tech. Reemplázalos con la tuya.</p>'
  +   cuerpo
  + '</section>'
  + '<section class="card" id="marca-res"></section>'
  + '<section class="card"><h2>Secciones obligatorias</h2><ol class="ol-plain">'
  +   secciones.map(function(s){ return "<li><b>" + s[0] + ":</b> " + E(s[1]) + "</li>"; }).join("")
  + '</ol></section>'
  + '<section class="card"><h2>Regla de oro</h2><p>Cada campo lleva valores concretos, nunca adjetivos. Un código de color, el nombre exacto de una fuente o la posición del logo sirven. «Moderno y elegante» no sirve.</p></section>';
};

K2.V.calendario = function(state){
  var mes = state.mes || "";
  var items = state.tablero.map(function(c, i){ return {c:c, i:i}; })
    .filter(function(x){ return !mes || (x.c.fecha || "").indexOf(mes) === 0; })
    .sort(function(a, b){ return (a.c.fecha || "9999").localeCompare(b.c.fecha || "9999"); });
  var conPilar = state.tablero.filter(function(c){ return state.pilares.some(function(p){ return p.id === c.pilar; }); }).length;
  var pct = state.pilares.reduce(function(a, p){ return a + (+p.porcentaje || 0); }, 0);
  var filasP = state.pilares.map(function(p){
    var n = state.tablero.filter(function(c){ return c.pilar === p.id; }).length;
    var real = conPilar ? n / conPilar * 100 : 0;
    return "<tr><td>" + E(p.nombre || "Sin nombre") + "</td><td>" + (+p.porcentaje || 0) + " %</td><td>" + n + "</td><td>" + K2.coma(real, 0) + " %</td></tr>";
  }).join("");
  var lista = items.length ? "<ul class=\"ul-plain\">" + items.map(function(x){
    var red = K2.REDES[x.c.red] ? K2.REDES[x.c.red].nombre : "Red";
    var p = state.pilares.filter(function(q){ return q.id === x.c.pilar; })[0];
    var est = K2.ESTADOS.filter(function(e){ return e[0] === x.c.estado; })[0];
    return "<li><b>" + (x.c.fecha ? x.c.fecha.replace(/-/g, " ") : "Sin fecha") + "</b> · " + E(red) + " · " + E(p ? p.nombre : "Sin pilar") + " · " + E(x.c.tema) + " <span class=\"tag\">" + (est ? est[1] : "") + "</span></li>";
  }).join("") + "</ul>" : "<p class=\"muted\">No hay piezas con fecha en este periodo. Asigna fechas en el Tablero.</p>";
  return ''
  + '<header class="pagehead"><p class="kicker">Carpeta 05 Calendario</p><h1>Calendario editorial</h1>'
  + '<p class="lead">Se llena con las fechas del tablero. Sirve para revisar que cada pilar tenga el peso que le asignaste.</p></header>'
  + '<section class="card"><label class="f"><span>Mes</span><input type="month" data-bind="mes" data-rerender value="' + E(mes) + '"></label>'
  +   '<h2>Peso de cada pilar</h2>'
  +   (pct === 100 ? "" : "<p><span class=\"pill warn\">Los porcentajes de los pilares suman " + pct + " %. Deben sumar 100.</span></p>")
  +   '<div class="tablewrap"><table><thead><tr><th>Pilar</th><th>Meta</th><th>Piezas</th><th>Real</th></tr></thead><tbody>' + filasP + '</tbody></table></div>'
  + '</section>'
  + '<section class="card"><h2>Piezas' + (mes ? " de " + mes.replace("-", " ") : "") + '</h2>' + lista + '</section>';
};

K2.V.web = function(){
  return ''
  + '<header class="pagehead"><p class="kicker">Carpeta 06 Sitio web</p><h1>Esquema del sitio</h1>'
  + '<p class="lead">Estructura de páginas, secciones y una plantilla de artículo que usa los nueve campos SEO. El montaje visual de cada página se hace en una herramienta de diseño, con el JSON maestro como guía.</p></header>'
  + '<section class="card"><h2>Mapa del sitio</h2><ol class="tree">'
  +   '<li><b>Inicio</b>: cabecera, propuesta de valor, servicios, últimos artículos y llamada a contacto.</li>'
  +   '<li><b>Nosotros</b>: objetivo del negocio, historia y personas responsables.</li>'
  +   '<li><b>Empresas miembro</b>: ficha por empresa con logo, sector y enlace.</li>'
  +   '<li><b>Temas</b>: una página por pilar de contenido, con sus artículos.</li>'
  +   '<li><b>Blog</b>: listado de los artículos publicados (red Artículo SEO, estado 4 Publicado).</li>'
  +   '<li><b>Artículo</b>: plantilla de artículo, como se muestra abajo.</li>'
  +   '<li><b>Contacto</b>: formulario y datos de contacto.</li>'
  + '</ol></section>'
  + '<section class="card"><h2>Boceto: portada</h2><div class="wire">'
  +   '<div class="blk">Cabecera · logo · navegación</div>'
  +   '<div class="blk hero">Título principal y llamada a la acción</div>'
  +   '<div class="cols"><div class="blk">Empresa miembro 1</div><div class="blk">Empresa miembro 2</div><div class="blk">Empresa miembro 3</div></div>'
  +   '<div class="blk">Últimos artículos (3 tarjetas)</div>'
  +   '<div class="blk">Pie de página</div>'
  + '</div></section>'
  + '<section class="card"><h2>Boceto: artículo</h2><p class="hint">Cada bloque indica qué campo del validador SEO alimenta.</p><div class="wire">'
  +   '<div class="blk">Cabecera</div>'
  +   '<div class="blk">H1 = título (campo 3)</div>'
  +   '<div class="blk">Descripción de la página = snippet (campo 4) · dirección = enlace (campo 5)</div>'
  +   '<div class="blk">Tabla de contenido con enlaces a cada subtítulo (campo 6)</div>'
  +   '<div class="blk">Imagen destacada · texto alt (campo 8) · pie de foto (campo 9)</div>'
  +   '<div class="blk">Cuerpo del artículo (campo 7)</div>'
  +   '<div class="blk">Llamada a la acción</div>'
  + '</div></section>'
  + '<section class="card"><h2>Pendiente</h2><p>El diseño visual completo de cada página no está incluido en este sistema. Este esquema sirve de base para armarlo.</p></section>';
};

K2.V.carpetas = function(state){
  return ''
  + '<header class="pagehead"><p class="kicker">Organización</p><h1>Estructura de carpetas</h1>'
  + '<p class="lead">Se arma sola con tus pilares. Copia el árbol y créalo en tu almacenamiento (Drive, OneDrive) con la misma jerarquía.</p></header>'
  + '<section class="card"><div class="row between"><h2>Árbol</h2><button data-act="copia-arbol">Copiar árbol</button></div>'
  +   '<pre class="code" id="arbol">' + E(K2.arbol(state)) + '</pre></section>'
  + '<section class="card"><h2>Reglas de orden</h2><ol class="ol-plain">'
  +   '<li>Nombra los pilares igual en las cuatro redes, para encontrar de un vistazo todo lo que se hizo de un mismo tema.</li>'
  +   '<li>Nombra los archivos con fecha, red, pilar y tema, separados por espacios. Ejemplo: <code>2026 11 24 Instagram ' + E(state.pilares[0] ? state.pilares[0].nombre : "Educativo") + ' Qué es un ERP</code></li>'
  +   '<li>Permisos: solo la persona encargada edita; el resto del equipo solo lee.</li>'
  +   '<li>El JSON maestro vive en 01 Marca. Si cambia, cambia ahí y vuelve a pegarlo en los superprompts.</li>'
  +   '<li>Dentro de cada pilar, guarda las pruebas que hiciste en las fases anteriores.</li>'
  + '</ol></section>';
};

K2.arbol = function(state){
  var pil = state.pilares.map(function(p, i){ return "Pilar " + (i + 1) + " " + (p.nombre || "[Nombre del pilar]"); });
  var L = ["Sistema de Contenido",
    "  01 Marca", "    JSON maestro", "    Logos", "    Tipografías", "    Fotos y recursos aprobados",
    "  02 Diagnóstico", "    Entrevista", "    Competencia", "    Pilares de contenido",
    "  03 SEO", "    Superprompt de artículos", "    Hoja validadora de densidad", "    Banco de palabras clave",
    "    Artículos", "      1 Ideas", "      2 Borradores", "      3 Aprobado", "      4 Publicado",
    "  04 Redes sociales"];
  K2.RED_LIST.filter(function(r){ return r.id !== "seo"; }).forEach(function(r){
    L.push("    " + r.nombre, "      Superprompt " + r.nombre);
    pil.forEach(function(p){
      L.push("      " + p);
      K2.ESTADOS.forEach(function(e){ L.push("        " + e[1]); });
    });
  });
  L.push("  05 Calendario", "    Calendario editorial del mes",
    "  06 Sitio web", "    Mapa de sitio web", "    Estructura de secciones de sitio web", "    Diseño sugerido de secciones de sitio web");
  return L.join("\n");
};
