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
    { nombre: "TreeHouse", tipo: "Casa colonial entre plantas", zona: "Santa Ana · Paseo de Montejo", precio: 2, aviso: "1 Llave Michelin", descuento: "15%", codigo: "CAMILAYJORGE", nota: "Reservando en su web", reserva: "https://direct-book.com/properties/treehouseboutiquehoteldirect", enlace: "https://www.google.com/maps/search/?api=1&query=TreeHouse%20Boutique%20Hotel%2C%20%23489%20C.%2043%2C%2058%20y%2060%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Boutique byTheMuseo", tipo: "Suites junto al Palacio Cantón", zona: "Santa Ana · Paseo de Montejo", precio: 2, descuento: "15%", codigo: "CAMILAYJORGE", nota: "Reservando en su web", reserva: "https://direct-book.com/properties/boutiquebythemuseodirect", enlace: "https://www.google.com/maps/search/?api=1&query=Boutique%20by%20The%20Museo%2C%20Calle%2058%20y%20Calle%2043%20481%2C%20Santa%20Ana%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Hacienda Xcanatún", tipo: "Hacienda con spa, más relax", zona: "A las afueras de Mérida", precio: 3, descuento: "15%", codigo: "BODA CAMILA & JORGE", nota: "Mínimo 2 noches · reserva antes del 5 sep 2027", reserva: "mailto:reservations-xcanatun@angsana.com?subject=Reserva%20Boda%20Camila%20%26%20Jorge&body=Hola%3A%0A%0AQuiero%20reservar%20con%20el%20c%C3%B3digo%20BODA%20CAMILA%20%26%20JORGE.%0A%0ANombre%3A%0AFechas%20%28llegada%20y%20salida%29%3A%0ASuite%3A%0APersonas%3A%0A%0AGracias.", enlace: "https://www.google.com/maps/search/?api=1&query=Hacienda%20Xcanat%C3%BAn%2C%20Calle%2020%20S/N%20x%2019%20y%2019A%2C%20Comisar%C3%ADa%20Xcanat%C3%BAn%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Sureño", tipo: "Boutique con piscina en la azotea", zona: "Centro norte", precio: 1, aviso: "1 Llave Michelin", descuento: "Tarifa especial", codigo: "JORGEYCAMILA2027", nota: "Reservando en su web · hasta el 1 nov 2027", reserva: "https://www.surenohotel.com/", enlace: "https://www.google.com/maps/place/Hotel+Sure%C3%B1o/@20.984777,-89.6242521,17z/data=!3m1!4b1!4m9!3m8!1s0x8f56711a2a4227d7:0x672ef56dbae5f1e7!5m2!4m1!1i2!8m2!3d20.984777!4d-89.6216718!16s%2Fg%2F11td3x4_rn?entry=ttu" },
    { nombre: "Casa Azul", tipo: "Mansión del siglo XIX", zona: "Junto a Paseo de Montejo", precio: 2, descuento: "15%", codigo: "BODA CAMILA & JORGE", nota: "Desayuno incluido · reserva por email o al 999 925 5016", reserva: "mailto:recepcion@casaazulhotel.com?subject=Reserva%20Boda%20Camila%20%26%20Jorge&body=Hola%3A%0A%0AQuiero%20reservar%20con%20la%20clave%20BODA%20CAMILA%20%26%20JORGE.%0A%0ANombre%3A%0AFechas%20%28llegada%20y%20salida%29%3A%0ASuite%20%28Master%2C%20Junior%20King%20o%20Junior%20Double%29%3A%0APersonas%3A%0A%0AGracias.", enlace: "https://www.google.com/maps/place/Casa+Azul+Hotel+Monumento+Historico/@19.8750598,-99.738026,6z/data=!4m13!1m2!2m1!1scasa+azul+merida!3m9!1s0x8f56715963382747:0xee88e29e755ede1d!5m2!4m1!1i2!8m2!3d20.9822369!4d-89.6206624!15sChBjYXNhIGF6dWwgbWVyaWRhWhIiEGNhc2EgYXp1bCBtZXJpZGGSAQVob3RlbJoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSbGJITjZla0YzRUFF4AEA!16s%2Fg%2F1tf76kvg?entry=ttu" },
    { nombre: "Decu Downtown", tipo: "Azotea, piscina y spa", zona: "Santa Lucía", precio: 2, enlace: "https://www.google.com/maps/search/?api=1&query=Decu%20Downtown%2C%20Calle%2056%20%23468%2C%20Parque%20Santa%20Luc%C3%ADa%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
    { nombre: "Cigno", tipo: "Casona con dos piscinas", zona: "La Ermita", precio: 2, aviso: "1 Llave Michelin", enlace: "https://maps.app.goo.gl/aNoc7eMy1XoMEJBx6" },
    { nombre: "Ya'ax", tipo: "Jardín, piscina y spa", zona: "La Mejorada", precio: 2, enlace: "https://www.google.com/maps/place/YA'AX+Hotel+Boutique,+Calle+57,+Parque+de+la+Mejorada,+Centro,+M%C3%A9rida,+Yuc./@20.984777,-89.6242521,17z/data=!4m5!3m4!1s0x8f5671668a075215:0xeba8dc55fef5db63!8m2!3d20.9692307!4d-89.6181042?entry=ttu" },
    { nombre: "Hotel Sevilla", tipo: "Casona colonial renovada", zona: "Junto a la Plaza Grande", precio: 3, aviso: "1 Llave Michelin", enlace: "https://www.google.com/maps/search/?api=1&query=Hotel%20Sevilla%2C%20Calle%2062%20511%2C%20Centro%2C%20M%C3%A9rida%2C%20M%C3%A9xico" },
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
    { nombre: "Hogarento", tipo: "Terraza tranquila", zona: "Temozón Norte" },
    { nombre: "Casa T´HŌ", tipo: "Desayuno en casona con tiendas", zona: "Paseo de Montejo", mapa: "Casa T'HŌ Concept House, Paseo de Montejo 498, Mérida, Yucatán" }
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
    { nombre: "La Pigua", tipo: "Mariscos estilo Campeche", zona: "Alcalá Martín", pide: "Manitas de cangrejo" },
    { nombre: "Almar Montejo", tipo: "Mariscos y pescado del Pacífico", zona: "Campestre · Prolongación Montejo", enlace: "https://maps.app.goo.gl/6gTMF1Dg6RurHY8e7" }
  ],

  merida: [
    { nombre: "Paseo de Montejo", tipo: "La avenida de las mansiones", zona: "Centro norte", nota: "Recórrelo andando de la Plaza Grande al Monumento a la Patria", mapa: "Paseo de Montejo, Mérida, Yucatán" },
    { nombre: "Casas Gemelas", tipo: "Mansión con su mobiliario original", zona: "Paseo de Montejo 495", aviso: "Cierra los lunes", mapa: "Montejo 495 Casa Museo, Mérida, Yucatán" },
    { nombre: "Quinta Montes Molina", tipo: "Casona de 1902, con visita guiada", zona: "Paseo de Montejo", mapa: "Quinta Montes Molina, Mérida, Yucatán" },
    { nombre: "Palacio Cantón", tipo: "Museo de Antropología e Historia", zona: "Paseo de Montejo", aviso: "Cierra los lunes", mapa: "Museo Regional de Antropología Palacio Cantón, Mérida, Yucatán" },
    { nombre: "Monumento a la Patria", tipo: "Glorieta tallada en piedra", zona: "Final del Paseo de Montejo", mapa: "Monumento a la Patria, Mérida, Yucatán" },
    { nombre: "Gran Museo del Mundo Maya", tipo: "El museo maya imprescindible", zona: "Norte", aviso: "Cierra los martes", mapa: "Gran Museo del Mundo Maya, Mérida, Yucatán" },
    { nombre: "Plaza Grande y Catedral", tipo: "El corazón de la ciudad", zona: "Centro", nota: "La Catedral de San Ildefonso es de las más antiguas de América", mapa: "Plaza Grande, Mérida, Yucatán" },
    { nombre: "Museo Casa Montejo", tipo: "Casa del conquistador, siglo XVI", zona: "Plaza Grande", aviso: "Cierra los lunes", mapa: "Museo Casa Montejo, Mérida, Yucatán" },
    { nombre: "Parque de Santa Lucía", tipo: "Serenata yucateca los jueves", zona: "Centro", mapa: "Parque de Santa Lucía, Mérida, Yucatán" },
    { nombre: "Callejear por el centro", tipo: "Calle 60 y sus parques", zona: "Santiago, Santa Ana, San Juan, La Mejorada", mapa: "Calle 60, Centro, Mérida, Yucatán" }
  ],
  excursiones: [
    { nombre: "Uxmal", tipo: "Ciudad maya entre la selva", zona: "Ruta Puuc", nota: "Si puedes, quédate al espectáculo de luz por la noche", aviso: "A 1 h en coche", mapa: "Zona Arqueológica de Uxmal, Yucatán" },
    { nombre: "Izamal", tipo: "El pueblo mágico amarillo", zona: "Convento y pirámides", pide: "Cochinita pibil en Kinich", aviso: "A 1 h en coche", mapas: [
        { txt: "Izamal", enlace: "https://www.google.com/maps/search/?api=1&query=Convento%20de%20San%20Antonio%20de%20Padua%2C%20Izamal%2C%20Yucat%C3%A1n" },
        { txt: "Kinich", enlace: "https://www.google.com/maps/search/?api=1&query=Restaurante%20Kinich%2C%20Calle%2027%20299%2C%20Izamal%2C%20Yucat%C3%A1n" } ] },
    { nombre: "Celestún", tipo: "Flamencos y manglares en lancha", zona: "Costa oeste", nota: "Después, marisco y playa", aviso: "A 1 h 30 en coche", mapa: "Reserva de la Biosfera Ría Celestún, Yucatán" },
    { nombre: "Cenotes de Homún", tipo: "Baño en agua cristalina", zona: "Anillo de cenotes", nota: "Lleva bañador y escarpines", aviso: "A 1 h en coche", mapa: "Cenotes Homún, Yucatán" },
    { nombre: "Chichén Itzá", tipo: "La gran pirámide de Kukulkán", zona: "Camino a Valladolid", nota: "Ve a primera hora, antes del calor y los autobuses", aviso: "A 1 h 45 en coche", mapa: "Zona Arqueológica de Chichén Itzá, Yucatán" }
  ]
};
