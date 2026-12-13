(function () {
"use strict";
/* ============================================================
   CATÁLOGO ACTIVO — Industria Gráfica Selva S.A.C.
   Equivalente funcional de catalogo.js (fuente principal de las
   fichas individuales). Identificadores slug reales.

   REGLA DE CLASIFICACIÓN APLICADA:
   · PDF «Tarjeta volante»  -> 4 productos independientes
     (tarjetas, volantes, tripticos, programas).
     Los acabados de tarjetas SON VARIANTES de un mismo producto.
   · PDF «Módulos y Parantes» -> 7 productos independientes
     (3 módulos + 4 parantes/displays). No se agrupan entre sí.
   · Los identificadores numéricos 1-17 pertenecen a script.js y
     NO se mezclan con esta base de datos.
   ============================================================ */
/* Teléfono central: cámbialo SOLO aquí y se actualiza en todo el catálogo */
const WHATSAPP_NUMERO = "51950433413";      // para enlaces de WhatsApp (wa.me)
const TELEFONO_MOSTRAR = "950 433 413";     // como se lee en pantalla
const TELEFONO_TEL = "+51950433413";        // para enlaces tel: (botón Llamar)
const RUC = "20600093089";
const SUCURSALES = [
    // Sedes según el catálogo en PDF (provincia de Satipo, Junín)
    { ciudad: "Satipo", detalle: "Jr. Colonos Fundadores N° 462 · Junín" },
    { ciudad: "Mazamari", detalle: "Sucursal · Junín" },          // PDF: 950 434 653 y 916 409 934 (por definir)
    { ciudad: "Pangoa", detalle: "Sucursal 1 · Junín" },
    { ciudad: "Pangoa", detalle: "Sucursal 2 · Junín" },
];
/* Fábrica equivalente a P(id, nombre, cat, desc, tags, car, extra) */
function P(id, nombre, cat, desc, tags, car, extra = {}) {
    return {
        id,
        nombre,
        cat,
        desc,
        tags,
        car,
        fuente: "Catálogo activo",
        ...extra,
        // Si falta el bloque de fotos de un producto en index.html, queda sin fotos en vez de romper la página
        imgs: Array.isArray(extra.imgs) ? extra.imgs.filter(Boolean) : [],
    };
}
const px = (u) => u;
/* Fotografías reales asociadas a cada producto.
   Ninguna imagen se comparte entre productos de distinto origen. */
const IMG = window.IMG_CATALOGO || {};
if (!window.IMG_CATALOGO) console.error("Falta el bloque <script> con window.IMG_CATALOGO antes de datos.js");
const IMAGENES_PRENSA = IMG.prensa;
const CATEGORIAS = [
    "Papelería corporativa",
    "Publicidad impresa",
    "Gran formato",
    "Letreros corpóreos",
    "Módulos publicitarios",
    "Parantes y displays",
    "Papelería comercial",
    "Detalles personalizados",
    "Trofeos",
    "Llaveros",
];
/* ---------------- PDF «TARJETA VOLANTE» ----------------
   Cuatro productos independientes extraídos del mismo documento. */
const tarjetas = P("tarjetas", "Tarjetas de presentación", "Papelería corporativa", "Tarjetas corporativas y personales con acabados de alta definición en cartulina couché de 350 gr.", ["tarjetas", "presentación", "business cards", "couché", "350 gr", "acabados", "hot stamping", "repujado", "troquelado", "laminado"], [
    ["Material", "Cartulina couché"],
    ["Gramaje", "350 gr"],
    ["Presentación", "Millar"],
    ["Acabado", "Según variante seleccionada"],
    ["Variantes disponibles", "6 acabados"],
], {
    personalizable: true,
    destacado: true,
    unidad: "Millar",
    fuente: "PDF «Tarjeta volante» · Producto 1 de 4",
    imgs: IMG.tarjetas,
    info: "Precio publicado por millar. El valor se actualiza automáticamente al elegir el acabado. Los acabados especiales se cotizan según el arte final.",
    rasgos: [
        "Cartulina couché de 350 gr",
        "Impresión de alta definición",
        "Seis acabados disponibles",
        "Arte revisado antes de imprimir",
        "Precio publicado por millar",
    ],
    variantes: [
        {
            id: "brillo-mate",
            corto: "Brillo y mate",
            precio: 100,
            dias: "2 a 3 días",
            papel: "Cartulina couché 350 gr",
            acab: "Barniz brillo o mate",
            desc: "Acabado estándar de alta definición con barniz brillante o mate a elección.",
            n: 1000,
            img: IMG.tarjetas[0],
        },
        {
            id: "sectorizado",
            corto: "Sectorizado",
            precio: 190,
            dias: null,
            papel: "Cartulina couché 350 gr",
            acab: "Barniz sectorizado",
            desc: "Barniz aplicado únicamente en zonas del diseño para generar contraste y relieve visual.",
            n: 1000,
            img: IMG.tarjetas[1],
        },
        {
            id: "laminado",
            corto: "Laminado",
            precio: 290,
            dias: null,
            papel: "Cartulina couché 350 gr",
            acab: "Laminado mate, brillo o soft touch",
            desc: "Película laminada sobre la tarjeta: mayor durabilidad y tacto premium.",
            n: 1000,
            img: IMG.tarjetas[5],
        },
        {
            id: "troquelado",
            corto: "Troquelado",
            precio: 175,
            dias: "2 a 4 días",
            papel: "Cartulina couché 350 gr",
            acab: "Troquelado a medida",
            desc: "Corte especial en esquinas, formas o siluetas propias del diseño.",
            n: 1000,
            img: IMG.tarjetas[2],
        },
        {
            id: "hot-stamping",
            corto: "Hot Stamping",
            precio: 290,
            dias: null,
            papel: "Cartulina couché 350 gr",
            acab: "Foil metálico por calor",
            desc: "Aplicación de foil metálico para logotipos y detalles de alto impacto.",
            n: 1000,
            img: IMG.tarjetas[4],
        },
        {
            id: "repujado",
            corto: "Repujado",
            precio: 290,
            dias: null,
            papel: "Cartulina couché 350 gr",
            acab: "Relieve en seco",
            desc: "Relieve sin tinta que da volumen al logotipo o a los elementos principales.",
            n: 1000,
            img: IMG.tarjetas[3],
        },
    ],
});
const volantes = P("volantes", "Volantes publicitarios", "Publicidad impresa", "Volantes en papel couché de 115, 150 o 200 gr, impresos a todo color tira y retira, en tamaños A6, A5, 20 × 21 cm y A4. Precio por millar, listos en 2 a 3 días.", ["volantes", "volante", "flyers", "flyer", "publicidad", "campañas", "difusión", "todo color", "full color", "tira y retira", "couché", "couche", "115 gr", "150 gr", "200 gr", "A6", "A5", "A4", "1/4 de oficio", "1/2 de oficio", "oficio", "millar"], [
    ["Producto", "Volantes publicitarios"],
    ["Material", "Papel couché"],
    ["Gramaje", "115 gr, 150 gr o 200 gr"],
    ["Impresión", "Full color tira y retira"],
    ["Medida", "A6 (1/4 de oficio), A5 (1/2 de oficio), 20 × 21 cm y A4 (oficio)"],
    ["Cantidad", "1000 unidades"],
    ["Entrega", "2 a 3 días"],
], {
    precio: 110.00,
    unidad: "Millar",
    dias: "2 a 3 días",
    personalizable: true,
    fuente: "PDF «Tarjeta volante» · Producto 2 de 4",
    imgs: IMG.volantes,
    info: "Desde S/ 110.00 el millar en A6, couché 115 gr. Revisa la lista de precios completa más abajo.",
    rasgos: [
        "Papel couché de 115, 150 o 200 gr",
        "Full color tira y retira",
        "Cuatro tamaños: A6, A5, 20 × 21 cm y A4",
        "Precio por millar (1000 unidades)",
        "Listos en 2 a 3 días",
    ],
    /* ---- LISTA DE PRECIOS ----
       Columnas = gramaje del papel. Cada fila = [tamaño, precio 115 gr, precio 150 gr, precio 200 gr].
       Para cambiar un precio, edita solo el número. */
    tarifasSub: "Ubica tu tamaño y el gramaje del papel. Toca un precio para cotizarlo por WhatsApp.",
    tarifasNota: "Precios en soles por 1000 unidades, impresos a todo color tira y retira. El diseño se coordina al hacer tu pedido.",
    tarifas: [
        {
            titulo: "Volante",
            papel: "Papel couché",
            impresion: "Full color tira y retira",
            dias: "2 a 3 días",
            cantidad: "1000 unidades (millar)",
            columna0: "Tamaño",
            tamanos: ["115 gr", "150 gr", "200 gr"],
            filas: [
                ["A6 - 1/4 de oficio", 110, 120, 150],
                ["A5 - 1/2 de oficio", 150, 165, 215],
                ["Tamaño 20 × 21 cm",  205, 220, 300],
                ["A4 - oficio",        230, 250, 365],
            ],
        },
    ],
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar Volantes publicitarios. ¿Me ayudan con tamaños, gramajes y tiempos de entrega?",
});
const tripticos = P("tripticos", "Trípticos", "Publicidad impresa", "Trípticos de tres cuerpos con plegado preciso, ideales para presentar servicios, menús, rutas y portafolios.", ["trípticos", "tripticos", "plegado", "folleto", "tres cuerpos", "servicios"], [
    ["Producto", "Tríptico de tres cuerpos"],
    ["Plegado", "Tres cuerpos"],
    ["Impresión", "Todo color"],
    ["Gramaje", "Según cotización"],
], {
    precio: 230.00,
    personalizable: true,
    fuente: "PDF «Tarjeta volante» · Producto 3 de 4",
    imgs: IMG.tripticos,
    info: "Producto independiente del PDF «Tarjeta volante», con especificaciones propias y fotografías exclusivas.",
    rasgos: [
        "Tres cuerpos con plegado parejo",
        "Impresión por ambas caras",
        "Diseño editorial personalizado",
        "Presentación profesional de servicios",
    ],
});
const programas = P("programas", "Programas", "Publicidad impresa", "Programas impresos para eventos, ceremonias, actividades institucionales y celebraciones, con diagramación a medida.", ["programas", "eventos", "ceremonias", "institucional", "diagramación"], [
    ["Producto", "Programas para eventos"],
    ["Uso", "Eventos y ceremonias"],
    ["Impresión", "Todo color"],
    ["Formato", "Según cotización"],
], {
    precio: 890.00,
    personalizable: true,
    fuente: "PDF «Tarjeta volante» · Producto 4 de 4",
    imgs: IMG.programas,
    info: "Producto independiente del PDF «Tarjeta volante». El formato y la cantidad se definen según el evento.",
    rasgos: [
        "Diagramación según el evento",
        "Impresión de alta definición",
        "Tirajes cortos y largos",
        "Coordinación con fecha del evento",
    ],
});
/* ---------------- Catálogo activo (papelería e impresa) ---------------- */
const membretes = P("membretes", "Membretes institucionales", "Papelería corporativa", "Hojas membretadas en papel bond de 90 gr con la identidad de tu empresa, impresas a full color o a un color, en tamaños A3, A4 (oficio) y A5 (1/2 oficio). Listas en 2 a 3 días.", ["membretes", "membrete", "papel membretado", "hojas membretadas", "hojas", "institucional", "papelería", "correspondencia", "documentos", "bond", "90 gr", "A3", "A4", "A5", "oficio", "1/2 oficio", "full color", "un color", "millar"], [
    ["Producto", "Hojas membretadas"],
    ["Material", "Papel bond"],
    ["Gramaje", "90 gr"],
    ["Impresión", "Full color o a un color, solo tira (una cara)"],
    ["Medida", "A3, A4 (oficio) y A5 (1/2 oficio)"],
    ["Cantidad", "500 o 1000 unidades"],
    ["Entrega", "2 a 3 días"],
], {
    precio: 100.00,
    unidad: "Millar",
    dias: "2 a 3 días",
    personalizable: true,
    imgs: IMG.membretes,
    info: "Desde S/ 100.00 el millar en A5 a un color. Revisa la lista de precios completa más abajo.",
    rasgos: [
        "Papel bond de 90 gr",
        "Full color o a un color",
        "Tamaños A3, A4 (oficio) y A5 (1/2 oficio)",
        "Paquetes de 500 o 1000 hojas",
        "Listas en 2 a 3 días",
    ],
    /* ---- LISTA DE PRECIOS ----
       Columnas = tipo de impresión y cantidad. Cada fila = [tamaño, full color 1000, full color 500, un color 1000].
       Para cambiar un precio, edita solo el número. */
    tarifasSub: "Ubica tu tamaño y elige full color o a un color. Toca un precio para cotizarlo por WhatsApp.",
    tarifasNota: "Precios en soles por paquete, impresos solo tira (una cara). El logotipo y los datos de tu empresa se coordinan al hacer tu pedido.",
    tarifas: [
        {
            titulo: "Papel membretado",
            papel: "Papel bond 90 gr",
            impresion: "Solo tira (una cara)",
            dias: "2 a 3 días",
            columna0: "Tamaño",
            tamanos: ["Full color · 1000 und.", "Full color · 500 und.", "Un color · 1000 und."],
            filas: [
                ["A3",                360, 300, 190],
                ["A4 - oficio",       220, 190, 150],
                ["A5 - 1/2 oficio",   190, 170, 100],
            ],
        },
    ],
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar hojas membretadas. ¿Me ayudan con tamaños, cantidades y tiempos de entrega?",
});
const comprobantes = P("comprobantes", "Formatos y comprobantes de pago", "Papelería corporativa", "Boletas, facturas, guías de remisión, notas de crédito y más en papel químico autocopiativo, con numeración correlativa y de 1 a 4 copias.", ["formatos", "comprobantes", "boletas", "boleta de venta", "facturas", "factura", "guía de remisión", "guia de remision", "guía remitente", "guía transportista", "guía madera", "nota de crédito", "nota de débito", "liquidación", "recibo por honorarios", "comandas", "pesos y medidas", "papel químico", "autocopiativo", "numeración", "copias", "talonarios"], [
    ["Producto", "Formatos y comprobantes de pago"],
    ["Material", "Papel químico autocopiativo"],
    ["Copias", "1 original + 1, 2, 3 o 4 copias según el documento"],
    ["Formato", "1/6, 1/4, 1/3, 1/2 oficio y oficio"],
    ["Cantidad", "50, 100, 200, 500 y 1000 unidades"],
    ["Numeración", "Correlativa"],
], {
    precio: 40,
    unidad: "50 unidades",
    personalizable: true,
    imgs: IMG.comprobantes,
    info: "Desde S/ 40.00 por 50 unidades en 1/6 de oficio. Revisa la lista de precios completa más abajo.",
    rasgos: [
        "Papel químico autocopiativo",
        "Numeración correlativa",
        "De 1 a 4 copias según el documento",
        "Cinco tamaños: de 1/6 de oficio a oficio",
        "Datos legales del emisor",
    ],
    /* ---- LISTA DE PRECIOS (tabla de la ficha) ----
       Cada grupo es una pestaña. "tamanos" son las columnas y cada fila
       es [cantidad, precio del 1er tamaño, precio del 2do, ...].
       Para cambiar un precio, edita solo el número. */
    tarifas: [
        {
            titulo: "Boleta de venta",
            papel: "Papel químico autocopiativo",
            copias: "1 original + 1 copia",
            documentos: ["Boleta de venta", "Comandas", "Pesos y medidas"],
            tamanos: ["1/4 oficio", "1/2 oficio", "Oficio", "1/3 oficio", "1/6 oficio"],
            filas: [
                ["50 und.",   45, 60, 100, 60, 40],
                ["100 und.",  50, 70, 110, 65, 45],
                ["200 und.",  55, 80, 130, 75, 50],
                ["500 und.",  70, 110, 160, 95, 65],
                ["1000 und.", 95, 160, 230, 125, 80],
            ],
        },
        {
            titulo: "Guía remitente",
            papel: "Papel químico autocopiativo",
            copias: "1 original + 2 copias",
            documentos: ["Guía de remisión remitente", "Nota de crédito", "Nota de débito", "Liquidación", "Comprobante de operaciones (Ley)", "Recibo por honorarios"],
            tamanos: ["1/4 oficio", "1/2 oficio", "Oficio", "1/3 oficio", "1/6 oficio"],
            filas: [
                ["50 und.",   50, 70, 105, 65, 45],
                ["100 und.",  55, 75, 120, 70, 50],
                ["200 und.",  60, 90, 150, 80, 55],
                ["500 und.",  85, 135, 240, 110, 70],
                ["1000 und.", 120, 210, 300, 160, 95],
            ],
        },
        {
            titulo: "Guía transportista",
            papel: "Papel químico autocopiativo",
            copias: "1 original + 3 copias",
            documentos: ["Guía de remisión transportista"],
            tamanos: ["1/4 oficio", "1/2 oficio", "Oficio"],
            filas: [
                ["50 und.",   60, 75, 110],
                ["100 und.",  65, 85, 130],
                ["200 und.",  75, 105, 170],
                ["500 und.",  100, 160, 290],
                ["1000 und.", 145, 260, 405],
            ],
        },
        {
            titulo: "Factura",
            papel: "Papel químico autocopiativo",
            copias: "1 original + 3 copias + reverso",
            documentos: ["Factura"],
            tamanos: ["1/2 oficio", "Oficio"],
            filas: [
                ["50 und.",   90, 120],
                ["100 und.",  100, 145],
                ["200 und.",  120, 185],
                ["500 und.",  180, 310],
                ["1000 und.", 280, 425],
            ],
        },
        {
            titulo: "Guía madera",
            papel: "Papel químico autocopiativo",
            copias: "1 original + 4 copias",
            documentos: ["Guía de remisión madera"],
            tamanos: ["1/2 oficio", "Oficio"],
            filas: [
                ["50 und.",   85, 120],
                ["100 und.",  100, 150],
                ["200 und.",  135, 205],
                ["500 und.",  255, 360],
                ["1000 und.", 380, 470],
            ],
        },
    ],
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar formatos / comprobantes de pago (boletas, facturas, guías). ¿Me ayudan con precios y tiempos de entrega?",
});
const folders = P("folders", "Folders corporativos", "Papelería corporativa", "Folders y porta documentos impresos con la marca, pensados para entregas comerciales y presentaciones.", ["folders", "carpetas", "porta documentos", "corporativo", "presentaciones"], [
    ["Producto", "Folders corporativos"],
    ["Uso", "Entregas comerciales"],
    ["Impresión", "Todo color"],
    ["Formato", "Según cotización"],
], {
    precio: null,
    personalizable: true,
    imgs: IMG.folders,
    info: "Pueden incluir bolsillo interior, ranura para tarjeta y datos de contacto.",
    rasgos: [
        "Bolsillo interior disponible",
        "Ranura para tarjeta de presentación",
        "Refuerzo estructural",
        "Acabado acorde a la marca",
    ],
});
const sellos = P("sellos", "Sellos", "Papelería corporativa", "Sellos automáticos y de madera con la información oficial de tu empresa para validación de documentos.", ["sellos", "automáticos", "madera", "firma", "documentos", "oficina"], [
    ["Producto", "Sellos empresariales"],
    ["Tipo", "Automático o de madera"],
    ["Uso", "Validación de documentos"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    personalizable: true,
    imgs: IMG.sellos,
    info: "El contenido del sello (nombre, RUC, cargo) se define al momento del pedido.",
    rasgos: [
        "Automáticos y de madera",
        "Impresión nítida del contenido",
        "Recambio de tinta disponible",
        "Contenido personalizado",
    ],
});
const stickers = P("stickers", "Stickers y etiquetas", "Publicidad impresa", "Stickers y etiquetas en vinil con corte a medida para productos, packaging, laptops y señalización.", ["stickers", "etiquetas", "vinil", "corte", "packaging", "calcomanías"], [
    ["Producto", "Stickers y etiquetas"],
    ["Material", "Vinil"],
    ["Corte", "A medida"],
    ["Medida", "Según cotización"],
], {
    precio: 45.00,
    personalizable: true,
    imgs: IMG.stickers,
    info: "Disponibles en planchas o unidades troqueladas, con acabado brillante o mate.",
    rasgos: [
        "Vinil resistente",
        "Corte a medida",
        "Acabado brillante o mate",
        "Aplicación en productos y superficies",
    ],
});
const banners = P("banners", "Banners", "Gran formato", "Banners impresos en gran formato con estructura o bastidor, para ferias, fachadas, eventos y campañas en vía pública.", ["banners", "gran formato", "ferias", "eventos", "bastidor", "lona"], [
    ["Producto", "Banners de gran formato"],
    ["Impresión", "Gran formato"],
    ["Uso", "Ferias, fachadas y eventos"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    imgs: IMG.banners,
    info: "Se entregan con acabado de refuerzo y sistema de sujeción según el lugar de instalación.",
    rasgos: [
        "Impresión de gran formato",
        "Refuerzo de bordes y ojales",
        "Apto para interior y exterior",
        "Instalación coordinada",
    ],
});
/* ---------------- PDF «MÓDULOS Y PARANTES» ----------------
   3 módulos + 4 parantes/displays = 7 productos independientes. */
const moduloPublicitario = P("modulo-publicitario", "Módulo publicitario", "Módulos publicitarios", "Módulo publicitario de estructura lineal para ferias, activaciones y puntos de atención con gráfica personalizada.", ["módulo", "modulo", "publicitario", "ferias", "stand", "activaciones"], [
    ["Producto", "Módulo publicitario"],
    ["Estructura", "Módulo lineal"],
    ["Gráfica", "Personalizada"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    fuente: "PDF «Módulos y Parantes» · Módulo 1 de 3",
    imgs: IMG.moduloPublicitario,
    info: "Producto independiente dentro del grupo de MÓDULOS. No se comercializa como variante del parante publicitario.",
    rasgos: [
        "Estructura lineal para feria",
        "Gráfica impresa a medida",
        "Montaje y desmontaje rápido",
        "Reutilizable con cambio de gráfica",
    ],
});
const parantePublicitario = P("parante-publicitario", "Parante publicitario", "Parantes y displays", "Parante publicitario de piso con gráfica impresa, para señalización, promociones y guía de clientes en interiores.", ["parante", "publicitario", "piso", "señalización", "display", "promociones"], [
    ["Producto", "Parante publicitario"],
    ["Tipo", "Parante de piso"],
    ["Gráfica", "Personalizada"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    fuente: "PDF «Módulos y Parantes» · Parante 1 de 4",
    imgs: IMG.parantePublicitario,
    info: "Producto independiente dentro del grupo PARANTES Y DISPLAYS. No debe confundirse con los módulos.",
    rasgos: [
        "Soporte de piso estable",
        "Gráfica intercambiable",
        "Ideal para señalización interna",
        "Liviano y reubicable",
    ],
});
const rollScreen = P("roll-screen", "Roll Screen", "Parantes y displays", "Sistema retráctil Roll Screen con gráfica enrollable, base metálica y bolso de transporte para activaciones móviles.", ["roll screen", "retráctil", "roller", "display", "ferias", "portátil"], [
    ["Producto", "Roll Screen"],
    ["Tipo", "Retráctil con base"],
    ["Gráfica", "Enrollable personalizada"],
    ["Medida", "Según cotización"],
], {
    precio: 165.00,
    destacado: true,
    personalizable: true,
    fuente: "PDF «Módulos y Parantes» · Parante 2 de 4",
    imgs: IMG.rollScreen,
    info: "Producto independiente del Roll Screen Extra: se comercializan como dos referencias distintas.",
    rasgos: [
        "Gráfica enrollable de montaje rápido",
        "Base metálica de apoyo",
        "Transporte sencillo",
        "Cambio de gráfica sin cambiar estructura",
    ],
});
const cartasMenu = P("cartas-menu", "Cartas de menú", "Papelería comercial", "Cartas gastronómicas personalizadas e impresas a todo color, con acabado enmicado brillante. Ideales para restaurantes, cevicherías y negocios gastronómicos que buscan presentar sus platos, especialidades y precios de manera atractiva y profesional.", ["cartas", "cartas de menú", "menú", "menus", "cartas gastronómicas", "enmicado", "laminado", "restaurantes", "cevicherías", "cafeterías", "impresión gastronómica"], [
    ["Producto", "Cartas de menú"],
    ["Uso", "Restaurantes, cevicherías, cafeterías y establecimientos gastronómicos"],
    ["Impresión", "Impresión digital a todo color"],
    ["Formato", "Según diseño y cotización"],
], {
    precio: null,
    personalizable: true,
    imgs: IMG.cartasMenu,
    info: "Elaboradas con impresión de alta calidad y protección enmicada para brindar mayor durabilidad, facilitar la limpieza y proteger el diseño del uso diario.",
    rasgos: [
        "Acabado enmicado brillante",
        "Impresión a todo color",
        "Diseño personalizado",
        "Protección contra salpicaduras y manchas",
        "Presentación profesional y atractiva",
    ],
    adicional: "Acabado enmicado brillante que protege la impresión, mejora la presentación visual y facilita la limpieza. Las medidas y características se definen según los requerimientos del cliente.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para las Cartas de menú enmicadas. Me gustaría conocer las medidas, cantidades y acabados disponibles.",
});
const displaysMesa = P("displays-mesa-personalizados", "Displays de mesa personalizados", "Parantes y displays", "Displays de mesa personalizados, ideales para colocar sobre mostradores, mesas y espacios de atención al cliente. Permiten presentar códigos QR de TikTok, Yape, Plin, WiFi, redes sociales y otros medios de contacto, facilitando la interacción de los clientes con tu negocio.", ["displays de mesa", "display de mesa", "porta QR", "QR personalizado", "display de sobremesa", "TikTok", "Yape", "Plin", "WiFi", "redes sociales", "publicidad para negocios", "mostradores", "centros de mesa"], [
    ["Producto", "Displays de mesa personalizados"],
    ["Uso", "Mostradores, restaurantes, cafeterías, tiendas, recepciones y establecimientos comerciales"],
    ["Fabricación", "Según diseño y requerimiento del cliente"],
    ["Formato", "Diferentes formas y dimensiones según cotización"],
], {
    precio: null,
    personalizable: true,
    imgs: IMG.displaysMesa,
    info: "Una solución práctica y atractiva para mostrar información digital y promocionar tu negocio. Se personalizan según la identidad visual, las necesidades y las preferencias de cada cliente.",
    rasgos: [
        "Diseño personalizado con la identidad de tu negocio",
        "Espacio para colocar códigos QR",
        "Ideales para TikTok, Yape, Plin, WiFi y redes sociales",
        "Presentación física para mesas y mostradores",
        "Diferentes formas y dimensiones según requerimiento",
        "Acabados visuales profesionales",
        "Ideales para restaurantes, cafeterías, tiendas y otros establecimientos comerciales",
    ],
    adicional: "Displays diseñados para presentar información comercial, códigos QR y medios de contacto. Los materiales, dimensiones, colores y acabados se determinan según los requerimientos del cliente.",
    mensajeWa: "Hola, estoy interesado(a) en los Displays de mesa personalizados. Me gustaría recibir información sobre los modelos, materiales y precios.",
});
const detalleRecordatorio = P("detalle-recordatorio", "Detalle recordatorio", "Detalles personalizados", "Detalle recordatorio en madera con grabado y corte láser, personalizado con fotos, nombres y mensajes para fechas especiales como el Día del Padre, el Día de la Madre, aniversarios y cumpleaños.", ["detalle recordatorio", "detalles personalizados", "recuerdo", "regalo personalizado", "regalo", "día del padre", "día de la madre", "aniversario", "cumpleaños", "madera", "grabado láser", "corte láser", "marco de fotos", "placa", "souvenir"], [
    ["Producto", "Detalle recordatorio"],
    ["Estructura", "Placa de madera con base de soporte, en capas de madera clara y oscura"],
    ["Gráfica", "Personalizada: fotos, nombres y frases grabadas"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    imgs: IMG.detalleRecordatorio,
    info: "Producto independiente dentro del grupo de DETALLES PERSONALIZADOS. El precio varía según el modelo, el tamaño y el nivel de personalización.",
    rasgos: [
        "Grabado y corte láser en madera",
        "Foto, nombre y mensaje personalizados",
        "Modelos para papá, mamá y más",
        "Listo para regalar y exhibir",
    ],
    adicional: "Modelo, tamaño, cantidad de fotos, texto y acabados se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para un Detalle recordatorio personalizado. Me gustaría conocer los modelos, medidas y tiempos de entrega.",
});
/* ---------------- CATÁLOGO «LETREROS CORPÓREOS» ----------------
   8 productos independientes (uno por sección del catálogo en PDF). */
const letreroLuminoso = P("letrero-luminoso", "Letrero luminoso", "Letreros corpóreos", "Letrero luminoso con banner translúcido sobre estructura metálica e iluminación con tubos LED, para fachadas de boticas, ópticas, restaurantes y negocios en general.", ["letrero luminoso", "letreros luminosos", "luminoso", "banner translúcido", "tubos LED", "fachada", "botica", "publicidad exterior", "letrero para negocio"], [
    ["Producto", "Letrero luminoso"],
    ["Material", "Banner translúcido, estructura metálica, tubos LED, laterales de banner negro y ángulo de aluminio"],
    ["Estructura", "Estructura metálica con ángulo de aluminio y laterales de banner negro"],
    ["Iluminación", "Tubos LED"],
    ["Gráfica", "Banner translúcido impreso con tu diseño"],
    ["Medida", "Según la necesidad del cliente"],
    ["Entrega", "Se confirma al cotizar"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: false,
    personalizable: true,
    // dias: el catálogo no indica tiempo de entrega
    fuente: "Catálogo «Letreros corpóreos» · Letrero luminoso",
    imgs: IMG.letreroLuminoso,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Banner translúcido que se ilumina por dentro", "Estructura metálica con ángulo de aluminio", "Iluminación con tubos LED", "Armado, diseño e instalación incluidos"],
    adicional: "Las medidas se definen según la necesidad del cliente y el local donde se instalará. El catálogo no publica tiempo de entrega para este modelo: se confirma al cotizar.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero luminoso. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const luminosoRotulado = P("luminoso-rotulado", "Luminoso rotulado", "Letreros corpóreos", "Letrero luminoso rotulado con vinil sobre estructura metálica e iluminación con fluorescentes, ideal para fachadas, avisos verticales y paneles de gran tamaño.", ["luminoso rotulado", "letrero rotulado", "rotulado", "vinil", "fluorescentes", "fachada", "aviso vertical", "publicidad exterior", "letrero para negocio"], [
    ["Producto", "Luminoso rotulado"],
    ["Material", "Vinil rotulado, estructura metálica, fluorescentes, laterales de banner negro y ángulo de aluminio"],
    ["Estructura", "Estructura metálica con ángulo de aluminio y laterales de banner negro"],
    ["Iluminación", "Fluorescentes"],
    ["Gráfica", "Vinil rotulado con tu diseño"],
    ["Medida", "Según la necesidad del cliente"],
    ["Entrega", "Se confirma al cotizar"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: false,
    personalizable: true,
    // dias: el catálogo no indica tiempo de entrega
    fuente: "Catálogo «Letreros corpóreos» · Luminoso rotulado",
    imgs: IMG.luminosoRotulado,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Gráfica en vinil rotulado", "Estructura metálica con ángulo de aluminio", "Iluminación con fluorescentes", "Armado, diseño e instalación incluidos"],
    adicional: "Las medidas se definen según la necesidad del cliente. El catálogo no publica tiempo de entrega para este modelo: se confirma al cotizar.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Luminoso rotulado. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const letrero3d = P("letrero-3d", "Letrero 3D", "Letreros corpóreos", "Letras corpóreas en 3D sobre base de policarbonato, en PVC celtex o acrílico con iluminación LED, para dar relieve y presencia a tu marca en fachadas y locales.", ["letrero 3D", "letreros 3D", "letras 3D", "letras corpóreas", "corpóreo", "acrílico", "PVC celtex", "LED", "fachada", "publicidad exterior"], [
    ["Producto", "Letrero 3D"],
    ["Material", "Base policarbonato, PVC celtex y acrílico, estructura metálica, iluminación de energía, transformador y cable estañado sólido"],
    ["Estructura", "Letras corpóreas sobre base de policarbonato y estructura metálica"],
    ["Iluminación", "Iluminación de energía con transformador y cable estañado sólido"],
    ["Gráfica", "Letras en PVC celtex o acrílico con tu logotipo"],
    ["Medida", "Según cotización"],
    ["Entrega", "7 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    dias: "7 días",
    fuente: "Catálogo «Letreros corpóreos» · Letrero 3D",
    imgs: IMG.letrero3d,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Letras corpóreas con efecto 3D", "PVC celtex o acrílico", "Iluminación LED con transformador", "Armado, diseño e instalación incluidos", "Entrega en 7 días"],
    adicional: "Medidas, colores y tipo de iluminación se definen según el diseño y el local de cada cliente.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero 3D. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const letrero3dMadera = P("letrero-3d-base-madera", "Letrero 3D base madera", "Letreros corpóreos", "Letras 3D en PVC celtex o acrílico montadas sobre una base de madera, con iluminación LED. Un acabado cálido para restaurantes, bares, tiendas y consultorios.", ["3D base madera", "letrero con madera", "base de madera", "letras 3D", "letras corpóreas", "PVC celtex", "acrílico", "LED", "restaurante", "bar", "fachada"], [
    ["Producto", "Letrero 3D base madera"],
    ["Material", "Base de madera, PVC celtex y acrílico, iluminación de energía, transformador y cable estañado sólido"],
    ["Estructura", "Base de madera con letras corpóreas"],
    ["Iluminación", "Iluminación de energía con transformador y cable estañado sólido"],
    ["Gráfica", "Letras en PVC celtex o acrílico con tu logotipo"],
    ["Medida", "Según cotización"],
    ["Entrega", "7 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: false,
    personalizable: true,
    dias: "7 días",
    fuente: "Catálogo «Letreros corpóreos» · Letrero 3D base madera",
    imgs: IMG.letrero3dMadera,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Base de madera con letras en relieve", "PVC celtex o acrílico", "Iluminación LED con transformador", "Armado, diseño e instalación incluidos", "Entrega en 7 días"],
    adicional: "El diseño de la base, el tipo de madera, los colores y las medidas se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero 3D base madera. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const letreroNeon = P("letrero-neon", "Letrero neón", "Letreros corpóreos", "Letreros de neón LED sobre base de acrílico transparente, con tu logo, frase o figura en los colores que elijas. Para bares, restaurantes, barberías, tiendas y decoración.", ["neón", "letrero neón", "neon", "neón LED", "letrero de pared", "acrílico transparente", "bar", "barbería", "decoración", "figura", "frase"], [
    ["Producto", "Letrero neón"],
    ["Material", "Base de acrílico transparente, neón, estructura metálica, iluminación de energía, transformador y cable estañado sólido"],
    ["Estructura", "Base de acrílico transparente con estructura metálica"],
    ["Iluminación", "Neón con transformador y cable estañado sólido"],
    ["Gráfica", "Logo, frase o figura en neón, en los colores que elijas"],
    ["Medida", "Según cotización"],
    ["Entrega", "7 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    dias: "7 días",
    fuente: "Catálogo «Letreros corpóreos» · Letrero neón",
    imgs: IMG.letreroNeon,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Neón sobre base de acrílico transparente", "Logos, frases y figuras personalizadas", "Colores a elección", "Armado, diseño e instalación incluidos", "Entrega en 7 días"],
    adicional: "El diseño, los colores y las medidas se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero neón. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const letreroRetroiluminado = P("letrero-retroiluminado", "Letrero retroiluminado", "Letreros corpóreos", "Letras corpóreas con luz LED por detrás que proyecta un halo sobre la pared. Se hacen en PVC celtex o acrílico y dan un efecto elegante de día y de noche.", ["retroiluminado", "letrero retroiluminado", "letras retroiluminadas", "halo", "LED", "PVC celtex", "acrílico", "vinil", "neón", "fachada", "interior"], [
    ["Producto", "Letrero retroiluminado"],
    ["Material", "Base policarbonato, PVC celtex y acrílico, vinil, estructura metálica, LED, neón y transformador"],
    ["Estructura", "Letras corpóreas con estructura metálica y base de policarbonato"],
    ["Iluminación", "LED o neón retroiluminado con transformador"],
    ["Gráfica", "Letras en PVC celtex o acrílico, con vinil"],
    ["Medida", "Según cotización"],
    ["Entrega", "7 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    dias: "7 días",
    fuente: "Catálogo «Letreros corpóreos» · Letrero retroiluminado",
    imgs: IMG.letreroRetroiluminado,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Luz por detrás de las letras (efecto halo)", "PVC celtex, acrílico y vinil", "Iluminación LED o neón", "Armado, diseño e instalación incluidos", "Entrega en 7 días"],
    adicional: "Los materiales, colores, medidas y tipo de iluminación se definen según tu diseño y el lugar de instalación.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero retroiluminado. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const letreroTriangular = P("letrero-triangular", "Letrero triangular", "Letreros corpóreos", "Letrero triangular vertical de tres caras, con vinil rotulado y luces, que se ve desde ambos lados de la calle. Ideal para boticas, peluquerías, pollerías y kioscos.", ["letrero triangular", "triangular", "letrero vertical", "tres caras", "gancho", "botica", "peluquería", "pollería", "vinil rotulado", "luces"], [
    ["Producto", "Letrero triangular"],
    ["Material", "Vinil rotulado, estructura metálica, luces y ángulo de aluminio"],
    ["Estructura", "Estructura metálica triangular con ángulo de aluminio y gancho de sujeción"],
    ["Iluminación", "Luces"],
    ["Gráfica", "Vinil rotulado en sus tres caras"],
    ["Medida", "Según cotización"],
    ["Entrega", "3 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: false,
    personalizable: true,
    dias: "3 días",
    fuente: "Catálogo «Letreros corpóreos» · Letrero triangular",
    imgs: IMG.letreroTriangular,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Tres caras visibles", "Vinil rotulado", "Estructura metálica con ángulo de aluminio", "Armado, diseño e instalación incluidos", "Entrega en 3 días"],
    adicional: "Las medidas y el diseño de cada cara se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Letrero triangular. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const luminosoCircular = P("luminoso-circular", "Luminoso circular - Jalavista", "Letreros corpóreos", "Letrero luminoso circular tipo jalavista, con vinil rotulado o lona sobre estructura metálica y fluorescentes. Se instala saliente de la pared para verse desde la calle.", ["luminoso circular", "letrero circular", "jalavista", "redondo", "vinil rotulado", "lona", "fluorescentes", "saliente", "fachada", "publicidad exterior"], [
    ["Producto", "Luminoso circular - Jalavista"],
    ["Material", "Vinil rotulado o lona, estructura metálica, fluorescentes, laterales de banner negro y ángulo de aluminio"],
    ["Estructura", "Estructura metálica circular con ángulo de aluminio y laterales de banner negro"],
    ["Iluminación", "Fluorescentes"],
    ["Gráfica", "Vinil rotulado o lona con tu diseño"],
    ["Medida", "Según cotización"],
    ["Entrega", "3 días"],
    ["Incluye", "Armado, diseño e instalación"],
], {
    precio: null,
    destacado: false,
    personalizable: true,
    dias: "3 días",
    fuente: "Catálogo «Letreros corpóreos» · Luminoso circular - Jalavista",
    imgs: IMG.luminosoCircular,
    info: "Producto independiente dentro del grupo de LETREROS CORPÓREOS. El precio varía según el tamaño, los materiales, el tipo de iluminación y la instalación.",
    rasgos: ["Forma circular tipo jalavista", "Vinil rotulado o lona", "Iluminación con fluorescentes", "Armado, diseño e instalación incluidos", "Entrega en 3 días"],
    adicional: "El diámetro y el diseño se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero solicitar una cotización para: Luminoso circular - Jalavista. Me gustaría conocer medidas, materiales, tiempo de entrega e instalación.",
});
const trofeos = P("trofeos", "Trofeos", "Trofeos", "Trofeos personalizados en acrílico con impresión UV a todo color, en MDF con corte y grabado láser, y con luces en acrílico grabado con láser sobre base LED RGB. Ideales para premiaciones deportivas, académicas y corporativas, concursos, regalos y reconocimientos especiales.", ["trofeos", "trofeo", "trofeo acrílico", "trofeo MDF", "trofeos con luces", "trofeo con luz", "acrílico", "impresión UV", "base MDF", "MDF", "madera", "grabado láser", "corte láser", "lámpara LED", "lámpara 3D", "luz RGB", "RGB", "control remoto", "premiación", "reconocimiento", "placa de reconocimiento", "campeonato", "torneo", "graduación", "premio", "copa", "pergamino", "regalo personalizado", "personalizado"], [
    ["Producto", "Trofeos personalizados"],
    ["Modelos", "Acrílico con impresión UV, MDF con corte y grabado láser, y acrílico grabado con luces"],
    ["Materiales", "Acrílico, MDF y base LED según el modelo"],
    ["Gráfica", "Personalizada con logo, nombre, fecha, mensaje y diseño"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    imgs: IMG.trofeos,
    info: "Producto independiente dentro del grupo de TROFEOS. El precio varía según el modelo, el diseño, la cantidad y el nivel de personalización.",
    rasgos: [
        "Impresión UV a todo color con tu logo",
        "Corte y grabado láser en MDF",
        "Trofeos con luz RGB y control remoto",
        "Ideal para torneos, colegios y empresas",
    ],
    adicional: "El modelo, el texto, el logo, el año, el tipo de base, los colores y las medidas se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar Trofeos personalizados. Necesito información sobre modelos, diseños, cantidades y precios.",
});
const llaverosPersonalizados = P("llaveros-personalizados", "Llaveros personalizados", "Llaveros", "Llaveros personalizados con grabado láser o impresión a todo color: corazones para parejas con nombres y fecha, y llaveros con tu logo cortados a la silueta del diseño. Ideales como regalo, souvenir, recuerdo turístico o publicidad para tu negocio.", ["llaveros", "llavero", "llavero personalizado", "llavero de pareja", "llavero corazón", "corazón partido", "llavero con logo", "llavero publicitario", "souvenir", "recuerdo", "recuerdo turístico", "regalo personalizado", "aniversario", "san valentín", "MDF", "grabado láser", "corte contorno", "impresión UV"], [
    ["Producto", "Llaveros personalizados"],
    ["Material", "MDF o acrílico, según diseño"],
    ["Gráfica", "Grabado láser o impresión a todo color"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    imgs: IMG.llaverosPersonalizados,
    info: "Producto independiente dentro del grupo de LLAVEROS. El precio varía según el modelo, la cantidad y el nivel de personalización.",
    rasgos: [
        "Nombres, fechas y logos personalizados",
        "Grabado láser o impresión a todo color",
        "Corte a la forma del diseño",
        "Con argolla y cadena para llavero",
    ],
    adicional: "El diseño, los textos, el tamaño y la cantidad se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar Llaveros personalizados. Necesito información sobre modelos, diseños, cantidades y precios.",
});
const diplomasMedallas = P("diplomas-medallas", "Diplomas y medallas", "Trofeos", "Diplomas y medallas personalizados para premiaciones, concursos, colegios, instituciones y empresas. Los diplomas se imprimen a todo color con tu escudo, nombres, fecha y firmas, en papel hilo, beige, blanco, opalina y otros acabados.", ["diplomas", "diploma", "diploma de honor", "medallas", "medalla", "reconocimiento", "premiación", "certificado", "papel hilo", "papel beige", "opalina", "colegio", "concurso", "personalizado"], [
    ["Producto", "Diplomas y medallas"],
    ["Papeles", "Hilo, beige, blanco, opalina y otros"],
    ["Gráfica", "Personalizada con escudo, nombres, fecha y firmas"],
    ["Medida", "Según cotización"],
], {
    precio: null,
    personalizable: true,
    imgs: IMG.diplomasMedallas,
    info: "Producto independiente dentro del grupo de TROFEOS. El precio varía según el tipo de papel, la cantidad y el diseño.",
    rasgos: [
        "Diplomas impresos a todo color",
        "Papel hilo, beige, blanco, opalina y más",
        "Escudo, nombres y fechas personalizados",
        "Medallas personalizadas para premiaciones",
    ],
    adicional: "El tipo de papel, el diseño, los textos y las medidas se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar Diplomas y medallas personalizados. Necesito información sobre tipos de papel, diseños, cantidades y precios.",
});
const calendariosSuperAnual = P("calendarios-super-anual", "Calendarios Super Anual", "Publicidad impresa", "Calendarios de pared anuales con imagen a todo color y un espacio inferior para tu publicidad. Disponibles en dos formatos, con 80 imágenes a elegir por modelo, impresos en Foldcote C12 con acabado UV.", ["calendarios", "calendario", "calendario de pared", "calendario anual", "super anual", "calendario publicitario", "calendario personalizado", "foldcote", "acabado UV", "publicidad", "regalo para clientes", "año nuevo"], [
    ["Producto", "Calendarios Super Anual"],
    ["Material", "Foldcote C12 con acabado UV"],
    ["Formatos", "Super Anual 15: 34 × 50 cm. Super Anual 20: 49 × 70 cm"],
    ["Publicidad", "Espacio inferior de 34 × 13.5 cm o 49 × 18.5 cm según formato"],
    ["Imágenes", "80 imágenes a elegir por modelo"],
], {
    precio: null,
    destacado: true,
    personalizable: true,
    imgs: IMG.calendarios,
    info: "Producto independiente dentro del grupo de PUBLICIDAD IMPRESA. El precio varía según el formato, la cantidad y el diseño.",
    rasgos: [
        "Dos formatos: Super Anual 15 y Super Anual 20",
        "Foldcote C12 con acabado UV",
        "80 imágenes a elegir por modelo",
        "Espacio inferior para tu publicidad",
    ],
    adicional: "El formato, la imagen, el diseño de tu publicidad y la cantidad se definen con tu pedido.",
    mensajeWa: "Hola Industria Gráfica Selva, quiero cotizar Calendarios Super Anual. Me interesa el formato Super Anual 15 / Super Anual 20 y necesito información sobre imágenes, cantidades y precios.",
});
const PRODUCTOS = [
    tarjetas,
    volantes,
    tripticos,
    programas,
    membretes,
    comprobantes,
    folders,
    sellos,
    stickers,
    banners,
    moduloPublicitario,
    parantePublicitario,
    rollScreen,
    cartasMenu,
    displaysMesa,
    detalleRecordatorio,
    letreroLuminoso,
    luminosoRotulado,
    letrero3d,
    letrero3dMadera,
    letreroNeon,
    letreroRetroiluminado,
    letreroTriangular,
    luminosoCircular,
    trofeos,
    llaverosPersonalizados,
    diplomasMedallas,
    calendariosSuperAnual,
];
/* ---------------- Utilidades compartidas ---------------- */
function normalizar(texto) {
    return texto
        .toString()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}
function buscarProducto(id) {
    const objetivo = normalizar(id);
    return PRODUCTOS.find((p) => normalizar(p.id) === objetivo);
}
function productosPorCategoria(cat) {
    return PRODUCTOS.filter((p) => p.cat === cat);
}
function contarPorCategoria() {
    const conteo = {};
    PRODUCTOS.forEach((p) => {
        conteo[p.cat] = (conteo[p.cat] || 0) + 1;
    });
    return conteo;
}
/** Precio mínimo publicado del producto (null si no hay precio). */
function precioDesde(p) {
    const valores = [];
    if (typeof p.precio === "number")
        valores.push(p.precio);
    p.variantes?.forEach((v) => {
        if (typeof v.precio === "number")
            valores.push(v.precio);
    });
    return valores.length ? Math.min(...valores) : null;
}
function formatearPrecio(valor) {
    if (valor === null || Number.isNaN(valor))
        return "Solicitar cotización";
    return `S/ ${valor.toFixed(2)}`;
}
function mensajeWhatsApp(texto) {
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

window.CATALOGO = {
  WHATSAPP_NUMERO: WHATSAPP_NUMERO, TELEFONO_MOSTRAR: TELEFONO_MOSTRAR, TELEFONO_TEL: TELEFONO_TEL, RUC: RUC, SUCURSALES: SUCURSALES,
  CATEGORIAS: CATEGORIAS, PRODUCTOS: PRODUCTOS, normalizar: normalizar, buscarProducto: buscarProducto,
  contarPorCategoria: contarPorCategoria, precioDesde: precioDesde, formatearPrecio: formatearPrecio,
  mensajeWhatsApp: mensajeWhatsApp
};
})();
