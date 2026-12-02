/* Datos base del sistema. Medidas tomadas de fuentes secundarias: confirmar en la documentación oficial antes de usar. */
var SC = {};

SC.PREG = [
  "¿Qué redes usa hoy y cuáles quiere impulsar o dejar? ¿Por qué?",
  "¿Qué tipo de contenido le cuesta más producir?",
  "¿A quién le habla tu negocio? Describe a la persona que más te interesa que te lea.",
  "¿Qué quiere lograr con las redes? ¿Cómo sabría que funcionan?",
  "¿Qué herramientas de inteligencia artificial y de diseño tiene a su alcance?",
  "¿Qué cosas no se pueden decir ni mostrar (datos de clientes, temas políticos, personas sin permiso)?",
  "¿Qué materiales de marca ya existen (logo, colores, tipografías, fotos aprobadas)?",
  "¿Cómo prefiere trabajar: por semana, por mes o sobre la marcha? ¿Cuánto tiempo tiene a la semana?"
];

SC.COMP = [
  ["nombre","Referente"],["tipo","Tipo"],["redes","Redes que usa"],["frecuencia","Frecuencia"],
  ["formatos","Formatos que repite"],["temas","Temas que repite"],["tono","Tono"],
  ["mejor","Publicación con más interacción (enlace)"],["sinCubrir","Tema que nadie cubre"]
];

SC.CHECK = [
  "La pieza se leyó completa en voz alta y suena a persona, no a robot.",
  "Todos los datos tienen fuente, o se quitaron. No queda ningún [FALTA DATO].",
  "Nombres, cifras y citas se verificaron en la fuente. Nada fue inventado.",
  "Colores, tipografía y logo coinciden con el JSON maestro de la marca.",
  "Medidas y formato corresponden a la red y a la documentación vigente.",
  "En artículos: clave en el primer párrafo, en un subtítulo y en el cierre; densidad dentro de tolerancia.",
  "Emojis y hashtags dentro del límite del JSON maestro.",
  "Ninguna frase prohibida ni muletilla de la lista de reglas anti IA.",
  "En imágenes: vestimenta, luz y lo que se ve detrás de la persona se revisaron antes de publicar.",
  "Ninguna persona aparece sin permiso de imagen, y no hay ruido de fondo en los videos."
];

SC.ESTADOS = [["ideas","1 Ideas"],["borradores","2 Borradores"],["aprobado","3 Aprobado"],["publicado","4 Publicado"]];

SC.INTENCIONES = [
  ["informacional","Informacional: quiere aprender algo"],
  ["comercial","Comercial: compara antes de decidir"],
  ["transaccional","Transaccional: quiere hacer algo ya"],
  ["navegacional","Navegacional: busca una marca o un sitio"]
];

SC.SECC = [
  ["inicio","Inicio"],["diagnostico","Diagnóstico"],["pilares","Pilares"],["tablero","Tablero"],["imagenes","Imágenes"],
  ["superprompts","Superprompts"],["seo","Validador SEO"],["marca","JSON de marca"],
  ["calendario","Calendario"],["web","Sitio web"],["carpetas","Carpetas"]
];

SC.ANTI_IA = [
  "Ritmo: alterna frases cortas (3 a 6 palabras) con frases medias (12 a 18). No escribas tres frases seguidas de la misma longitud.",
  "Prohibido abrir con: \"En el mundo actual\", \"En la era digital\", \"¿Sabías que…?\", \"Imagina…\", \"Descubre…\", \"Hoy quiero hablarte de…\", \"En este post\", \"¡Increíble!\", \"Ya sea que…\".",
  "Prohibido usar: \"revolucionario\", \"innovador\", \"de vanguardia\", \"potenciar\", \"empoderar\", \"sinergia\", \"un viaje\", \"el futuro es ahora\", \"no solo… sino también\", \"¡No te lo pierdas!\".",
  "Voz humana: escribe como alguien del equipo que conoce el sector. Usa el tratamiento (tú o usted) del JSON maestro. Nada de \"las empresas deben…\".",
  "Estructura: no repitas en la pieza siguiente la forma de esta (pregunta, lista de tres, cierre motivacional). Varía la apertura: dato, anécdota, pregunta, escena o contraste.",
  "Cada pieza incluye al menos uno de estos: un dato con fuente, un ejemplo concreto del sector o un nombre propio (empresa miembro, lugar, programa). Si no tienes el dato, escribe [FALTA DATO] en su lugar. Nunca inventes cifras, nombres ni citas.",
  "Emojis: solo los de voz.emojis_permitidos del JSON maestro y como máximo voz.max_emojis_por_pieza. Si la lista está vacía, no uses emojis.",
  "Descripción visual literal para quien diseña: qué se ve en primer plano, qué va al fondo, dónde va cada texto (arriba, centro o abajo; izquierda o derecha) y en qué color según el JSON. Prohibido: \"foto bonita\", \"buena luz\", \"ambiente acogedor\", \"diseño moderno\"."
];

