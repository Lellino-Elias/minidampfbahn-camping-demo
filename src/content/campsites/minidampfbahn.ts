import type { CampsiteConfig } from "../types";

const IMG = "/campsites/minidampfbahn";

const minidampfbahn: CampsiteConfig = {
  name: "Wohnmobil-Stellplatz zur Minidampfbahn",
  shortName: "Minidampfbahn",
  slug: "minidampfbahn",
  ort: "Zwettl",
  region: "Waldviertel",
  brandKind: "Stellplatz am Erlebnispark",
  regionLong: "Waldviertel · Niederösterreich · Österreich",

  heroVariant: "center",

  claim: "Dein Stellplatz mitten im Familien-Erlebnispark",
  claimEmphasis: "im Familien-Erlebnispark",
  emailDetail: "euer Wohnmobilplatz direkt neben dem eintrittsfreien Erlebnispark",
  intro:
    "Zehn ebene, eingezäunte Stellplätze mit Strom und Frischwasser — und gleich nebenan ein eintrittsfreier Erlebnispark, 50 Tiere zum Streicheln und ein Waldviertler Wirtshaus.",

  statement: {
    text: "Hier stellst du das Wohnmobil ab und stehst zwei Schritte später mitten im Familienurlaub.",
    emphasis: "zwei Schritte",
  },

  pillars: [
    {
      title: "Eingezäunter Stellplatz",
      text: "Zehn ebene, barrierefreie Plätze mit Rasen, direkt neben Erlebnispark und Wirtshaus.",
      image: { src: `${IMG}/stellplatz-pillar.webp`, alt: "Wohnmobil und Wohnwagen auf dem eingezäunten Stellplatz zur Minidampfbahn" },
    },
    {
      title: "Eintrittsfreier Park",
      text: "Rutschenturm, Go-Karts und Minidampfbahn liegen direkt vor dem Vorzelt — Eintritt frei.",
      image: { src: `${IMG}/rutschenturm.webp`, alt: "Rutschenturm im Erlebnispark der Minidampfbahn" },
    },
    {
      title: "Waldviertler Wirtshaus",
      text: "Bodenständige Schmankerl und hausgemachte Mehlspeisen, Mitglied der NÖ Wirtshauskultur.",
      image: { src: `${IMG}/wirtshaus-backhendel.webp`, alt: "Backhendel mit Erdäpfelsalat aus dem Wirtshaus zur Minidampfbahn" },
    },
  ],

  usps: [
    "Eintrittsfreier Erlebnispark",
    "Strom & Frischwasser",
    "Ver- & Entsorgung am Platz",
    "Gratis E-Bike-Ladestation",
    "Waldviertler Wirtshaus",
  ],

  trust: {
    heading: "Mehr als nur ein Stellplatz",
    headingEmphasis: "Mehr",
    intro:
      "Ein eingezäunter Platz für zehn Mobile, ringsum ein kostenloser Erlebnispark, 50 Tiere und ein Wirtshaus mit Waldviertler Küche — Camping, das die ganze Familie meint.",
  },

  awards: [
    { label: "Niederösterreichische Wirtshauskultur" },
    { label: "Radfreundlicher Betrieb Waldviertel" },
  ],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/hero-stellplatz.webp`, alt: "Wohnmobile auf der eingezäunten Stellplatz-Wiese der Minidampfbahn in Zwettl" },
  },

  breather: {
    image: { src: `${IMG}/breather-minidampfbahn.webp`, alt: "Echtdampflok der Minidampfbahn fährt mit Fahrgästen durchs Gelände" },
    line: "Echtdampf im Herzen des Waldviertels.",
  },

  camping: {
    heading: "Stellplatz am Kinderparadies",
    intro:
      "Vom Reisemobil sind es nur ein paar Schritte zu Park, Tieren und Wirtshaus — und der Platz selbst hat alles für einen unkomplizierten Stopp.",
    features: [
      {
        title: "Zehn ebene Stellplätze",
        text: "Der eingezäunte Platz bietet Raum für zehn Wohnmobile, überwiegend eben und mit Rasen bedeckt.",
        image: { src: `${IMG}/stellplatz-1.webp`, alt: "Wohnmobile auf dem Stellplatz zur Minidampfbahn" },
      },
      {
        title: "Barrierefrei & eben",
        text: "Das ganze Areal ist barrierefrei angelegt — kurze, ebene Wege vom Mobil zu Park und Gaststätte.",
        image: { src: `${IMG}/stellplatz-2.webp`, alt: "Zufahrt zum ebenen Stellplatz der Minidampfbahn" },
      },
      {
        title: "Ver- & Entsorgung",
        text: "Frischwasser, Strom, Grauwasser- und Chemie-WC-Entsorgung sowie WC mit Solardusche gehören dazu.",
        image: { src: `${IMG}/stellplatz-3.webp`, alt: "Blick über den Stellplatz zum Erlebnispark der Minidampfbahn" },
      },
      {
        title: "Erlebnispark nebenan",
        text: "Der eintrittsfreie Erlebnispark grenzt direkt an den Platz — die Kinder sind im Nu mittendrin.",
        image: { src: `${IMG}/erlebnispark-luft.webp`, alt: "Blick über den Erlebnispark direkt neben dem Stellplatz" },
      },
      {
        title: "50 Tiere zum Streicheln",
        text: "Rund ums barrierefreie Areal haben 50 Tiere ihr Zuhause — von Alpakas bis zum Bennet-Känguruh.",
        image: { src: `${IMG}/alpakas.webp`, alt: "Drei Alpakas im Gehege der Minidampfbahn" },
      },
      {
        title: "Wirtshaus gleich nebenan",
        text: "Im Erlebniswirtshaus gibt es regionale Schmankerl und hausgemachte Mehlspeisen — Mitte März bis Oktober.",
        image: { src: `${IMG}/wirtshaus-wildererpfandl.webp`, alt: "Wildererpfandl mit Serviettenknödel aus dem Wirtshaus" },
      },
    ],
  },

  kinder: {
    heading: "Das Kinderparadies",
    intro:
      "Klettern, rutschen, Runden drehen: Im eintrittsfreien Park dürfen die Kinder den ganzen Tag draußen sein.",
    features: [
      {
        title: "Elektro-Go-Kart-Bahn",
        text: "Elektrische Go-Karts ziehen auf der ovalen Bahn ihre Runden — Münze rein und los.",
        image: { src: `${IMG}/go-kart.webp`, alt: "Kind auf der Elektro-Go-Kart-Bahn im Erlebnispark" },
      },
      {
        title: "Nestschaukel & Kletterpyramide",
        text: "Eine Kletterpyramide mit Seilen, Strickleitern und vier Nestschaukeln lädt zum Austoben ein.",
        image: { src: `${IMG}/kletterpyramide.webp`, alt: "Kind auf der Kletterpyramide mit bunten Seilen" },
      },
      {
        title: "Riesen-Tarzan-Schaukel",
        text: "Zwischen großen Hügeln schwingst du wie Tarzan hin und her — Mutprobe inklusive.",
        image: { src: `${IMG}/tarzan-schaukel.webp`, alt: "Kind auf der Riesen-Tarzan-Schaukel zwischen den Hügeln" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Fahren, naschen, staunen",
    intro:
      "Von der Echtdampflok bis zur Beerenzeile — rund um den Platz gibt es jede Menge zu erleben.",
    items: [
      {
        title: "Mit der Minidampfbahn",
        text: "Die Echtdampflok zieht bis zu sechs Wagons durchs Gelände — an vielen Tagen gratis für Kinder.",
        image: { src: `${IMG}/minidampfbahn.webp`, alt: "Echtdampflok der Minidampfbahn mit Lokführer und Fahrgästen" },
      },
      {
        title: "Hydraulischer Minibagger",
        text: "Wie ein echter Baggerfahrer steuerst du den Bagger per Joystick und schaufelst Kieselsteine.",
        image: { src: `${IMG}/minibagger.webp`, alt: "Kind am hydraulischen Minibagger im Erlebnispark" },
      },
      {
        title: "Renn-Tretauto-Park",
        text: "Auf 500 m² Wiese drehst du mit verschiedenen Tretfahrzeugen Runden — von 5 bis 99 Jahre.",
        image: { src: `${IMG}/renn-tretauto.webp`, alt: "Familien auf Tretfahrzeugen im Renn-Tretauto-Park" },
      },
      {
        title: "Mini-Weltkugel",
        text: "Die drehbare Kugel mit zwei Achsen fordert Schwindelfreiheit — drinnen sitzen, draußen schieben.",
        image: { src: `${IMG}/mini-weltkugel.webp`, alt: "Kinder an der drehbaren Mini-Weltkugel" },
      },
      {
        title: "Beerenzeile zum Naschen",
        text: "Ein langes Beet mit verschiedenen Beeren lädt zum Naschen direkt vom Strauch ein.",
        image: { src: `${IMG}/beerenzeile.webp`, alt: "Mädchen beim Naschen an der Beerenzeile im Erlebnispark" },
      },
      {
        title: "Schienenfahrrad",
        text: "Parallel zur Dampflok ziehen die Kinder auf den eigens gebauten Schienenfahrrädern ihre Runden.",
        image: { src: `${IMG}/schienenfahrrad.webp`, alt: "Kinder auf den Schienenfahrrädern neben den Gleisen" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Waldviertel",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A1 bis Krems, dann auf der B37 ins Waldviertel nach Zwettl — der Platz liegt am Ortsrand bei den Teichhäusern.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Bahnhof Zwettl, von dort die letzten Kilometer nach Teichhäuser bequem mit Taxi oder Leihrad.",
      },
      {
        title: "Mit dem Rad",
        text: "Direkt am Haus führt eine Rad- und Wanderroute vorbei, und eine gratis E-Bike-Ladestation steht bereit.",
      },
    ],
  },

  galerie: {
    heading: "Bei der Minidampfbahn",
    headingEmphasis: "Minidampfbahn",
    intro:
      "Dampf, Tiere und Tretfahrzeuge — ein paar Eindrücke vom Platz und seinem Erlebnispark.",
    tag: "April bis Oktober",
    moreCount: 24,
    images: [
      { src: `${IMG}/galerie-dampfbahn.webp`, alt: "Echtdampflok mit Fahrgästen durch den Rundbogen im Erlebnispark" },
      { src: `${IMG}/galerie-alpaka.webp`, alt: "Alpakas auf der Weide bei der Minidampfbahn" },
      { src: `${IMG}/galerie-gokart.webp`, alt: "Kinder auf der Elektro-Go-Kart-Bahn" },
      { src: `${IMG}/galerie-park.webp`, alt: "Blick über den Erlebnispark mit Spielgeräten" },
    ],
  },

  booking: {
    heading: "Bleib eine Nacht — oder zwei",
    headingEmphasis: "eine Nacht",
    intro:
      "Sag uns Zeitraum und Personen — Familie Mayrhofer meldet sich persönlich mit der Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote: "€ 15 pro Tag inkl. Entleerung · Strom € 4 pro Tag · geöffnet April bis Oktober",
    highlight: { title: "Eintritt frei", text: "Erlebnispark und Streichelzoo kosten für alle Gäste keinen Eintritt." },
    categories: [
      { id: "stellplatz", label: "Wohnmobil / Wohnwagen", perNight: 15 },
      { id: "zelt", label: "Zelt", perNight: 15 },
    ],
  },

  kontakt: {
    tel: "+43 2823 223",
    telHref: "tel:+432823223",
    mail: "info@minidampfbahn.at",
    facebook: "https://www.facebook.com/minidampf/",
    adresse: "Teichhäuser 47 · 3910 Zwettl · Waldviertel",
    coords: { lat: 48.663374, lng: 15.154138 },
  },

  languages: ["DE"],

  nav: [
    { label: "Stellplatz", href: "#camping", children: [
      { label: "Plätze & Service", href: "#camping" },
      { label: "Preise", href: "#booking" },
    ]},
    { label: "Kinderparadies", href: "#kinder" },
    { label: "Erleben", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Anreise", href: "#anreise" },
  ],
};

export default minidampfbahn;
