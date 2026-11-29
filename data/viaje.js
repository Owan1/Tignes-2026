// Datos del viaje. Edita este archivo para cambiar el contenido de la web:
// no hace falta tocar index.html ni js/app.js.
// Las fechas van en hora de Madrid (+01:00).

window.VIAJE = {
  fechas: {
    salida: "2026-12-04T10:00:00+01:00", // objetivo de la cuenta atrás
    fin: "2026-12-08T23:59:00+01:00"     // a partir de aquí: "Hasta el año que viene"
  },

  // Nombres de pila (la web es pública). Solo los nombres repetidos llevan el apellido entero
  grupo: [
    "Dani", "Anna Oliveras", "Jorge", "Bea", "Maria", "Baldó", "Marc Puente", "Àngels",
    "Pati", "Laura", "Anna Olivella", "Iago", "Jordina", "Elena", "Marc Segovia",
    "Franqui", "Joan", "Christian", "Roger", "Goday", "Simoneta", "Carlos"
  ],
  // En el banner de nombres: las chicas van en naranja y los chicos en blanco
  chicas: ["Anna Oliveras", "Bea", "Maria", "Àngels", "Pati", "Laura", "Anna Olivella", "Jordina", "Elena", "Franqui", "Simoneta"],

  cifras: [
    { n: "22", t: "esquiadores", destacado: true },
    { n: "4", t: "noches en Les Almes" },
    { n: "3", t: "días de forfait" },
    { n: "5", t: "coches, dos olas" },
    { n: "3", t: "pisos" }
  ],

  // portaesquis: true / false / null (sin dato) · externo: true = coche de fuera del grupo
  coches: [
    {
      dia: "Jueves 3",
      nota: "Después de comer · noche en Albertville o Grenoble y viernes de esquí",
      coches: [
        { nombre: "Coche de Roger", hora: "Tarde", portaesquis: true, gente: ["Roger", "Elena", "Anna Oliveras", "Dani"] },
        { nombre: "Coche de Maria", hora: "Tarde", portaesquis: false, gente: ["Maria", "Bea", "Baldó", "Jordina"] }
      ]
    },
    {
      dia: "Viernes 4",
      nota: "El grueso del grupo",
      coches: [
        { nombre: "Coche de Pati", hora: "Mañana", portaesquis: true, gente: ["Pati", "Jorge", "Anna Olivella", "Iago", "Laura"] },
        { nombre: "Coche de Kro", hora: "Mañana", portaesquis: null, externo: true, gente: ["Simoneta"] },
        { nombre: "Coche de Goday", hora: "14:00", portaesquis: false, gente: ["Goday", "Marc Segovia", "Franqui", "Carlos"] },
        { nombre: "Furgo de Puente", hora: "15–17 h", portaesquis: true, gente: ["Marc Puente", "Àngels", "Christian", "Joan"] }
      ]
    }
  ],

  // Enlace al Tricount del viaje (vacío = no se muestra el botón)
  tricount: "https://tricount.com/tpzfcjCcwjlFViZBui",

  normasCoches: [
    { t: "Cada coche se organiza", p: "El conductor cierra con los suyos la hora y el punto de recogida." },
    { t: "Gastos entre todos", p: "Gasolina, peajes y parking de todos los coches, a partes iguales en el Tricount." },
    { t: "Tenemos parking", p: "Plaza en las residencias. En el Yeti, altura máxima 1,90 m." },
    { t: "Cadenas o fundas", p: "Obligatorias en la montaña francesa del 1/11 al 31/3." }
  ],
  notaEsquis: "Los coches de Maria y Goday van sin portaesquís: los esquís, dentro. Lo que no quepa, a la furgo de Puente.",

  residencias: {
    yeti: { nombre: "Chalet Hôtel Yeti", maps: "https://www.google.com/maps/search/?api=1&query=Chalet+Hotel+Yeti+Tignes" },
    telemark: { nombre: "CGH Le Télémark", maps: "https://www.google.com/maps/search/?api=1&query=CGH+Le+Telemark+Tignes" }
  },

  pisos: [
    {
      residencia: "yeti", nombre: "Yeti 2.1", resumen: "8 personas · 85 m² · 3 baños",
      detalle: "2ª planta · balcón al sur · sofá cama doble en el salón",
      fotos: [["img/yeti21-salon.webp", "Salón y comedor del Yeti 2.1"], ["img/yeti21-habitacion.webp", "Habitación doble del Yeti 2.1"]],
      gente: ["Dani", "Anna Oliveras", "Maria", "Baldó", "Franqui", "Marc Segovia", "Christian", "Simoneta"]
    },
    {
      residencia: "yeti", nombre: "Yeti 03", resumen: "6 personas · 70 m² · 2 baños",
      detalle: "Planta baja · terraza al sur · todo camas",
      fotos: [["img/yeti03-cocina.webp", "Cocina y salón del Yeti 03"], ["img/yeti03-habitacion.webp", "Habitación con dos camas del Yeti 03"]],
      gente: ["Pati", "Laura", "Jorge", "Bea", "Anna Olivella", "Iago"]
    },
    {
      residencia: "telemark", nombre: "Télémark 28", resumen: "8 personas · 70–90 m²",
      detalle: "4 estancias · baño, ducha y WC aparte · sofá cama doble · piscina cubierta, jacuzzis, sauna y hammam",
      fotos: [["img/telemark-salon.webp", "Salón y cocina de un apartamento del Télémark"], ["img/telemark-spa.webp", "Jacuzzis y piscina cubierta del Télémark"]],
      gente: ["Marc Puente", "Àngels", "Jordina", "Elena", "Joan", "Roger", "Goday", "Carlos"]
    }
  ],
  notaPisos: "En el Yeti: jacuzzi XXL, sauna, hammam y baño frío (+16), guardaesquís con secabotas, sábanas y toallas. Entrada a las 17:00, salida a las 9:00. En los apartamentos se puede alquilar fondue o raclette.",

  // destacado: true marca el día con el degradado
  comidas: [
    { n: "04", dia: "Viernes", comida: "En ruta", cena: "Llegada: pizzas y caldo" },
    { n: "05", dia: "Sábado", comida: "Picoteo en pista y comer algo", cena: "Pasta al pomodoro" },
    { n: "06", dia: "Domingo", comida: "Picoteo en pista y comer algo", cena: "Carbonara (y una sin carne)" },
    { n: "07", dia: "Lunes", comida: "Picoteo en pista y comer algo", cena: "Fondue en casa", destacado: true },
    { n: "08", dia: "Martes", comida: "Bocatas para la vuelta", cena: "En casa" }
  ],
  desayuno: "pan, huevos, fuet, queso, atún, cereales, yogur, avena, mandarinas y plátanos. Café de filtro. Y caldito en casa antes del après-ski para quien pase.",

  // Cambiar un texto de la lista "desmarca" ese elemento en los móviles que ya lo tenían marcado
  compra: {
    "Desayunos": ["Pan", "Huevos: 3 docenas", "Fuet, jamón y queso", "Atún: 6 latas", "Cereales y avena", "Yogur: 1 kg", "Leche sin lactosa: 6 L", "Leche de avena: 2 L", "Café de filtro: 2 paquetes", "Mandarinas y plátanos"],
    "Cenas y vuelta": ["Pasta: 2,5 kg (1 kg sin gluten)", "Tomate frito: 4 botes", "Huevos y parmesano", "Bacon, aparte", "Pizzas: 10 (1 sin gluten)", "Caldo: 4 L", "Pan y embutido para bocatas"],
    "Picoteo y pista": ["Patatas: 6 bolsas", "Aceitunas: 3 botes", "Nachos: 2 bolsas", "Frutos secos: 1 kg", "Galletas", "Tabletas de chocolate", "Panettone de chocolate: 2", "Fruta para la pista", "Barritas: cada uno las suyas"],
    "Bebida": ["Cerveza: 30", "Cerveza sin gluten: 12", "Clara: 12", "Ron y cola", "Ginebra, si alguien quiere", "Agua: 2 packs"]
  },
  pasosCompra: [
    { t: "Cada piso, lo suyo", p: "Cada piso se gestiona su comida y su compra, y la sube al Tricount." },
    { t: "Todo desde BCN", p: "Lo fresco también se puede comprar aquí. Un par de días antes, y al coche con más sitio." },
    { t: "Fondue o raclette", p: "Se pueden alquilar en los apartamentos, por si vuestro piso se anima." }
  ],
  notaDietas: "Hay que contar con opciones sin gluten, sin carne y sin lactosa. ¿Alguna alergia o dieta? Díselo al responsable de compra de tu piso.",

  // Material y equipaje: checklist personal (se guarda en cada móvil)
  equipaje: {
    "Para esquiar": ["Esquís o tabla, y bastones", "Botas", "Casco", "Máscara y gafas de sol", "Guantes finos y gordos", "Braga de cuello", "Chaqueta y pantalón de esquí", "Plumas", "Walkie-talkie", "Capa térmica", "Calcetines de esquí", "Crema solar y cacao"],
    "Ropa, la justa": ["Un par de mudas", "Jersey", "Gorro", "Calzado para la nieve", "Pijama", "Bañador y chanclas para el spa"],
    "Papeles y neceser": ["DNI", "Tarjeta sanitaria europea", "Neceser pequeño", "Medicinas, si tomas", "Cargador y batería externa"]
  },
  pasosEquipaje: [
    { t: "Una bolsa blanda", p: "Mejor que una maleta rígida: se encaja en cualquier hueco del maletero." },
    { t: "Botas y casco, juntos", p: "En la bolsa de las botas. Con eso y la bolsa, ya vas." },
    { t: "Esquís en funda", p: "Por coche, al portaesquís o a la furgo. Nada de sueltos." },
    { t: "Lo puesto no ocupa", p: "Viaja con el forro y la chaqueta de esquí puestos." }
  ]
};