SC.RELLENO = [
  "en el mundo actual","en la era digital","sin duda","cabe destacar","es importante destacar",
  "en conclusion","hoy en dia","no cabe duda","sin lugar a dudas","el futuro es ahora",
  "de vanguardia","revolucionario","innovador","empoderar","potenciar"
];

SC.REVISADO = "Revisado con fuentes secundarias el 30 de noviembre de 2026.";

SC.RED_LIST = [
  {id:"linkedin", nombre:"LinkedIn"},
  {id:"facebook", nombre:"Facebook"},
  {id:"instagram", nombre:"Instagram"},
  {id:"tiktok", nombre:"TikTok"},
  {id:"seo", nombre:"Artículo SEO"}
];

SC.REDES = {
  linkedin: {
    nombre:"LinkedIn",
    rol:"profesional del sector que escribe para directivos, emprendedores y personal técnico",
    publicoDefault:"profesionales y directivos del sector",
    medidas:[
      "Imagen única para publicación: 1200 × 627 px (1,91:1), según guías secundarias.",
      "Carrusel de documento (PDF): 1080 × 1350 px (4:5), según guías secundarias. Archivo de hasta 100 MB y 300 páginas (guía secundaria)."
    ],
    longitud:[
      "El límite del texto de un post es de 3.000 caracteres (verificar en la ayuda de LinkedIn).",
      "Lo visible antes de «ver más» son las dos primeras líneas: ahí va el gancho.",
      "Criterio del equipo: entre 600 y 1.200 caracteres."
    ],
    hashtags:"3 a 5, al final del texto.",
    habitos:[
      "Abre con una idea concreta o un dato. Nunca con un saludo.",
      "Párrafos de una o dos líneas, con espacio entre ellos.",
      "Cierra con una pregunta concreta o una invitación a comentar.",
      "Tono de quien trabaja en el sector, no de comunicado de prensa."
    ],
    fuentes:[
      ["Ayuda de LinkedIn","https://www.linkedin.com/help/linkedin"],
      ["Guía secundaria: Sendible, tamaños de post en LinkedIn 2026","https://sendible.com/insights/linkedin-post-size"]
    ],
    formatos:[
      {nombre:"Post de texto", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE LA PUBLICACIÓN: texto completo, listo para pegar. Las dos primeras líneas deben funcionar sin el resto.",
        "HASHTAGS: de 3 a 5, al final.",
        "LLAMADO A LA ACCIÓN: una frase."]},
      {nombre:"Carrusel de documento (PDF)", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE CADA PÁGINA: título y cuerpo corto, página por página.",
        "DESCRIPCIÓN VISUAL DE CADA PÁGINA: qué ocupa el primer plano, qué va al fondo y dónde va cada texto.",
        "TEXTO DE LA PUBLICACIÓN.",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Imagen única", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE LA PUBLICACIÓN.",
        "DESCRIPCIÓN VISUAL LITERAL DE LA IMAGEN.",
        "TEXTO QUE VA SOBRE LA IMAGEN.",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]}
    ]
  },
  facebook: {
    nombre:"Facebook",
    rol:"persona del equipo de la marca que informa y genera conversación con clientes y seguidores",
    publicoDefault:"clientes, seguidores y comunidad de la marca",
    medidas:[
      "Imagen horizontal: 1200 × 630 px (1,91:1).",
      "Imagen vertical: 1080 × 1350 px (4:5), la más alta que el feed muestra sin recortar (guía secundaria).",
      "Carrusel: 1080 × 1080 px (guía secundaria)."
    ],
    longitud:[
      "Lo visible son las dos o tres primeras líneas; el resto se oculta tras «Ver más».",
      "Textos breves: una idea por publicación."
    ],
    hashtags:"0 a 3. Aportan poco en esta red; prioriza el texto.",
    habitos:[
      "Empieza con una pregunta o una invitación concreta.",
      "Los anuncios de eventos necesitan fecha, lugar y un solo llamado a la acción.",
      "Si compartes un enlace, la vista previa sale de la etiqueta og:image de esa página. No se sube con la publicación."
    ],
    fuentes:[
      ["Ayuda de Meta para empresas","https://www.facebook.com/business/help"],
      ["Guía secundaria: PostProxy, tamaños de Facebook 2026","https://postproxy.dev/blog/facebook-image-sizes/"]
    ],
    formatos:[
      {nombre:"Publicación con imagen", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE LA PUBLICACIÓN: las dos o tres primeras líneas deben atrapar.",
        "DESCRIPCIÓN VISUAL LITERAL DE LA IMAGEN.",
        "HASHTAGS: de 0 a 3.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Publicación de texto", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE LA PUBLICACIÓN.",
        "HASHTAGS: de 0 a 3.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Publicación con enlace", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE LA PUBLICACIÓN.",
        "TÍTULO SUGERIDO DE LA PÁGINA ENLAZADA.",
        "HASHTAGS: de 0 a 3.",
        "LLAMADO A LA ACCIÓN."]}
    ]
  },
  instagram: {
    nombre:"Instagram",
    rol:"persona de la marca que escribe para seguidores que buscan ideas y reconocimiento visual",
    publicoDefault:"seguidores de la marca interesados en el tema",
    medidas:[
      "Feed: 1080 × 1350 px (4:5), recomendado por la mayoría de guías. 1080 × 1080 px (1:1) también se acepta.",
      "Reels e historias: 1080 × 1920 px (9:16).",
      "Carrusel: la primera imagen define la proporción de todo el carrusel."
    ],
    longitud:[
      "Pie de foto: hasta 2.200 caracteres (verificar). Lo visible son las dos primeras líneas.",
      "Texto sobre la imagen: máximo 6 palabras por lámina (criterio del equipo)."
    ],
    hashtags:"3 a 5 relevantes. No llenar la publicación de hashtags.",
    habitos:[
      "La primera lámina del carrusel debe entenderse sola.",
      "En Reels, el primer segundo muestra el resultado o la pregunta, no la presentación.",
      "Respeta la zona de respeto del logo que indique el JSON maestro."
    ],
    fuentes:[
      ["Centro de ayuda de Instagram","https://help.instagram.com"],
      ["Guía secundaria: Buffer, tamaños de Instagram 2026","https://buffer.com/resources/instagram-image-size/"]
    ],
    formatos:[
      {nombre:"Carrusel", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO DE CADA LÁMINA: un titular de hasta 6 palabras y un cuerpo corto.",
        "DESCRIPCIÓN VISUAL LITERAL DE CADA LÁMINA.",
        "TEXTO DE LA PUBLICACIÓN (pie de foto).",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Imagen de feed 4:5", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "TEXTO QUE VA SOBRE LA IMAGEN.",
        "DESCRIPCIÓN VISUAL LITERAL DE LA IMAGEN.",
        "TEXTO DE LA PUBLICACIÓN (pie de foto).",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Reel (guion)", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "GUION ESCENA POR ESCENA: tiempo, plano, qué se ve, qué se dice y texto en pantalla.",
        "TEXTO DE LA PUBLICACIÓN.",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]}
    ]
  },
  tiktok: {
    nombre:"TikTok",
    rol:"persona de la marca que habla a cámara o muestra procesos, con frases cortas y ritmo rápido",
    publicoDefault:"público joven y curioso del sector",
    medidas:[
      "Video vertical: 1080 × 1920 px, proporción 9:16 (guía secundaria).",
      "Carrusel de fotos: la misma proporción 9:16 en todas las láminas (guía secundaria)."
    ],
    longitud:[
      "Descripción de pocas líneas. Límite de la descripción: 2.200 caracteres (verificar).",
      "El video manda; la descripción apoya."
    ],
    hashtags:"3 a 5, al final de la descripción.",
    habitos:[
      "Gancho en los primeros 2 o 3 segundos: una afirmación, una pregunta o una imagen inesperada.",
      "Guion en tres bloques: gancho, una sola idea y cierre con llamado a la acción.",
      "Texto en pantalla corto y lejos de los bordes y de los botones de la derecha.",
      "Frases cortas al hablar a cámara. No leer un texto."
    ],
    fuentes:[
      ["Centro de ayuda de TikTok","https://support.tiktok.com"],
      ["Guía secundaria: Heyorca, especificaciones de TikTok 2026","https://www.heyorca.com/blog/tiktok-media-specs-best-practices-2026"]
    ],
    formatos:[
      {nombre:"Video vertical (guion)", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "GANCHO: lo que se dice o se ve en los primeros 2 o 3 segundos.",
        "GUION EN TRES BLOQUES: gancho, desarrollo y cierre, con el tiempo aproximado de cada uno.",
        "PLANO Y TEXTO EN PANTALLA por cada bloque.",
        "DESCRIPCIÓN DE LA PUBLICACIÓN.",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]},
      {nombre:"Carrusel de fotos", entrega:[
        "OBJETIVO DE LA PIEZA: una frase.",
        "GANCHO: texto de la primera lámina.",
        "TEXTO DE CADA LÁMINA.",
        "DESCRIPCIÓN VISUAL LITERAL DE CADA LÁMINA (proporción 9:16).",
        "DESCRIPCIÓN DE LA PUBLICACIÓN.",
        "HASHTAGS: de 3 a 5.",
        "LLAMADO A LA ACCIÓN."]}
    ]
  },
  seo: {
    nombre:"Artículo SEO",
    rol:"redactor SEO de la marca",
    publicoDefault:"personas que buscan información sobre el tema de la marca",
    medidas:["Imagen destacada: nombre de archivo con la palabra clave y texto alt de máximo 125 caracteres."],
    longitud:[
      "Artículo: mínimo 100 palabras.",
      "Título: 50 a 60 caracteres. Snippet: 140 a 160 caracteres.",
      "Densidad de referencia: 1,5 %, con la tolerancia que definas en el validador."
    ],
    hashtags:"No aplica.",
    habitos:["Google no premia un porcentaje exacto. La densidad es un criterio de evaluación; el texto debe seguir leyéndose natural."],
    fuentes:[["Documentación de Google Search Central","https://developers.google.com/search/docs"]],
    formatos:[{nombre:"Artículo de blog", entrega:[]}]
  }
};

