/* =====================================================================
   LILA · PASTELERÍA · CAFÉ — DATOS DE LA CARTA
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar datos.
   · CONFIG: datos del local (WhatsApp, horario, Wi-Fi, Google Sheets…).
     Lo que se deje vacío ("") simplemente no se muestra en la carta.
   · CARTA: un objeto por producto, en el orden en que se muestran.
     Si conectas la hoja de Google (googleSheetId), la carta se lee de
     la hoja y esta lista queda como respaldo si no hay internet.
   ===================================================================== */

window.LILA_CONFIG = {
  nombre: "Lila",
  subtitulo: "Pastelería · Café",
  lema: "Sabores del Caribe, horneados con cariño",
  historia: "Lila nace en honor a una mujer que convirtió su hogar en lugar de encuentro. Cada receta guarda algo de ella: el sabor del Caribe, la mesa compartida y el gusto por consentir.",

  // --- Contacto (vacío = no se muestra) --------------------------------
  whatsapp: "",            // Solo números con indicativo, ej: "573001234567"
  telefono: "",            // ej: "3001234567"
  instagram: "",           // Usuario sin @, ej: "lilapasteleria"
  direccion: "",           // ej: "Calle 12 # 10-25, Cereté, Córdoba"
  ciudad: "Cereté, Córdoba", // Para Google (aparecer en búsquedas de la zona)
  mapa: "",                // Enlace de Google Maps del local
  wifi: { red: "", clave: "" },

  // --- Horario (vacío = no se muestra "Abierto/Cerrado") ---------------
  // Formato "HH:MM-HH:MM" (24 h). Varios turnos: "07:00-12:00, 14:00-21:00"
  horario: {
    lunes: "", martes: "", miercoles: "", jueves: "",
    viernes: "", sabado: "", domingo: ""
  },
  zonaHoraria: "America/Bogota",

  // --- Carta en vivo desde Google Sheets (opcional) ---------------------
  // 1) Sube "carta_lila_google_sheets.xlsx" a Drive y ábrelo con Google Sheets.
  // 2) Compartir → "Cualquier persona con el enlace" → Lector.
  // 3) Copia el ID de la URL: docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit
  googleSheetId: "",
  googleSheetHoja: "Carta",
  datosURL: "",            // Alternativa avanzada: URL directa a un CSV
  revisarCambiosCadaMin: 3,

  // Fecha de esta versión (si el servidor informa una fecha de publicación más nueva, se usa esa)
  versionCarta: "2026-12-14",

  // Vista con la que abre la carta: "fotos" o "lista" (el cliente puede cambiarla)
  vistaInicial: "fotos",
  // Secciones que van sobre fondo lavanda, como en la carta impresa
  seccionesLila: ["Bar"],
  // Fotos que se alternan en las ventanas de la portada (nombres de productos con foto)
  fachada: ["Hamburguesa «La Consentida»", "Affogato", "A la burrata", "Criolla", "Chips de plátano criollos", "Tentación Lila", "Tequila sunrise", "Soda italiana de kiwi", "Capuchino", "Ensalada César", "Wrap de pollo Alfredo"],
  // "Combínalo con": sugerencias por categoría o sección (nombres exactos de la carta)
  combina: {
    "Cocina": ["Limonada de coco", "Soda de frutos rojos", "Soda italiana de kiwi", "Limonada natural", "Mojito"],
    "Pastelería": ["Capuchino", "Americano", "Affogato", "Espresso doble"],
    "Panadería": ["Capuchino", "Americano", "Milo", "Espresso doble"],
    "Galletas": ["Capuchino", "Milo", "Affogato"],
    "Café": ["Torta de enyucado", "Croissant de mantequilla", "Palito de queso", "Galleta con chips de chocolate"],
    "Bebidas": ["Chips de plátano criollos", "Mini patacones burger", "Pollo y aguacate"],
    "Malteadas": ["Galleta con chips de chocolate", "Croissant de mantequilla", "Palito de queso", "Torta de enyucado"],
    "Bar": ["Chips de plátano criollos", "Mini patacones burger", "Pulled pork"]
  },

  // Notas que acompañan algunas categorías
  categorias: {
    "Jugos naturales": { subtitulo: "En agua o en leche" },
    "Especiales de la semana": { subtitulo: "Cada día de la semana tiene su antojo" }
  },

  avisoAlergias: "Si tienes alguna alergia, avísanos antes de ordenar. En nuestra cocina se manejan gluten, lácteos, huevo, frutos secos, mostaza y pescado; los productos sin gluten pueden contener trazas.",
  avisoPrecios: "Precios en pesos colombianos, impuestos incluidos.",
  avisoAlcohol: "El exceso de alcohol es perjudicial para la salud · Prohíbase el expendio de bebidas embriagantes a menores de edad.",
  despedida: "Gracias por compartir nuestra mesa"
};

