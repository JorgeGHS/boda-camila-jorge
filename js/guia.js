// ===================================================================
//  GUÍA DE MÉRIDA — rellena estas listas y la web se actualiza sola.
//  Mientras una lista esté vacía, en la web aparece "Muy pronto".
//
//  Cada sitio es un bloque así (todo opcional menos "nombre"):
//    {
//      nombre: "Nombre del sitio",
//                               // un dibujito para escanear rápido
//      tipo: "Cochinita de pib",            // 1-4 palabras
//      zona: "Centro",                      // barrio
//      pide: "Sopa de lima",                // plato recomendado
//      aviso: "A 30 min en coche",          // etiqueta destacada (opcional)
//      mapa: "Nombre, Mérida, Yucatán",     // lo que se busca en Google Maps
//      enlace: "https://maps.app.goo.gl/...", // o un enlace exacto de Maps
//      mapas: [{ txt: "Norte", enlace: "..." }], // varios locales
//                                           // (si no se pone, se usa "nombre, Mérida, Yucatán")
//      precio (1-4, se pinta como €€€€), descuento: "15%", codigo: "CODIGO", reserva: "url de la web de reservas"   // solo hoteles
//    },
// ===================================================================
window.GUIA = {
  hoteles: [
    { nombre: "TreeHouse", tipo: "Casa colonial entre plantas", zona: "Santa Ana · Paseo de Montejo", precio: 2, aviso: "1 Llave Michelin", descuento: "15%", codigo: "CAMILAYJORGE", nota: "Del 4 al 9 nov · solo reservando en su web", reserva: "https://direct-book.com/properties/treehouseboutiquehoteldirect", enlace: "https://www.google.com/maps/search/?api=1&query=TreeHouse%20Boutique%20Hotel%2C%20%23489%20C.%2043%2C%2058%20y%2060%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Boutique byTheMuseo", tipo: "Suites junto al Palacio Cantón", zona: "Santa Ana · Paseo de Montejo", precio: 2, descuento: "15%", codigo: "CAMILAYJORGE", nota: "Del 4 al 9 nov · solo reservando en su web", reserva: "https://direct-book.com/properties/boutiquebythemuseodirect", enlace: "https://www.google.com/maps/search/?api=1&query=Boutique%20by%20The%20Museo%2C%20Calle%2058%20y%20Calle%2043%20481%2C%20Santa%20Ana%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Sureño", tipo: "Boutique con piscina en la azotea", zona: "Centro norte", precio: 1, aviso: "1 Llave Michelin", enlace: "https://www.google.com/maps/place/Hotel+Sure%C3%B1o/@20.984777,-89.6242521,17z/data=!3m1!4b1!4m9!3m8!1s0x8f56711a2a4227d7:0x672ef56dbae5f1e7!5m2!4m1!1i2!8m2!3d20.984777!4d-89.6216718!16s%2Fg%2F11td3x4_rn?entry=ttu" },
    { nombre: "Decu Downtown", tipo: "Azotea, piscina y spa", zona: "Santa Lucía", precio: 2, enlace: "https://www.google.com/maps/search/?api=1&query=Decu%20Downtown%2C%20Calle%2056%20%23468%2C%20Parque%20Santa%20Luc%C3%ADa%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Cigno", tipo: "Casona con dos piscinas", zona: "La Ermita", precio: 2, aviso: "1 Llave Michelin", enlace: "https://maps.app.goo.gl/aNoc7eMy1XoMEJBx6" },
    { nombre: "Ya'ax", tipo: "Jardín, piscina y spa", zona: "La Mejorada", precio: 2, enlace: "https://www.google.com/maps/place/YA'AX+Hotel+Boutique,+Calle+57,+Parque+de+la+Mejorada,+Centro,+M%C3%A9rida,+Yuc./@20.984777,-89.6242521,17z/data=!4m5!3m4!1s0x8f5671668a075215:0xeba8dc55fef5db63!8m2!3d20.9692307!4d-89.6181042?entry=ttu" },
    { nombre: "Casa Azul", tipo: "Mansión del siglo XIX", zona: "Junto a Paseo de Montejo", precio: 2, enlace: "https://www.google.com/maps/place/Casa+Azul+Hotel+Monumento+Historico/@19.8750598,-99.738026,6z/data=!4m13!1m2!2m1!1scasa+azul+merida!3m9!1s0x8f56715963382747:0xee88e29e755ede1d!5m2!4m1!1i2!8m2!3d20.9822369!4d-89.6206624!15sChBjYXNhIGF6dWwgbWVyaWRhWhIiEGNhc2EgYXp1bCBtZXJpZGGSAQVob3RlbJoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSbGJITjZla0YzRUFF4AEA!16s%2Fg%2F1tf76kvg?entry=ttu" },
    { nombre: "Casa Puuc", tipo: "Casa de diseño de 1914", zona: "García Ginerés", precio: 3, enlace: "https://www.google.com/maps/place/Casa+Puuc/@20.989105,-89.6361769,17z/data=!3m1!4b1!4m9!3m8!1s0x8f5673fa603be1ef:0xb62fd31c14403390!5m2!4m1!1i2!8m2!3d20.989105!4d-89.6335966!16s%2Fg%2F11j0clmhcf?entry=ttu" },
    { nombre: "Hotel Sevilla", tipo: "Casona colonial renovada", zona: "Junto a la Plaza Grande", precio: 3, aviso: "1 Llave Michelin", enlace: "https://www.google.com/maps/search/?api=1&query=Hotel%20Sevilla%2C%20Calle%2062%20511%2C%20Centro%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Hacienda Xcanatún", tipo: "Hacienda con spa, más relax", zona: "A las afueras de Mérida", precio: 3, enlace: "https://www.google.com/maps/search/?api=1&query=Hacienda%20Xcanat%C3%BAn%2C%20Calle%2020%20S/N%20x%2019%20y%2019A%2C%20Comisar%C3%ADa%20Xcanat%C3%BAn%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Casa Lecanda", tipo: "Boutique pequeño y con encanto", zona: "Junto a Paseo de Montejo", precio: 3, enlace: "https://www.google.com/maps/place/Casa+Lecanda+Boutique+Hotel,+Calle+47+entre+54+%26+56,+Zona+Paseo+Montejo,+Centro,+Yuc./@19.8750598,-99.738026,6z/data=!4m8!3m7!1s0x8f56715d7089a4c1:0xf6dc37fc5c2ecd84!5m2!4m1!1i2!8m2!3d20.9748973!4d-89.6176364?entry=ttu" },
    { nombre: "Casa Olivia", tipo: "Solo cuatro habitaciones", zona: "Barrio de Santiago", precio: 4, enlace: "https://www.google.com/maps/place/Casa+Olivia/@20.9710891,-89.6327133,17z/data=!3m1!4b1!4m9!3m8!1s0x8f56737671ed3cff:0x9a5cf47332ceca31!5m2!4m1!1i2!8m2!3d20.9710891!4d-89.630133!16s%2Fg%2F11nngcc1r1?entry=ttu" }
  ],

  desayuno: [
    { nombre: "La Lupita", tipo: "Mítica del mercado", zona: "Mercado de Santiago", pide: "Torta de lechón", aviso: "Hay cola, merece la pena", enlace: "https://maps.app.goo.gl/GFozCkCveDrkKug96" },
    { nombre: "La Terraza Amarilla", tipo: "Tortas y tacos", zona: "Alcalá Martín", pide: "Tacos de longaniza con huevo" },
    { nombre: "Pancho Maíz", tipo: "Maíz nativo yucateco", zona: "Centro" },
    { nombre: "La Chaya Maya", tipo: "Yucateca de toda la vida", zona: "Santa Lucía", pide: "La sugerencia del día", enlace: "https://maps.app.goo.gl/D4UBw6YSvtaVYDBSA" },
    { nombre: "Te Extraño Extraño", tipo: "Desayuno entre arte", zona: "Centro · Lagalá", mapa: "Te Extraño Extraño, Lagalá, Mérida, Yucatán" },
    { nombre: "Soco Panadería", tipo: "Panadería y brunch", zona: "Dos locales: Centro y Norte", mapas: [
        { txt: "Centro", enlace: "https://www.google.com/maps/place/SOCO+M%C3%A9rida/@20.9727023,-89.6224205,17z/data=!3m1!4b1!4m5!3m4!1s0x8f5671674a3404a5:0xdc236de8b805690c!8m2!3d20.9727281!4d-89.6202214" },
        { txt: "Norte", enlace: "https://www.google.com/maps/place/SOCO+Norte/@21.0094082,-89.6112817,17z/data=!3m1!4b1!4m5!3m4!1s0x8f5677bca538103f:0x2f8cc50cf90d6d5c!8m2!3d21.0094082!4d-89.6090876" }
      ] },
    { nombre: "Axiotic Café", tipo: "Brunch original", zona: "San Ramón Norte", pide: "Hotcakes de Lotus" },
    { nombre: "Hogarento", tipo: "Terraza tranquila", zona: "Temozón Norte" }
  ],

  restaurantes: [
    { nombre: "Nol", tipo: "Mexicana contemporánea", zona: "Santa Lucía", pide: "Pescado en hoja de chaya" },
    { nombre: "K'u'uk", tipo: "Degustación con maridaje", zona: "Itzimná", mapa: "Kuuk restaurante, Mérida, Yucatán" },
    { nombre: "Huniik", tipo: "Menú degustación de autor", zona: "Centro", aviso: "1 estrella Michelin · reserva" },
    { nombre: "Ixi'im", tipo: "Alta cocina del sureste", zona: "Chablé, Chocholá", aviso: "Mayor colección de mezcal del mundo · a 30 min en coche", mapa: "Ixi'im restaurante Chablé Yucatán" },
    { nombre: "Astro Bistro Spirits", tipo: "Francesa-yucateca", zona: "Montes de Amé", pide: "Rack de cordero", mapa: "Astro Bistró Spirits, Calle 61 140, Montes de Amé, Mérida, Yucatán" },
    { nombre: "Bartolomé", tipo: "Cocina mexicana de fuego", zona: "Centro", pide: "Fideuá a las brasas", mapa: "Bartolomé, Calle 47 457-B, Centro, Mérida, Yucatán" },
    { nombre: "Holoch", tipo: "Cocina al humo", zona: "Santa Lucía", pide: "Panceta negra" },
    { nombre: "Arcano", tipo: "Mexicano-mediterráneo y cócteles", zona: "Itzimná", pide: "Tostada de pulpo" },
    { nombre: "Ariadna", tipo: "Terraza con jardín", zona: "Centro" },
    { nombre: "Oliva Enoteca", tipo: "Pasta fresca y vino", zona: "Centro", aviso: "Cierra los domingos" },
    { nombre: "La Tradición", tipo: "Yucateca de siempre", zona: "Alcalá Martín", pide: "Sopa de lima y poc chuc" },
    { nombre: "Pueblo Pibil", tipo: "Cochinita de pib", zona: "Tixkokob", pide: "Cochinita pibil", aviso: "A 30 min en coche", mapa: "Pueblo Pibil, Tixkokob, Yucatán" },
    { nombre: "La Pigua", tipo: "Mariscos estilo Campeche", zona: "Alcalá Martín", pide: "Manitas de cangrejo" }
  ],

  planes: []
};