SC.PLANTILLA = {
  marca:{nombre:"",descripcion:"",publico:""},
  voz:{tono:"",tratamiento:"",palabras_que_usa:[],palabras_que_evita:[],emojis_permitidos:[],max_emojis_por_pieza:0},
  color:{primario:"",secundario:"",acento:"",fondo:"",texto:"",regla_de_uso:""},
  tipografia:{titulos:{fuente:"",peso:"",tamano:0,color:""},cuerpo:{fuente:"",peso:"",tamano:0,color:""},jerarquia:""},
  estilo_visual:{fotografia:"",composicion:"",formas:"",tratamiento_imagenes:""},
  logo:{archivo:"",posicion:"",tamano:"",zona_de_respeto:""},
  prohibiciones:[],
  formatos_por_red:{linkedin:{},facebook:{},instagram:{},tiktok:{}},
  referencias:[]
};

/* Marcas de ejemplo: CERICE 360 y su línea Cherry Tech. Reemplázalas con tu propia marca. */
SC.EJEMPLO = {
  marca:{nombre:"CERICE 360",descripcion:"Sistemas a la medida, webs, IA privada y servidores para empresas en Santa Cruz, Bolivia. Lema: «Crece completo.»",publico:"Dueños y encargados de pymes de Santa Cruz que quieren ordenar y hacer crecer su negocio"},
  voz:{tono:"Directo, claro y cercano; explica la tecnología sin palabras difíciles",tratamiento:"tú",palabras_que_usa:["sistema","a la medida","demo","crece","ordenado"],palabras_que_evita:["revolucionario","disruptivo","increíble","sinergia"],emojis_permitidos:["🍒","✅"],max_emojis_por_pieza:2},
  color:{primario:"#0B4A22",secundario:"#60971F",acento:"#E20B0D",fondo:"#FDFBF4",texto:"#13241A",texto_secundario:"#55605A",regla_de_uso:"Fondo crema #FDFBF4 con texto #13241A. Títulos en verde #0B4A22. El rojo #E20B0D solo en un elemento por pieza: el botón o la llamada a la acción."},
  tipografia:{titulos:{fuente:"Inter",peso:"Bold",tamano:72,color:"#0B4A22"},cuerpo:{fuente:"Inter",peso:"Regular",tamano:32,color:"#13241A"},jerarquia:"Título a 72 px en Inter Bold; subtítulo a 44 px en Inter SemiBold; cuerpo a 32 px en Inter Regular."},
  estilo_visual:{fotografia:"Pantallas de demo con datos de ejemplo, escritorio de trabajo ordenado o equipo armado sobre fondo claro",composicion:"Logo arriba al centro; titular en el tercio superior; llamada a la acción en una pastilla roja abajo",formas:"Anillos finos en verde hoja #60971F en las esquinas",tratamiento_imagenes:"Luz natural, colores reales, sin filtros; nunca datos reales de clientes"},
  logo:{archivo:"cerice360_horizontal.png",posicion:"Superior centrado",tamano:"Ancho de 40 % del lienzo",zona_de_respeto:"Margen igual a la altura de la cereza del isotipo en los cuatro lados"},
  prohibiciones:["Más de un elemento rojo por pieza","Datos, pantallas reales o contratos de clientes","Precios sin aprobar","Logo sobre fondos recargados"],
  formatos_por_red:{
    instagram:{feed:"1080x1350 px (4:5)",reel_historia:"1080x1920 px (9:16)",carrusel:"1080x1350 px (4:5) en todas las láminas"},
    linkedin:{imagen:"1200x627 px",documento:"1080x1350 px (4:5), PDF"},
    facebook:{imagen_horizontal:"1200x630 px",imagen_vertical:"1080x1350 px"},
    tiktok:{video:"1080x1920 px (9:16)"}
  },
  referencias:["https://cerice360.com"]
};

