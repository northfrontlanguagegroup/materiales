// Route indices identify saved trips. Language prompts come from the learner’s own group.
const careerCities=[
  {
    city:'Dallas',region:'Texas',code:'TX',cargo:'Autopartes',need:0,fee:40,
    landmark:'Reunion Tower',local:'Desde 1978, la esfera que en Dallas llaman “The Ball” forma parte de la silueta de la ciudad.',
    source:'https://reuniontower.com/about/',load:'auto parts',stop:'Gate 3 · Dock 14',
  },
  {
    city:'Houston',region:'Texas',code:'TX',cargo:'Equipo de refrigeración',need:0,fee:45,
    landmark:'Space Center Houston',local:'En Independence Plaza, una réplica del transbordador Independence descansa sobre el avión original NASA 905.',
    source:'https://spacecenter.org/exhibits-and-experiences/independence/',load:'refrigeration equipment',stop:'Gate B · Dock 6',
  },
  {
    city:'Tulsa',region:'Oklahoma',code:'OK',cargo:'Herramientas',need:1,fee:50,
    landmark:'Golden Driller',local:'Cerca de la Ruta 66, el Golden Driller apoya la mano en una torre de perforación y recuerda el pasado petrolero de Tulsa.',
    source:'https://web1.travelok.com/listings/view.profile/id.16498',load:'tools',stop:'Gate 5 · Dock 16',
  },
  {
    city:'Albuquerque',region:'Nuevo México',code:'NM',cargo:'Material de construcción',need:2,fee:55,
    landmark:'Sandia Peak Tramway',local:'El teleférico sube desde Albuquerque a la cresta de las montañas Sandía en unos 15 minutos.',
    source:'https://sandiapeak.com/about/',load:'building materials',stop:'North Gate · Dock 8',
  },
  {
    city:'Phoenix',region:'Arizona',code:'AZ',cargo:'Paneles solares',need:4,fee:60,
    landmark:'Desert Botanical Garden',local:'Los senderos del jardín muestran cómo las plantas del desierto de Sonora sobreviven al calor y a la sequía.',
    source:'https://dbg.org/visit/explore-the-garden/',load:'solar panels',stop:'Gate C · Dock 12',
  },
  {
    city:'Los Ángeles',region:'California',code:'CA',cargo:'Electrónica',need:6,fee:70,
    landmark:'Griffith Observatory',local:'En 1935, las nubes obligaron al público a esperar tres días tras la inauguración para mirar por el telescopio Zeiss.',
    source:'https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/',load:'electronics',stop:'Gate 7 · Dock 21',
  },
  {
    city:'San Antonio',region:'Texas',code:'TX',cargo:'Calzado',need:0,fee:40,
    landmark:'The Alamo',local:'La iglesia de El Álamo fue parte de una misión española antes de la batalla de 1836.',
    source:'https://www.thealamo.org/visit/whats-at-the-alamo/alamo-church',load:'footwear',stop:'Gate A · Dock 4',
  },
  {
    city:'El Paso',region:'Texas',code:'TX',cargo:'Arneses eléctricos',need:1,fee:50,
    landmark:'Franklin Mountains',local:'Las montañas Franklin dominan el río Bravo y enmarcan el histórico Paso del Norte.',
    source:'https://tpwd.texas.gov/state-parks/franklin-mountains/history/',load:'wiring harnesses',stop:'West Gate · Dock 11',
  },
  {
    city:'Kansas City',region:'Misuri',code:'MO',cargo:'Productos enlatados',need:3,fee:55,
    landmark:'Union Station',local:'Poco después de la medianoche del 1 de noviembre de 1914 llegó el primer tren a Union Station.',
    source:'https://unionstation.org/100-years-of-kansas-city-history/',load:'canned goods',stop:'Gate 2 · Dock 15',
  },
  {
    city:'Denver',region:'Colorado',code:'CO',cargo:'Bicicletas',need:5,fee:65,
    landmark:'Red Rocks Amphitheatre',local:'A las afueras de Denver, dos grandes formaciones de roca crean la acústica natural de este anfiteatro al aire libre.',
    source:'https://www.redrocksonline.com/our-story/history/',load:'bicycles',stop:'Gate D · Dock 10',
  },
  {
    city:'Chicago',region:'Illinois',code:'IL',cargo:'Muebles de oficina',need:7,fee:75,
    landmark:'Cloud Gate',local:'La forma curva de la escultura de Anish Kapoor le ganó el apodo “The Bean”. Su superficie refleja el cielo de Chicago.',
    source:'https://www.choosechicago.com/articles/tours-and-attractions/the-bean-chicago/',load:'office furniture',stop:'Gate 6 · Dock 18',
  },
  {
    city:'Memphis',region:'Tennessee',code:'TN',cargo:'Instrumentos musicales',need:8,fee:80,
    landmark:'Memphis Pyramid',local:'En la cima de esta pirámide de acero, una plataforma con piso de vidrio sirve de mirador.',
    source:'https://www.memphistravel.com/attractions-activities/bass-pro-shops-pyramid',load:'musical instruments',stop:'Gate 1 · Dock 20',
  }
];

export {careerCities};