/* ---------------------------------------------------------------------
   CAMPOS DE CADA PRODUCTO (mismos nombres que las columnas de la hoja)
   seccion, categoria, nombre, descripcion, precio (número sin puntos)
   contiene   → alérgenos separados por coma: Gluten, Lácteos, Huevo,
                Frutos secos, Mostaza, Pescado, Alcohol.
                Condicional entre paréntesis: "Lácteos (en leche)"
   etiquetas  → ej: "Sin gluten, Opción integral, Saludable"
   opciones   → grupos separados por ";"  ·  opciones por "|"
                "Pan: Brioche | Integral de semillas"  → el cliente elige una
                "Extra: Gratinado +3000"               → adicional opcional
   foto       → nombre del archivo en img/ (sin extensión) o una URL
   disponible → "SI" / "NO" (NO = aparece como "Agotado hoy")
   dias       → días en que se vende, ej: "Viernes" o "Sábado, Domingo"
   otros_dias → qué pasa los demás días: "Bajo pedido" o "No disponible"
   grupo      → subtítulo para agrupar especiales (ej: "Día de muffins")
   nota       → texto corto extra · destacado → "SI" = tarjeta especial
   --------------------------------------------------------------------- */

window.LILA_CARTA = [
  // ============================== COCINA ==============================
  { seccion: "Cocina", categoria: "Plato insignia", destacado: "SI",
    nombre: "Pastelón de maduro «La Lila»", precio: 28000,
    descripcion: "Plátano maduro asado, jamón, espinaca, mozzarella y queso costeño, envueltos en una masa dorada a la plancha.",
    contiene: "Lácteos, Huevo", foto: "pastelon" },
  { seccion: "Cocina", categoria: "Hamburguesa insignia", destacado: "SI",
    nombre: "Hamburguesa «La Consentida»", precio: 25000,
    descripcion: "Jugosa carne de res a la plancha, queso cheddar fundido, cebolla caramelizada, lechuga crespa y tomate en pan suave y dorado con ajonjolí. Con papas chips caseras y salsa Lila de la casa para acompañar.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", foto: "hamburguesa-consentida" },

  { seccion: "Cocina", categoria: "Para compartir", nombre: "Chips de plátano criollos", precio: 12000,
    descripcion: "Chips de plátano verde con chorizo santarosano dorado, pico de gallo fresco y suero costeño para acompañar.",
    contiene: "Lácteos", foto: "chips-platano" },
  { seccion: "Cocina", categoria: "Para compartir", nombre: "Mini patacones burger", precio: 25000,
    descripcion: "4 unidades. Patacón de plátano verde, carne de res y cerdo, mozzarella, lechuga y cebolla caramelizada. Con salsa Lila de la casa para acompañar.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", foto: "mini-patacones" },

  { seccion: "Cocina", categoria: "Sándwiches", nombre: "Pollo y aguacate", precio: 22000,
    descripcion: "Pan brioche o integral de semillas, pechuga de pollo asada, aguacate, lechuga, tomate y salsa especial Lila.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", etiquetas: "Opción integral",
    opciones: "Pan: Brioche | Integral de semillas", foto: "sandwich-pollo-aguacate" },
  { seccion: "Cocina", categoria: "Sándwiches", nombre: "Pulled pork", precio: 28000,
    descripcion: "Pan brioche relleno de bondiola de cerdo desmechada en salsa BBQ, cebolla caramelizada, ensalada coleslaw y lechuga.",
    contiene: "Gluten, Lácteos, Huevo", foto: "sandwich-pulled-pork" },
  { seccion: "Cocina", categoria: "Sándwiches", nombre: "A la burrata", precio: 25000,
    descripcion: "Pan brioche o integral de semillas, queso burrata, jamón serrano, tomates cherry confitados y lechuga romana, con salsas de la casa.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", etiquetas: "Opción integral",
    opciones: "Pan: Brioche | Integral de semillas", foto: "sandwich-burrata" },

  { seccion: "Cocina", categoria: "Wraps", nombre: "Wrap de pulled pork", precio: 30000,
    descripcion: "Tortilla de harina de trigo dorada, cerdo desmechado en salsa BBQ, mozzarella, cebolla caramelizada y lechuga, con parmesano rallado.",
    contiene: "Gluten, Lácteos", foto: "wrap-pulled-pork" },
  { seccion: "Cocina", categoria: "Wraps", nombre: "Wrap de pollo Alfredo", precio: 22000,
    descripcion: "Tortilla de harina de trigo dorada, pollo desmechado en salsa Alfredo, mozzarella, lechuga y tomate. Con salsa Lila de la casa para acompañar.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", foto: "wrap-pollo-alfredo" },
  { seccion: "Cocina", categoria: "Wraps", nombre: "Wrap de boloñesa", precio: 25000,
    descripcion: "Tortilla de harina de trigo dorada, boloñesa de res y cerdo, mozzarella y lechuga. Con salsa Lila de la casa para acompañar.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza", opciones: "Extra: Gratinado +3000", foto: "wrap-bolonesa" },

  { seccion: "Cocina", categoria: "Pastas", nombre: "Boloñesa", precio: 30000,
    descripcion: "Fettuccine con boloñesa de res y cerdo de cocción lenta y parmesano.",
    contiene: "Gluten, Lácteos", foto: "pasta-bolonesa" },
  { seccion: "Cocina", categoria: "Pastas", nombre: "Alfredo con pollo", precio: 30000,
    descripcion: "Fettuccine en salsa Alfredo con pollo desmechado y parmesano.",
    contiene: "Gluten, Lácteos", foto: "pasta-alfredo" },
  { seccion: "Cocina", categoria: "Pastas", nombre: "Criolla", precio: 30000,
    descripcion: "Penne en salsa cremosa de tomate con chorizo santarosano, cubos de queso costeño asado y parmesano.",
    contiene: "Gluten, Lácteos", foto: "pasta-criolla" },

  { seccion: "Cocina", categoria: "Ensalada", nombre: "Ensalada César", precio: 32000,
    descripcion: "Lechuga romana, pechuga de pollo, tomates cherry, parmesano, crutones de la casa y salsa César.",
    contiene: "Gluten, Lácteos, Huevo, Mostaza, Pescado", etiquetas: "Saludable", foto: "ensalada-cesar" },

  { seccion: "Cocina", categoria: "Adiciones", nombre: "Queso gratinado", precio: 3000,
    descripcion: "Agrégalo a tu plato.", contiene: "Lácteos" },

  // ============================ PASTELERÍA ============================
  { seccion: "Pastelería", categoria: "Especiales de la semana", grupo: "Día de muffins",
    dias: "Miércoles", otros_dias: "Bajo pedido", nota: "Los demás días, bajo pedido.",
    nombre: "Muffin de ahuyama", precio: 7000,
    contiene: "Huevo, Frutos secos", foto: "muffin-ahuyama" },
  { seccion: "Pastelería", categoria: "Especiales de la semana", grupo: "Día de muffins",
    dias: "Miércoles", otros_dias: "Bajo pedido", nota: "Los demás días, bajo pedido.",
    nombre: "Muffin de banano", precio: 7000,
    contiene: "Huevo, Frutos secos", foto: "muffin-banano" },

  { seccion: "Pastelería", categoria: "En honor a Lila", destacado: "SI",
    nombre: "Torta de enyucado", precio: 10000,
    descripcion: "Receta de la casa: yuca rallada, coco, queso costeño, mantequilla, leche de coco, azúcar y anís.",
    contiene: "Lácteos" },

  { seccion: "Pastelería", categoria: "Tortas", nombre: "Chocolate", precio: 10000,
    contiene: "Gluten, Lácteos, Huevo", foto: "torta-chocolate" },
  { seccion: "Pastelería", categoria: "Tortas", nombre: "Vainilla", precio: 10000,
    contiene: "Gluten, Lácteos, Huevo", foto: "torta-vainilla" },
  { seccion: "Pastelería", categoria: "Tortas", nombre: "Zanahoria", precio: 10000,
    contiene: "Lácteos, Huevo, Frutos secos", foto: "torta-de-zanahoria-2" },
  { seccion: "Pastelería", categoria: "Tortas", nombre: "Yogurt", precio: 10000,
    contiene: "Gluten, Lácteos, Huevo, Frutos secos", foto: "torta-de-yogurt-2" },

  { seccion: "Pastelería", categoria: "Postres", nombre: "Pavé de leche Klim", precio: 15000,
    contiene: "Gluten, Lácteos", foto: "pave-klim" },
  { seccion: "Pastelería", categoria: "Postres", nombre: "Brownie con helado", precio: 12000,
    nota: "Hasta agotar existencias.", contiene: "Gluten, Lácteos, Huevo", foto: "brownie-con-helado" },
  { seccion: "Pastelería", categoria: "Postres", nombre: "Cuchareable de red velvet", precio: 15000, foto: "cuchareable-red-velvet" },
  { seccion: "Pastelería", categoria: "Postres", nombre: "Cheesecake de frutos rojos", precio: 15000,
    contiene: "Gluten, Lácteos", foto: "cheesecake-frutos-rojos" },

  { seccion: "Pastelería", categoria: "Adiciones", nombre: "Bola de helado", precio: 2000,
    descripcion: "Agrégala a tu postre o bebida.", contiene: "Lácteos" },

  // ========================= PANADERÍA Y CAFÉ =========================
  { seccion: "Panadería y café", categoria: "Panadería", nombre: "Croissant de mantequilla", precio: 5500,
    contiene: "Gluten, Lácteos, Huevo", foto: "croissant-2" },
  { seccion: "Panadería y café", categoria: "Panadería", nombre: "Palito de queso", precio: 4500,
    contiene: "Gluten, Lácteos, Huevo", foto: "palito-de-queso-2" },
  { seccion: "Panadería y café", categoria: "Panadería", nombre: "Pastel de carne", precio: 5000,
    contiene: "Gluten, Lácteos, Huevo", foto: "pastel-de-carne-2" },
  { seccion: "Panadería y café", categoria: "Panadería", nombre: "Pastel de pollo", precio: 5000,
    contiene: "Gluten, Lácteos, Huevo", foto: "pastel-de-pollo-2" },

  { seccion: "Panadería y café", categoria: "Galletas", nombre: "Galleta con chips de chocolate", precio: 5000,
    contiene: "Gluten, Lácteos, Huevo", foto: "galleta-chips" },
  { seccion: "Panadería y café", categoria: "Galletas", nombre: "Galleta craquelada de chocolate", precio: 5000,
    contiene: "Gluten, Lácteos, Huevo", foto: "galleta-craquelada" },

  { seccion: "Panadería y café", categoria: "Mugs para pintar", nombre: "Mug personalizable", precio: 10000,
    descripcion: "Escoge tu mug y píntalo aquí, en Lila.", foto: "mugs-para-pintar" },

  { seccion: "Panadería y café", categoria: "Café", nombre: "Espresso doble", precio: 4500, foto: "expreso" },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Capuchino", precio: 9000,
    contiene: "Lácteos", foto: "capuchino" },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Capuchino de pistacho", precio: 13000,
    contiene: "Lácteos, Frutos secos", foto: "capuchino-pistacho" },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Café bombón", precio: 10000,
    contiene: "Lácteos", foto: "cafe-bombon" },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Americano", precio: 5000 },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Affogato", precio: 12000,
    contiene: "Lácteos", foto: "affogato" },
  { seccion: "Panadería y café", categoria: "Café", nombre: "Milo", precio: 10000,
    descripcion: "Caliente o frío.", contiene: "Gluten, Lácteos", opciones: "Temperatura: Caliente | Frío" },

  // ============================= BEBIDAS ==============================
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Limonada natural", precio: 8000,
    descripcion: "Limón recién exprimido, agua, azúcar y hielo." },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Limonada de coco", precio: 10000,
    descripcion: "Limón, crema de coco, jarabe de azúcar y hielo.", foto: "limonada-coco" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Limonada cerezada", precio: 10000,
    descripcion: "Frapé de limón con jarabe de cereza.", foto: "limonada-cerezada" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Limonada de fresa", precio: 10000,
    foto: "limonada-fresa" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Soda de frutos rojos", precio: 13000,
    descripcion: "Jarabe casero de fresa, mora y arándanos, limón, soda Bretaña o ginger y hielo.",
    opciones: "Soda: Bretaña | Ginger; Borde: Sal pimienta | Sal Tajín" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Soda de frutos amarillos", precio: 13000,
    descripcion: "Jarabe casero de maracuyá, mango y piña, limón, soda Bretaña o ginger y hielo.",
    opciones: "Soda: Bretaña | Ginger; Borde: Sal pimienta | Sal Tajín" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Soda italiana de kiwi", precio: 15000,
    descripcion: "Kiwi fresco, jarabe de kiwi, limón, soda Bretaña o ginger y hielo.",
    opciones: "Soda: Bretaña | Ginger; Borde: Sal pimienta | Sal Tajín", foto: "soda-kiwi" },
  { seccion: "Bebidas", categoria: "Limonadas y sodas", nombre: "Soda italiana de frutos rojos", precio: 15000,
    descripcion: "Frutos rojos, jarabe de frutos rojos, limón, soda Bretaña o ginger y hielo.",
    opciones: "Soda: Bretaña | Ginger; Borde: Sal pimienta | Sal Tajín" },

  { seccion: "Bebidas", categoria: "Jugos naturales", nombre: "Jugo natural", precio: 10000,
    descripcion: "Pregunta por las frutas disponibles.",
    contiene: "Lácteos (en leche)", opciones: "Preparación: En agua | En leche" },

  { seccion: "Bebidas", categoria: "Malteadas", nombre: "Malteada de fresa", precio: 12000,
    descripcion: "A base de helado.", foto: "malteada-fresa" },
  { seccion: "Bebidas", categoria: "Malteadas", nombre: "Malteada de chocolate", precio: 12000,
    descripcion: "A base de helado.", foto: "malteada-chocolate" },
  { seccion: "Bebidas", categoria: "Malteadas", nombre: "Malteada de pingüino de chocolate", precio: 13000,
    descripcion: "Edición Navidad. A base de helado, con salsa de chocolate y un pingüino de chocolate encima.",
    foto: "malteada-pinguino" },

  // =============================== BAR ================================
  { seccion: "Bar", categoria: "Trago insignia", destacado: "SI",
    nombre: "Tentación Lila", precio: 24000,
    contiene: "Alcohol", foto: "tentacion-lila" },

  { seccion: "Bar", categoria: "Cócteles", nombre: "Margarita", precio: 20000,
    descripcion: "A base de tequila.",
    contiene: "Alcohol", foto: "margarita" },
  { seccion: "Bar", categoria: "Cócteles", nombre: "Daiquiri frozen de cereza", precio: 20000,
    descripcion: "A base de ron.",
    contiene: "Alcohol", foto: "daiquiri-cereza" },
  { seccion: "Bar", categoria: "Cócteles", nombre: "Mojito", precio: 20000,
    descripcion: "A base de ron.",
    contiene: "Alcohol", foto: "mojito" },
  { seccion: "Bar", categoria: "Cócteles", nombre: "Tequila sunrise", precio: 20000,
    descripcion: "A base de tequila.",
    contiene: "Alcohol", foto: "margarita-sunrise" },
  { seccion: "Bar", categoria: "Cócteles", nombre: "Vino tinto de verano", precio: 15000,
    contiene: "Alcohol", foto: "vino-tinto-de-verano" },

  { seccion: "Bar", categoria: "Cervezas", nombre: "Cerveza nacional", precio: 6000,
    descripcion: "Pregunta por las marcas disponibles.",
    contiene: "Alcohol, Gluten", foto: "cerveza-nacional" },
  { seccion: "Bar", categoria: "Cervezas", nombre: "Michelada", precio: 3000,
    descripcion: "Preparación de limón y hielo con borde de sal, sal pimienta o sal Tajín, para acompañar tu cerveza (se cobra aparte).",
    opciones: "Borde: Sal pimienta | Sal Tajín | Sal" },

  { seccion: "Bar", categoria: "Gaseosas y agua", nombre: "Gaseosa personal", precio: 5000,
    descripcion: "Pregunta por los sabores disponibles.", foto: "gaseosa-personal" },
  { seccion: "Bar", categoria: "Gaseosas y agua", nombre: "Soda Bretaña", precio: 5000, foto: "soda-bretana" },
  { seccion: "Bar", categoria: "Gaseosas y agua", nombre: "Agua", precio: 3000,
    descripcion: "Con o sin gas.", opciones: "Tipo: Sin gas | Con gas", foto: "agua-grande" },
  { seccion: "Bar", categoria: "Gaseosas y agua", nombre: "Agua pequeña", precio: 1000 }
];
