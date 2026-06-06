/* =====================================================================
   COMPUGATTI INFORMÁTICA — Base de datos de productos
   ---------------------------------------------------------------------
   Sistema data-driven preparado para escalar a cientos/miles de SKUs
   sin modificar la arquitectura. Para agregar un producto basta con
   sumar un objeto a este array (id único, slug, categoría, imagen).
   ===================================================================== */

/* Catálogo de categorías (orden e identidad visual del sitio) */
const CATEGORIES = [
  { id: "notebooks",   name: "Notebooks",        icon: "laptop" },
  { id: "pcs",         name: "PCs de Escritorio", icon: "desktop" },
  { id: "hardware",    name: "Hardware",          icon: "chip" },
  { id: "perifericos", name: "Periféricos",       icon: "keyboard" },
  { id: "audio",       name: "Audio",             icon: "audio" },
  { id: "redes",       name: "Redes",             icon: "wifi" },
  { id: "accesorios",  name: "Accesorios",        icon: "plug" },
  { id: "limpieza",    name: "Limpieza",          icon: "spray" },
  { id: "insumos",     name: "Insumos",           icon: "ink" },
  { id: "servicio",    name: "Servicio Técnico",  icon: "tools" }
];

const PRODUCTS = [
  {
    id: "ryzen-5-4600g",
    name: "Procesador AMD Ryzen 5 4600G",
    brand: "AMD",
    category: "hardware",
    image: "assets/img/productos/ryzen-5-4600g.jpg",
    short: "6 núcleos / 12 hilos con gráficos Radeon integrados. Ideal para armar tu PC sin placa de video.",
    description: "El AMD Ryzen 5 4600G combina 6 núcleos y 12 hilos con gráficos Radeon Vega integrados, una de las mejores opciones para armar una PC equilibrada para trabajo, estudio y juegos casuales sin necesidad de placa de video dedicada. Bajo consumo, gran rendimiento y compatibilidad con socket AM4.",
    specs: [
      ["Núcleos / Hilos", "6 / 12"],
      ["Frecuencia base / boost", "3.7 GHz / 4.2 GHz"],
      ["Gráficos integrados", "Radeon Vega 7"],
      ["Socket", "AM4"],
      ["TDP", "65 W"],
      ["Caché L3", "8 MB"]
    ],
    featured: true,
    tags: ["procesador", "cpu", "amd", "ryzen", "gamer", "oficina"]
  },
  {
    id: "mouse-logitech-g203",
    name: "Mouse Gamer Logitech G203 LIGHTSYNC",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/mouse-logitech-g203.jpg",
    short: "Mouse gamer con sensor de 8.000 DPI e iluminación RGB LIGHTSYNC personalizable.",
    description: "El Logitech G203 LIGHTSYNC ofrece un sensor de gaming de hasta 8.000 DPI, 6 botones programables e iluminación RGB con ~16,8 millones de colores. Diseño clásico, liviano y preciso, perfecto para gaming y uso diario intensivo.",
    specs: [
      ["Sensor", "Hasta 8.000 DPI"],
      ["Botones", "6 programables"],
      ["Iluminación", "RGB LIGHTSYNC"],
      ["Conexión", "USB cableado"],
      ["Compatibilidad", "Windows / macOS"]
    ],
    featured: true,
    tags: ["mouse", "gamer", "logitech", "rgb"]
  },
  {
    id: "mouse-logitech-g305",
    name: "Mouse Inalámbrico Logitech G305 LIGHTSPEED",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/mouse-logitech-g305.jpg",
    short: "Mouse gamer inalámbrico LIGHTSPEED con sensor HERO y hasta 250 hs de batería.",
    description: "El Logitech G305 incorpora el sensor HERO de alta eficiencia y la tecnología inalámbrica LIGHTSPEED con respuesta de 1 ms, ofreciendo precisión de nivel competitivo sin cables. Hasta 250 horas de autonomía con una sola pila AA.",
    specs: [
      ["Sensor", "HERO hasta 12.000 DPI"],
      ["Conexión", "Inalámbrica LIGHTSPEED 1 ms"],
      ["Autonomía", "Hasta 250 hs (1 pila AA)"],
      ["Botones", "6 programables"],
      ["Peso", "99 g"]
    ],
    featured: true,
    tags: ["mouse", "inalambrico", "gamer", "logitech", "wireless"]
  },
  {
    id: "mouse-logitech-m90",
    name: "Mouse Óptico Logitech M90 USB",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/mouse-logitech-m90.jpg",
    short: "Mouse óptico cableado de diseño ambidiestro. Confiable, simple y plug & play.",
    description: "El Logitech M90 es un mouse óptico con cable, de diseño cómodo y ambidiestro. Seguimiento óptico de 1.000 DPI, conexión USB plug & play y la confiabilidad de Logitech. La opción económica ideal para hogar y oficina.",
    specs: [
      ["Sensor", "Óptico 1.000 DPI"],
      ["Conexión", "USB"],
      ["Diseño", "Ambidiestro"],
      ["Botones", "3 (incl. rueda)"],
      ["Compatibilidad", "Windows / macOS / Linux"]
    ],
    featured: false,
    tags: ["mouse", "logitech", "usb", "oficina", "economico"]
  },
  {
    id: "teclado-logitech-k120",
    name: "Teclado Logitech K120 USB",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/teclado-logitech-k120.jpg",
    short: "Teclado USB resistente a salpicaduras, silencioso y en español. Confort de larga duración.",
    description: "El Logitech K120 es un teclado con cable USB, en español (con Ñ), resistente a salpicaduras y diseñado para escritura silenciosa y cómoda durante horas. Teclas de perfil bajo y durabilidad probada. Plug & play.",
    specs: [
      ["Disposición", "Español (con Ñ)"],
      ["Conexión", "USB"],
      ["Resistencia", "A salpicaduras"],
      ["Teclas", "Perfil bajo, silenciosas"],
      ["Garantía", "Logitech"]
    ],
    featured: false,
    tags: ["teclado", "logitech", "usb", "oficina"]
  },
  {
    id: "teclado-logitech-k400-plus",
    name: "Teclado Logitech K400 Plus Wireless TV",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/teclado-logitech-k400-plus.jpg",
    short: "Teclado inalámbrico con touchpad integrado. Ideal para Smart TV y media center.",
    description: "El Logitech K400 Plus combina teclado y touchpad de 9 cm en un solo dispositivo inalámbrico, pensado para controlar tu Smart TV, media center o PC conectada al televisor desde el sillón. Receptor USB unificador y alcance de hasta 10 metros.",
    specs: [
      ["Conexión", "Inalámbrica 2.4 GHz (USB)"],
      ["Touchpad", "Integrado 9 cm"],
      ["Alcance", "Hasta 10 m"],
      ["Disposición", "Español"],
      ["Uso", "Smart TV / Media Center / PC"]
    ],
    featured: true,
    tags: ["teclado", "inalambrico", "logitech", "tv", "touchpad", "wireless"]
  },
  {
    id: "combo-logitech-mk270",
    name: "Combo Teclado + Mouse Logitech MK270 Wireless",
    brand: "Logitech",
    category: "perifericos",
    image: "assets/img/productos/combo-logitech-mk270.jpg",
    short: "Combo inalámbrico de teclado y mouse con un solo receptor USB. Hasta 24 meses de batería.",
    description: "El combo Logitech MK270 incluye teclado de tamaño completo con teclas multimedia y mouse óptico, ambos inalámbricos a través de un único receptor USB. Autonomía de hasta 24 meses en el teclado y 12 meses en el mouse. La solución completa para tu escritorio.",
    specs: [
      ["Incluye", "Teclado + Mouse"],
      ["Conexión", "Inalámbrica 2.4 GHz (1 receptor USB)"],
      ["Autonomía teclado", "Hasta 24 meses"],
      ["Autonomía mouse", "Hasta 12 meses"],
      ["Disposición", "Español"]
    ],
    featured: true,
    tags: ["teclado", "mouse", "combo", "inalambrico", "logitech", "wireless"]
  },
  {
    id: "teclado-mecanico-k77",
    name: "Teclado Mecánico K77 Retroiluminado",
    brand: "Genérico",
    category: "perifericos",
    image: "assets/img/productos/teclado-mecanico-k77.jpg",
    short: "Teclado mecánico retroiluminado con switches táctiles. Respuesta firme para gaming y typing.",
    description: "Teclado mecánico K77 con switches mecánicos de gran durabilidad, retroiluminación LED y estructura robusta. Respuesta táctil precisa y satisfactoria tanto para gaming como para escritura intensiva. Cable USB y teclas anti-ghosting.",
    specs: [
      ["Tipo", "Mecánico"],
      ["Retroiluminación", "LED"],
      ["Conexión", "USB"],
      ["Anti-ghosting", "Sí"],
      ["Uso", "Gaming / Productividad"]
    ],
    featured: false,
    tags: ["teclado", "mecanico", "gamer", "rgb", "retroiluminado"]
  },
  {
    id: "auricular-spartan-h710",
    name: "Auricular Gamer USB 7.1 BKT Spartan H710",
    brand: "BKT",
    category: "audio",
    image: "assets/img/productos/auricular-spartan-h710.jpg",
    short: "Auricular gamer con sonido envolvente 7.1, micrófono flexible e iluminación LED.",
    description: "El BKT Spartan H710 ofrece sonido envolvente virtual 7.1 por USB, micrófono omnidireccional flexible y cómodas almohadillas para sesiones largas. Iluminación LED y graves potentes para una experiencia inmersiva en juegos y llamadas.",
    specs: [
      ["Sonido", "Envolvente 7.1 virtual"],
      ["Conexión", "USB"],
      ["Micrófono", "Flexible omnidireccional"],
      ["Iluminación", "LED"],
      ["Uso", "Gaming / Streaming"]
    ],
    featured: true,
    tags: ["auricular", "gamer", "7.1", "microfono", "led", "headset"]
  },
  {
    id: "auricular-logitech-g332",
    name: "Auricular Gamer Logitech G332",
    brand: "Logitech",
    category: "audio",
    image: "assets/img/productos/auricular-logitech-g332.jpg",
    short: "Headset gamer con drivers de 50 mm y micrófono con cancelación. Multiplataforma.",
    description: "El Logitech G332 es un auricular gamer con grandes drivers de 50 mm para un audio potente y claro, almohadillas de cuero sintético giratorias y micrófono abatible con cancelación que se silencia al subirlo. Compatible con PC, consolas y móviles vía jack 3.5 mm.",
    specs: [
      ["Drivers", "50 mm"],
      ["Micrófono", "Abatible con cancelación"],
      ["Conexión", "Jack 3.5 mm"],
      ["Compatibilidad", "PC / PS / Xbox / Switch / Móvil"],
      ["Almohadillas", "Cuero sintético giratorias"]
    ],
    featured: true,
    tags: ["auricular", "gamer", "logitech", "headset", "microfono"]
  },
  {
    id: "parlante-jbl-go-4",
    name: "Parlante Bluetooth JBL Go 4",
    brand: "JBL",
    category: "audio",
    image: "assets/img/productos/parlante-jbl-go-4.jpg",
    short: "Parlante portátil ultracompacto con sonido JBL Pro, resistencia IP67 y 7 hs de batería.",
    description: "El JBL Go 4 es un parlante Bluetooth ultraportátil con el característico sonido JBL Pro Sound, resistencia al agua y al polvo IP67, y hasta 7 horas de reproducción (9 con Playtime Boost). Lo llevás a todos lados y conectás en segundos.",
    specs: [
      ["Conexión", "Bluetooth 5.3"],
      ["Resistencia", "IP67 (agua y polvo)"],
      ["Autonomía", "Hasta 7 hs (+2 Playtime Boost)"],
      ["Sonido", "JBL Pro Sound"],
      ["Portabilidad", "Ultracompacto con presilla"]
    ],
    featured: true,
    tags: ["parlante", "bluetooth", "jbl", "portatil", "ip67"]
  },
  {
    id: "parlante-xiaomi-sound-pocket",
    name: "Parlante Xiaomi Sound Pocket 5W",
    brand: "Xiaomi",
    category: "audio",
    image: "assets/img/productos/parlante-xiaomi-sound-pocket.jpg",
    short: "Parlante Bluetooth compacto de 5W, original y sellado. Sonido nítido para llevar.",
    description: "El Xiaomi Sound Pocket es un parlante Bluetooth compacto de 5W de potencia, con sonido claro y equilibrado, diseño portátil y conexión estable. Producto original sellado. Ideal para escritorio, exteriores y uso diario.",
    specs: [
      ["Potencia", "5 W"],
      ["Conexión", "Bluetooth"],
      ["Diseño", "Compacto portátil"],
      ["Estado", "Original sellado"],
      ["Uso", "Hogar / Exterior"]
    ],
    featured: false,
    tags: ["parlante", "bluetooth", "xiaomi", "portatil"]
  },
  {
    id: "parlante-west-space-360",
    name: "Parlante West Space 360",
    brand: "West Space",
    category: "audio",
    image: "assets/img/productos/parlante-west-space-360.jpg",
    short: "Parlante Bluetooth con sonido envolvente 360° e iluminación. Fiesta donde quieras.",
    description: "El parlante West Space 360 entrega sonido envolvente en 360 grados con graves potentes e iluminación LED ambiental. Conexión Bluetooth, diseño llamativo y batería recargable para acompañar cualquier momento.",
    specs: [
      ["Sonido", "Envolvente 360°"],
      ["Conexión", "Bluetooth"],
      ["Iluminación", "LED ambiental"],
      ["Batería", "Recargable"],
      ["Uso", "Hogar / Reuniones"]
    ],
    featured: false,
    tags: ["parlante", "bluetooth", "360", "led", "portatil"]
  },
  {
    id: "webcam-logitech-c270",
    name: "Webcam Logitech C270 HD con Micrófono",
    brand: "Logitech",
    category: "accesorios",
    image: "assets/img/productos/webcam-logitech-c270.jpg",
    short: "Webcam HD 720p con micrófono integrado y corrección de luz. Videollamadas nítidas.",
    description: "La Logitech C270 graba en HD 720p a 30 fps con micrófono integrado de reducción de ruido y corrección automática de iluminación. Plug & play por USB, ideal para videollamadas, clases online, teletrabajo y streaming básico.",
    specs: [
      ["Resolución", "HD 720p / 30 fps"],
      ["Micrófono", "Integrado con reducción de ruido"],
      ["Corrección de luz", "Automática"],
      ["Conexión", "USB plug & play"],
      ["Campo de visión", "60°"]
    ],
    featured: true,
    tags: ["webcam", "logitech", "hd", "videollamada", "teletrabajo"]
  },
  {
    id: "chromecast-3",
    name: "Google Chromecast 3",
    brand: "Google",
    category: "accesorios",
    image: "assets/img/productos/chromecast-3.jpg",
    short: "Convertí tu TV en Smart TV. Transmití contenido desde el celular en Full HD.",
    description: "El Google Chromecast (3.ª generación) convierte cualquier televisor con HDMI en un Smart TV. Transmití películas, series, música y fotos desde tu celular, tablet o PC en calidad Full HD 1080p a 60 fps. Configuración simple desde la app Google Home.",
    specs: [
      ["Resolución", "Full HD 1080p / 60 fps"],
      ["Conexión", "HDMI + WiFi"],
      ["Control", "Desde celular / tablet / PC"],
      ["App", "Google Home"],
      ["Compatibilidad", "Android / iOS / Chrome"]
    ],
    featured: true,
    tags: ["chromecast", "google", "streaming", "tv", "hdmi"]
  },
  {
    id: "switch-tplink-tl-sf1005d",
    name: "Switch TP-Link TL-SF1005D 5 Puertos 10/100",
    brand: "TP-Link",
    category: "redes",
    image: "assets/img/productos/switch-tplink-tl-sf1005d.jpg",
    short: "Switch de sobremesa de 5 puertos Fast Ethernet. Ampliá tu red por cable al instante.",
    description: "El TP-Link TL-SF1005D es un switch de sobremesa con 5 puertos a 10/100 Mbps, plug & play sin configuración. Ideal para expandir tu red cableada en casa u oficina, conectando PCs, consolas, impresoras y más. Diseño compacto y bajo consumo.",
    specs: [
      ["Puertos", "5 x 10/100 Mbps"],
      ["Tipo", "No administrable (plug & play)"],
      ["Carcasa", "Plástico de sobremesa"],
      ["Consumo", "Bajo / eficiente"],
      ["Uso", "Hogar / Oficina"]
    ],
    featured: false,
    tags: ["switch", "red", "tplink", "ethernet", "lan"]
  },
  {
    id: "adaptador-wifi-tplink-wn8200nd",
    name: "Adaptador USB WiFi TP-Link TL-WN8200ND 300Mbps",
    brand: "TP-Link",
    category: "redes",
    image: "assets/img/productos/adaptador-wifi-tplink-wn8200nd.jpg",
    short: "Adaptador WiFi USB de alta potencia con antena. Llega donde otros no, rompe muros.",
    description: "El TP-Link TL-WN8200ND es un adaptador WiFi USB de alta potencia con antena desmontable de 5 dBi, pensado para captar señal a gran distancia y atravesar paredes. Velocidad de hasta 300 Mbps en 2.4 GHz. La solución para PCs sin WiFi o con señal débil.",
    specs: [
      ["Velocidad", "Hasta 300 Mbps (2.4 GHz)"],
      ["Antena", "Desmontable 5 dBi alta ganancia"],
      ["Conexión", "USB"],
      ["Característica", "Alta potencia / largo alcance"],
      ["Compatibilidad", "Windows / Linux"]
    ],
    featured: false,
    tags: ["wifi", "adaptador", "usb", "tplink", "antena", "red"]
  },
  {
    id: "repetidor-tplink-re200",
    name: "Repetidor WiFi TP-Link RE200 AC750",
    brand: "TP-Link",
    category: "redes",
    image: "assets/img/productos/repetidor-tplink-re200.jpg",
    short: "Extensor de rango WiFi doble banda AC750. Eliminá las zonas sin señal de tu casa.",
    description: "El TP-Link RE200 es un repetidor / extensor de rango WiFi de doble banda AC750 (2.4 GHz + 5 GHz) que amplía la cobertura de tu red para eliminar zonas muertas. Configuración sencilla con botón WPS e indicador de señal para ubicarlo en el lugar óptimo.",
    specs: [
      ["Velocidad", "AC750 (300 + 433 Mbps)"],
      ["Bandas", "Doble banda 2.4 GHz + 5 GHz"],
      ["Instalación", "Enchufe directo + WPS"],
      ["Indicador", "LED de intensidad de señal"],
      ["Uso", "Extender cobertura WiFi"]
    ],
    featured: true,
    tags: ["repetidor", "wifi", "extensor", "tplink", "doble banda", "red"]
  }
];

/* Helpers globales reutilizados por las distintas páginas */
function getProductById(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}
function getCategoryById(id) {
  return CATEGORIES.find(function (c) { return c.id === id; });
}
function getCategoryName(id) {
  var c = getCategoryById(id);
  return c ? c.name : id;
}
function countByCategory(id) {
  return PRODUCTS.filter(function (p) { return p.category === id; }).length;
}