SC.EJEMPLO2 = {
  marca:{nombre:"Cherry Tech by cerice360.com",descripcion:"Alquiler y venta de PCs gamer, armado y servicio técnico en Santa Cruz, con entrega a domicilio.",publico:"Estudiantes y gamers de 15 a 30 años y oficinas pequeñas"},
  voz:{tono:"Gamer, enérgico y directo; frases cortas",tratamiento:"tú",palabras_que_usa:["setup","FPS","alquila","hoy","a domicilio"],palabras_que_evita:["económico","barato","increíble"],emojis_permitidos:["🎮","🍒","⚡"],max_emojis_por_pieza:3},
  color:{primario:"#0D0D0D",secundario:"#70C20F",acento:"#F40016",fondo:"#0D0D0D",texto:"#FFFFFF",texto_secundario:"#CFCFCF",regla_de_uso:"Fondo negro con texto blanco. Especificaciones en verde #70C20F. El rojo #F40016 para la palabra clave del titular (ej. HOY)."},
  tipografia:{titulos:{fuente:"Anton",peso:"Regular",tamano:104,color:"#FFFFFF"},cuerpo:{fuente:"Inter",peso:"Bold",tamano:32,color:"#FFFFFF"},jerarquia:"Titular a 104 px en mayúsculas; precios a 36 px en Inter Bold; detalles a 28 px."},
  estilo_visual:{fotografia:"PC gamer con luces RGB verde y rojo sobre fondo oscuro",composicion:"Titular a la izquierda, PC a la derecha, tabla de precios abajo y WhatsApp al pie",formas:"Bloques con esquinas cortadas y borde verde neón",tratamiento_imagenes:"Contraste alto, brillo de neón, fondo oscuro"},
  logo:{archivo:"logo_cherry_tech.png",posicion:"Superior izquierda, con el texto «Cherry Tech» al lado",tamano:"Ancho de 15 % del lienzo",zona_de_respeto:"Margen igual a la mitad del alto del logo"},
  prohibiciones:["Precios distintos a la tabla vigente","Fondos claros","Marcas de juegos sin licencia como imagen principal"],
  formatos_por_red:{
    instagram:{feed:"1080x1350 px (4:5)",reel_historia:"1080x1920 px (9:16)",carrusel:"1080x1350 px (4:5) en todas las láminas"},
    facebook:{imagen_horizontal:"1200x630 px",imagen_vertical:"1080x1350 px",marketplace:"1080x1080 px"},
    tiktok:{video:"1080x1920 px (9:16)"}
  },
  referencias:["https://cerice360.com"]
};

SC.ADJ = ["moderno","moderna","elegante","bonito","bonita","limpio","limpia","vibrante","minimalista","premium","atractivo","atractiva"];
SC.HEX_KEYS = ["primario","secundario","acento","fondo","texto"];
SC.REQ = ["marca","voz","color","tipografia","estilo_visual","logo","prohibiciones","formatos_por_red","referencias"];
