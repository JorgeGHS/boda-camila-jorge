// ===================================================================
//  GUÍA DE MÉRIDA — rellena estas listas y la web se actualiza sola.
//  Mientras una lista esté vacía, en la web aparece "Muy pronto".
//
//  Cada sitio es un bloque así (todo opcional menos "nombre"):
//    {
//      nombre: "Nombre del sitio",
//      emoji: "🌮",                          // un dibujito para escanear rápido
//      tipo: "Cochinita de pib",            // 1-4 palabras
//      zona: "Centro",                      // barrio
//      pide: "Sopa de lima",                // plato recomendado
//      aviso: "A 30 min en coche",          // etiqueta destacada (opcional)
//      mapa: "Nombre, Mérida, Yucatán",     // lo que se busca en Google Maps
//                                           // (si no se pone, se usa "nombre, Mérida, Yucatán")
//      descuento: "10% con el código ..."   // solo hoteles
//    },
// ===================================================================
window.GUIA = {
  hoteles: [],

  desayuno: [
    { nombre: "La Lupita", emoji: "🥪", tipo: "Mítica del mercado", zona: "Mercado de Santiago", pide: "Torta de lechón", aviso: "Hay cola, merece la pena" },
    { nombre: "La Terraza Amarilla", emoji: "🌮", tipo: "Tortas y tacos", zona: "Alcalá Martín", pide: "Tacos de longaniza con huevo" },
    { nombre: "Pancho Maíz", emoji: "🌽", tipo: "Maíz nativo yucateco", zona: "Centro" },
    { nombre: "La Chaya Maya", emoji: "🍳", tipo: "Yucateca de toda la vida", zona: "Santa Lucía", pide: "La sugerencia del día" },
    { nombre: "Te Extraño Extraño", emoji: "🎨", tipo: "Desayuno entre arte", zona: "Centro · Lagalá", mapa: "Te Extraño Extraño, Lagalá, Mérida, Yucatán" },
    { nombre: "Soco Panadería", emoji: "🥐", tipo: "Panadería y brunch", zona: "Santa Lucía o México Norte" },
    { nombre: "Axiotic Café", emoji: "🥞", tipo: "Brunch original", zona: "San Ramón Norte", pide: "Hotcakes de Lotus" },
    { nombre: "Hogarento", emoji: "☕", tipo: "Terraza tranquila", zona: "Temozón Norte" }
  ],

  restaurantes: [
    { nombre: "Nol", emoji: "🌿", tipo: "Mexicana contemporánea", zona: "Santa Lucía", pide: "Pescado en hoja de chaya", aviso: "Guía Michelin" },
    { nombre: "K'u'uk", emoji: "🍷", tipo: "Degustación con maridaje", zona: "Itzimná", mapa: "Kuuk restaurante, Mérida, Yucatán" },
    { nombre: "Huniik", emoji: "✨", tipo: "Menú degustación de autor", zona: "Centro", aviso: "Solo 16 comensales: reserva" },
    { nombre: "Ixi'im", emoji: "🌳", tipo: "Alta cocina del sureste", zona: "Chablé, Chocholá", aviso: "A 30 min en coche", mapa: "Ixi'im restaurante Chablé Yucatán" },
    { nombre: "Astro Bistro Spirits", emoji: "🥂", tipo: "Francesa-yucateca", zona: "Montes de Amé", pide: "Rack de cordero", mapa: "Astro Bistró Spirits, Calle 61 140, Montes de Amé, Mérida, Yucatán" },
    { nombre: "Bartolomé", emoji: "🔥", tipo: "Cocina mexicana de fuego", zona: "Centro", pide: "Fideuá a las brasas", mapa: "Bartolomé, Calle 47 457-B, Centro, Mérida, Yucatán" },
    { nombre: "Holoch", emoji: "💨", tipo: "Cocina al humo", zona: "Santa Lucía", pide: "Panceta negra" },
    { nombre: "Arcano", emoji: "🍸", tipo: "Mexicano-mediterráneo y cócteles", zona: "Itzimná", pide: "Tostada de pulpo" },
    { nombre: "Ariadna", emoji: "🌺", tipo: "Terraza con jardín", zona: "Centro" },
    { nombre: "Oliva Enoteca", emoji: "🍝", tipo: "Pasta fresca y vino", zona: "Centro", aviso: "Cierra los domingos" },
    { nombre: "La Tradición", emoji: "🍲", tipo: "Yucateca de siempre", zona: "Alcalá Martín", pide: "Sopa de lima y poc chuc" },
    { nombre: "Pueblo Pibil", emoji: "🐷", tipo: "Cochinita de pib", zona: "Tixkokob", pide: "Cochinita pibil", aviso: "A 30 min en coche", mapa: "Pueblo Pibil, Tixkokob, Yucatán" },
    { nombre: "La Pigua", emoji: "🦀", tipo: "Mariscos estilo Campeche", zona: "Alcalá Martín", pide: "Manitas de cangrejo" }
  ],

  planes: []
};
