/* =============================================================
   data/cv.js — el contenido del CV
   -------------------------------------------------------------
   Todo lo que se ve en cv.html sale de acá. Para cambiar algo,
   se edita este archivo y se sube: no hay que tocar el diseño.

   Los campos vacíos ("") no se pintan: la página los saltea o
   muestra un «Por completar» discreto. Así nunca se publica un
   dato inventado.
   ============================================================= */
window.LSD_CV = {

  /* --- Identidad -------------------------------------------- */
  persona: {
    nombre: "Luciano",
    apellido: "Santo Domingo",
    rol: "Preparador Físico",
    club: "Club Agropecuario Argentino",
    liga: "Primera Nacional",
    /* Las dos banderas de la portada: tiene doble ciudadanía. */
    pais: "🇦🇷 🇮🇹",
    ciudad: "Carlos Casares, Buenos Aires",
    nacimiento: "",          /* "1990-05-14" */
    idiomas: "Español e inglés",
    /* Escudo del club. En cuanto haya un archivo acá, aparece chiquito al
       lado del club en la ficha, en las catorce tarjetas de la trayectoria
       y en cada punto de la línea de tiempo.
       Va en PNG y no en JPG porque necesita fondo transparente: el JPG no
       lo soporta y quedaría un cuadrado blanco sobre el azul de la página. */
    escudo: "assets/img/escudo-agropecuario.png",
    /* Foto de la portada. `recorte: true` es para un PNG sin fondo, que se
       para entero sobre el degradado; con una foto normal se deja en false.
       `foco` corre el encuadre: 0% arriba del todo, 50% al medio. */
    portada: "assets/img/portada-cv-predio.jpg",
    recorte: false,
    foco: "4%",
    /* `avatar` es la foto redonda chica de la barra de arriba: tiene que ser
       un primer plano. `retrato` es el vertical grande del bloque BIO. */
    avatar: "assets/img/retrato-cv.jpg",
    retrato: "assets/img/retrato-cv-estadio.jpg",
    /* Enlaces del encabezado. Los que estén vacíos no aparecen. */
    instagram: "https://instagram.com/luchisd11",
    linkedin: "https://www.linkedin.com/in/luciano-santo-domingo",
    mail: "",
    telefono: "+54 9 2395 43-9825",
    /* El botón de WhatsApp: un número propio, o `true` para usar el de
       arriba. Vacío o false y el botón no aparece. */
    whatsapp: true
  },

  /* --- El párrafo de arriba: quién es y cómo trabaja --------- */
  bio: "Preparador físico formado en el día a día del fútbol profesional: ocho años en el mismo club y nueve cuerpos técnicos distintos, siendo el punto fijo entre proyectos que cambian. Ese lugar exige más que planificar — pide comunicar, gestionar y resolver la logística de cada semana para que lo planificado llegue entero al campo.\n\nSu fuerte está en el desarrollo de la tarea en las dos mitades de la sesión, el campo y el gimnasio, como también en la logística y la sincronización de todas las áreas del club para el desarrollo óptimo de cada decisión. Tiene conocimiento profundo del desarrollo de la fuerza aplicada a los deportes de equipo y del control de la carga con GPS Catapult. Desde 2023 se ocupa además de la etapa final de la readaptación: la que devuelve al jugador a la competencia.\n\nY una forma de trabajar que no se aprende en un curso: años de charlar y trabajar a diario con nutricionistas, médicos y kinesiólogos del club, que lo ayudaron a crecer, a entender y comprender cada área, y a integrarlas todas en el alto rendimiento.",

  /* --- Ficha de datos (columna derecha del bloque BIO) -------
     Cada entrada es una casilla. Se pintan en el orden que estén. */
  ficha: [
    { label: "Club actual",  valor: "Club Agropecuario Argentino", nota: "Primera Nacional", icono: "escudo" },
    { label: "Puesto",       valor: "Preparador Físico",           nota: "Primer equipo" },
    { label: "Ciudad",       valor: "Carlos Casares",              nota: "Buenos Aires, Argentina" },
    { label: "Nacionalidad", valor: "Argentina 🇦🇷 e italiana 🇮🇹", nota: "Doble ciudadanía" },
    { label: "Formación",    valor: "Profesor de Educación Física", nota: "Instituto N.º 13 · Pehuajó" },
    { label: "Idiomas",      valor: "Español 🇪🇸 e inglés 🇬🇧",      nota: "" },
    { label: "Contacto",     valor: "+54 9 2395 43-9825",          nota: "Instagram · @luchisd11 · LinkedIn" }
  ],

  /* --- Áreas de trabajo: los chips del bloque MÉTODO ---------
     Sólo lo que está documentado en el sitio o dicho por él.    */
  areas: [
    "Fuerza",
    "Control de carga GPS",
    "Tecnología de medición en gimnasio (Ivolution y WinLaborat)",
    "Readaptación",
    "Trabajos de campo",
    "Videoanálisis",
    "Trabajo interdisciplinario"
  ],

  /* --- Trayectoria ------------------------------------------
     Una entrada por etapa, de la más vieja a la más nueva.
     La página las ordena sola y arma la línea de tiempo.

       desde:   año de entrada          (número)
       hasta:   año de salida, o null si sigue
       etapa:   cuando hubo más de un cambio en el mismo año
       club:    nombre completo
       escudo:  "assets/img/escudos/<archivo>.png"  (opcional)
       liga:    categoría o división
       rol:     el cargo exacto
       cuerpo:  entrenador o cuerpo técnico
       tareas:  de qué estuvo a cargo
       datos:   hasta cinco casillas de números
       logros:  lista de líneas destacadas
       nota:    un párrafo corto, si hace falta

     Toda la carrera es en el mismo club, así que la línea de tiempo pone
     debajo de cada punto el cuerpo técnico y no el club: eso lo resuelve
     sola la página, no hace falta escribirlo acá.
  */
  trayectoria: [
    {
      desde: 2019, hasta: 2019, etapa: "",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Categorías inferiores",
      rol: "Preparador Físico · primer profe",
      cuerpo: "",
      tareas: [],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2020, hasta: 2020, etapa: "",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Manuel Fernández",
      tareas: ["Gimnasio", "Tareas alternas en campo", "Videoanálisis"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2021, hasta: 2021, etapa: "",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Manuel Fernández",
      tareas: ["Gimnasio", "Tareas alternas en campo", "Videoanálisis"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2022, hasta: 2022, etapa: "1ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Federico Hernández",
      tareas: [],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2022, hasta: 2022, etapa: "2ª etapa · desde mayo",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Diego Osella",
      tareas: ["Gimnasio", "Tareas de campo", "Control de carga con GPS Catapult"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2022, hasta: 2022, etapa: "3ª etapa · interinato",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico 2",
      cuerpo: "Cuerpo técnico de Andrés Zerillo",
      tareas: [],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2023, hasta: 2023, etapa: "",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Gabriel Gómez",
      tareas: ["Control de carga", "Gimnasio", "Readaptación · vuelta a la competencia"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2024, hasta: 2024, etapa: "1ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Gabriel Gómez",
      tareas: [
        "Control de carga con GPS Catapult",
        "Gimnasio",
        "Fuerza en sesiones previas al entrenamiento",
        "Fuerza durante el entrenamiento",
        "Readaptación · vuelta a la competencia"
      ],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2024, hasta: 2024, etapa: "2ª etapa · interinato",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico del plantel profesional",
      cuerpo: "Cuerpo técnico de Adrián Adrover",
      tareas: ["Readaptación · vuelta a la competencia"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2024, hasta: 2024, etapa: "3ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Pablo Vico",
      tareas: ["Control de carga", "Tareas de campo", "Gimnasio", "Readaptación · vuelta a la competencia"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2025, hasta: 2025, etapa: "",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico 2",
      cuerpo: "Cuerpo técnico de Adrián Adrover",
      tareas: ["Readaptación · vuelta a la competencia"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2026, hasta: 2026, etapa: "1ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico 2",
      cuerpo: "Cuerpo técnico de Adrián Adrover",
      tareas: ["Readaptación · vuelta a la competencia"],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2026, hasta: 2026, etapa: "2ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico",
      cuerpo: "Cuerpo técnico de Patricio Toranzo",
      tareas: [],
      datos: [], logros: [], nota: ""
    },
    {
      desde: 2026, hasta: null, etapa: "3ª etapa",
      club: "Club Agropecuario Argentino",
      escudo: "", liga: "Primera Nacional",
      rol: "Preparador Físico institucional",
      cuerpo: "Cuerpo técnico de Gabriel Gómez",
      actual: true,
      tareas: ["Control de carga con GPS", "Gimnasio"],
      datos: [], logros: [], nota: ""
    }
  ],

  /* --- Formación --------------------------------------------
     { titulo, casa, anio, tipo: "titulo" | "curso", detalle }
     `tipo` sólo cambia la etiqueta que se ve al costado.        */
  formacion: [
    {
      titulo: "Profesor de Educación Física",
      casa: "Instituto N.º 13 de Pehuajó",
      anio: "", tipo: "titulo", detalle: ""
    },
    {
      titulo: "Instructor en musculación",
      casa: "", anio: "", tipo: "curso", detalle: ""
    },
    {
      titulo: "Personal trainer",
      casa: "", anio: "", tipo: "curso", detalle: ""
    },
    {
      titulo: "GPS Catapult y control de cargas",
      casa: "Capacitaciones presenciales en Buenos Aires y online",
      anio: "", tipo: "curso",
      detalle: "Formación sostenida durante toda su etapa en el club, con profesionales de las mejores ligas del mundo."
    }
  ],

  /* --- Galería, por grupos ----------------------------------
     Cada grupo lleva su encabezado y su lista de fotos:

       titulo:  el nombre de la carpeta
       nota:    una línea corta, opcional
       formato: "apaisado" (4/3) o "vertical" (3/4)
       fotos:   { src, pie, foco: "alto" | "medio" | "bajo" }

     `foco` corre el encuadre cuando la foto se recorta: alto deja ver
     la parte de arriba, bajo la de abajo.

     Si esta lista queda vacía, la página usa las fotos de «Momentos»
     de data/config.js, como antes.                                   */
  galeria: [
    {
      titulo: "Inferiores · Club Agropecuario Argentino",
      nota: "Primera etapa en el club, 2019.",
      formato: "apaisado",
      fotos: [
        {
          src: "assets/img/inferiores-01-entrada-en-calor.jpg",
          pie: "Entrada en calor en el sintético del club · 28.04.2019",
          foco: "medio"
        },
        {
          src: "assets/img/inferiores-02-fuerza-suelo.jpg",
          pie: "Trabajo de fuerza en el suelo antes de la práctica · 05.05.2019",
          foco: "medio"
        },
        {
          src: "assets/img/inferiores-03-fuerza-suelo-grupo.jpg",
          pie: "La categoría completa, con los conos marcando el recorrido · 05.05.2019",
          foco: "medio"
        },
        {
          src: "assets/img/inferiores-04-douglas-haig.jpg",
          pie: "Plantel y cuerpo técnico en el Club Atlético Douglas Haig, Pergamino",
          foco: "medio"
        },
        {
          src: "assets/img/inferiores-05-plantel.jpg",
          pie: "Foto de plantel de la categoría · 26.05.2019",
          foco: "medio"
        },
        { src: "assets/img/inferiores-06.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/inferiores-07.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/inferiores-08.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/inferiores-09.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/inferiores-10.jpg",
          pie: "",
          foco: "medio" }
      ]
    },
    {
      titulo: "Plantel profesional · Primera Nacional",
      nota: "Del primer equipo, en el club y de visitante.",
      formato: "apaisado",
      fotos: [
        { src: "assets/img/plantel-01.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-02.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-03.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-04.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-05.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-06.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-07.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-08.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-09.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-10.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-11.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-12.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-13.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-14.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-15.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-16.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-17.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-18.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-19.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-20.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-21.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-22.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-23.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-24.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-25.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-26.jpg",
          pie: "Junto al micro del plantel",
          foco: "medio" },
        { src: "assets/img/plantel-27.jpg",
          pie: "En el vestuario, con la camiseta número 10",
          foco: "alto" },
        { src: "assets/img/plantel-28.jpg",
          pie: "Esperando el vuelo del plantel",
          foco: "medio" },
        { src: "assets/img/plantel-29.jpg",
          pie: "Festejo en el vestuario · clasificación a octavos de final de la Copa Argentina",
          foco: "medio" },
        { src: "assets/img/plantel-30.jpg",
          pie: "Con el cuerpo técnico en el campo de entrenamiento",
          foco: "medio" },
        { src: "assets/img/plantel-31.jpg",
          pie: "Vuelta a la calma, caminando la cancha",
          foco: "medio" },
        { src: "assets/img/plantel-32.jpg",
          pie: "Control de la sesión desde el borde del campo",
          foco: "medio" },
        { src: "assets/img/plantel-33.jpg",
          pie: "Plantel completo en pretemporada, con las sierras de fondo",
          foco: "medio" },
        { src: "assets/img/plantel-34.jpg",
          pie: "Elongación asistida después del entrenamiento",
          foco: "alto" },
        { src: "assets/img/plantel-35.jpg",
          pie: "En el sintético del club",
          foco: "alto" },
        { src: "assets/img/plantel-36.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-37.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-38.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-39.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-40.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-41.jpg",
          pie: "Rondo de entrada en calor en el sintético",
          foco: "alto" },
        { src: "assets/img/plantel-42.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-43.jpg",
          pie: "Con un jugador en el campo de entrenamiento",
          foco: "alto" },
        { src: "assets/img/plantel-44.jpg",
          pie: "Trabajo de fuerza con banda elástica al costado del campo",
          foco: "alto" },
        { src: "assets/img/plantel-45.jpg",
          pie: "Control de carga con el GPS Catapult durante la sesión",
          foco: "medio" },
        { src: "assets/img/plantel-46.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-47.jpg",
          pie: "El cuerpo técnico, con la camiseta de entrenamiento del club",
          foco: "medio" },
        { src: "assets/img/plantel-48.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-49.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-50.jpg",
          pie: "Videoanálisis con el cuerpo técnico",
          foco: "medio" },
        { src: "assets/img/plantel-51.jpg",
          pie: "Circuito de fuerza por estaciones en el sintético",
          foco: "alto" },
        { src: "assets/img/plantel-52.jpg",
          pie: "Core con kettlebell dentro del circuito",
          foco: "alto" },
        { src: "assets/img/plantel-53.jpg",
          pie: "Saltos a cajón dentro del circuito de fuerza",
          foco: "alto" },
        { src: "assets/img/plantel-54.jpg",
          pie: "Sesión en el predio del Club Atlético Aldosivi",
          foco: "alto" },
        { src: "assets/img/plantel-55.jpg",
          pie: "Sesión en el predio del Club Atlético Aldosivi",
          foco: "alto" },
        { src: "assets/img/plantel-56.jpg",
          pie: "Trabajo en la playa, con el plantel completo",
          foco: "medio" },
        { src: "assets/img/plantel-57.jpg",
          pie: "Salidas con banda de resistencia",
          foco: "alto" },
        { src: "assets/img/plantel-58.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-59.jpg",
          pie: "Trabajo de aceleración con bandas, en grupo",
          foco: "alto" },
        { src: "assets/img/plantel-60.jpg",
          pie: "Dirigiendo la serie, cronómetro en mano",
          foco: "medio" },
        { src: "assets/img/plantel-61.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-62.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-63.jpg",
          pie: "Sesión bajo la lluvia",
          foco: "alto" },
        { src: "assets/img/plantel-64.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-65.jpg",
          pie: "",
          foco: "medio" },
        { src: "assets/img/plantel-66.jpg",
          pie: "",
          foco: "alto" },
        { src: "assets/img/plantel-67.jpg",
          pie: "Foto de plantel en la cancha, al final del partido",
          foco: "medio" },
        { src: "assets/img/plantel-68.jpg",
          pie: "El cuerpo técnico completo, después del partido",
          foco: "medio" },
        { src: "assets/img/plantel-69.jpg",
          pie: "En el campo de juego antes del partido",
          foco: "alto" },
        { src: "assets/img/plantel-70.jpg",
          pie: "En la cancha, antes del partido",
          foco: "alto" }
      ]
    }
  ]
};
