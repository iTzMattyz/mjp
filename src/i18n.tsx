import { createContext, useContext, useMemo } from 'react';

export type Lang = 'it' | 'en';

/**
 * Italian is the source of truth. `en` is typed as `typeof it`, so a missing
 * or misspelled key fails `tsc` (and therefore `npm run build`) — that is the
 * whole translation-parity check, no test runner required.
 *
 * Retro chrome strings (POST, SELECT PROJECT, RUN, LANG/STACK/TYPE…) stay in
 * English in both locales on purpose: they are machine output, not copy.
 */
const it = {
  meta: {
    title: 'Mattia Jorgen Prugnoli — Ingegnere Informatico | AI & Computer Vision',
    description:
      'Ingegnere Informatico specializzato in Intelligenza Artificiale e Computer Vision. Sviluppo software, modelli di deep learning e progetti hardware.',
    skip: 'Vai al contenuto',
    navAria: 'Principale',
    langAria: 'Cambia lingua',
  },

  nav: {
    experience: 'Esperienza',
    projects: 'Progetti',
    ai: 'AI & Vision',
    hardware: 'Hardware',
    education: 'Formazione',
    contact: 'Contatti',
    cta: 'Contattami',
    open: 'Apri menu',
    close: 'Chiudi menu',
  },

  hero: {
    status: 'Disponibile per nuovi progetti',
    role: 'Ingegnere Informatico',
    roleAccent: 'AI & Computer Vision',
    blurb:
      'Progetto e addestro modelli di deep learning per il riconoscimento visivo, sviluppo software end-to-end e porto la stessa cura fin dentro l’hardware: dalla riga di codice alla scheda madre.',
    ctaPrimary: 'Lavoriamo insieme',
    ctaSecondary: 'Guarda i progetti',
    stats: [
      { value: '2025', label: 'laurea in Ingegneria Informatica, Siena' },
      { value: '13', label: 'repo pubblici su GitHub' },
      { value: '4', label: 'progetti da provare nel browser' },
    ],
    portraitAlt: 'Ritratto di Mattia Jorgen Prugnoli',
    scrollAria: 'Scorri ai progetti',
  },

  cv: { label: 'Scarica il CV', file: '/cv-mattia-jorgen-prugnoli-it.pdf' },

  experience: {
    title: 'Dove ho imparato quello che so',
    description:
      'Punta uno strumento, o toccalo, per vedere in quali di questi posti l’ho usato davvero.',
    offDuty: 'Fuori dal lavoro: giochi da tavolo, stampa 3D, miniature da dipingere e videogiochi.',
    places: {
      snap4: {
        name: 'SNAP4',
        when: 'da settembre 2025',
        role: 'Software Engineer su Snap4City',
        text: 'Snap4City è una piattaforma open source per le smart city. Lavoro su tutto lo stack: dashboard, API e servizi IoT usati da comuni, partner di ricerca e cittadini.',
      },
      thesis: {
        name: 'La tesi',
        when: 'Siena, luglio 2025',
        role: 'Riconoscere il terreno dentro un recinto',
        text: 'La tesi di laurea all’Università di Siena: usare la segmentazione di immagini per capire, da una foto, qual è il terreno all’interno di una recinzione.',
      },
      own: {
        name: 'Tempo mio',
        when: 'sempre',
        role: 'Progetti miei, tutti pubblici',
        text: 'Giochi 3D multiplayer, un’app Android con widget, uno strumento da riga di comando e una pagina che mostra dove guarda una rete neurale.',
      },
      bench: {
        name: 'Vienna',
        when: 'agosto – ottobre 2021',
        role: 'Tecnico hardware alla Computer Hilfsdienst',
        text: 'Recupero dati da dischi danneggiati, riparazione di computer, stampanti e telefoni, assistenza software.',
      },
    },
  },

  projects: {
    title: 'Codice che potete leggere, non solo promesse',
    description:
      'Ogni progetto è pubblico su GitHub: dal portfolio 3D che si naviga in barca ai giochi multiplayer, fino agli strumenti per chi programma.',
    allRepos: 'Tutti i repository su GitHub',
    play: 'Provalo',
    code: 'Leggi il codice',
    items: {
      boat: {
        title: 'Rotta sul portfolio',
        description:
          'Portfolio giocabile in Three.js: si prende il timone di una barca, si naviga il mare aperto e ogni isola raggiunta racconta una tappa del mio percorso. Scena 3D, controlli e navigazione scritti da zero.',
        type: 'Portfolio 3D giocabile',
      },
      snake: {
        title: 'Il serpente che gioca da solo',
        description:
          'Snake in cui il pilota è un autopilota: l’algoritmo sceglie la rotta verso la mela evitando di chiudersi addosso. Velocità regolabile, commenti a schermo e tipografia retrowave. La partita qui sopra è vera, in diretta.',
        type: 'Game con autopilota',
      },
      piazza: {
        title: 'Piazza',
        description:
          'Compra e costruisci nelle vie di Siena, contro due bot o con gli amici, su un tavolo 3D. Tabellone, regole e carte si cambiano da file di testo, e 289 test controllano che i conti tornino. Il primo avvio può richiedere un minuto.',
        type: 'Gioco multiplayer 3D',
      },
      hex: {
        title: 'Hex Settlers',
        description:
          'Un gioco di insediamenti e scambi, contro due bot o con gli amici, su una plancia 3D animata. Il server applica ogni regola, e chi perde la connessione ritrova il suo posto. Il primo avvio può richiedere un minuto.',
        type: 'Gioco multiplayer 3D',
      },
      gitwhy: {
        title: 'git-why',
        description:
          'git blame dice chi ha toccato una riga. git why dice perché esiste, e se qualcuno ha già provato a cancellarla. Per codice Python.',
        type: 'Tool da riga di comando',
      },
    },
  },

  ai: {
    title: 'Insegno alle macchine a vedere',
    description:
      'Il cuore del mio percorso: portare modelli di visione artificiale dal paper al caso d’uso reale, misurando i risultati invece di dichiararli.',
    demo: {
      hint: 'Passa sulla foto, o toccala, per isolare un oggetto. Poi allarga o stringi la maschera.',
      heroHint: 'Passa sulla foto, o toccala: contorna quello che c’è sotto il punto.',
      me: 'Io (contorno preparato prima)',
      tolerance: 'Tolleranza',
      note: 'La mia tesi era su Segment Anything: un punto in ingresso, una maschera in uscita. Questa è la stessa idea in miniatura, senza rete neurale, e gira nel tuo browser. Prova tutte le tolleranze e sceglie quella in cui la forma cambia meno: la stabilità la misura.',
      aria: 'Demo di segmentazione. Usa le frecce per spostare il punto.',
      alt: 'Times Square: cartelloni luminosi, grattacieli e passanti',
      mask: 'maschera',
      stability: 'stabilità',
      none: 'Nessuna maschera qui: prova un altro punto',
    },
  },

  hardware: {
    title: 'So anche cosa succede sotto il dissipatore',
    description:
      'Ho lavorato in un centro specializzato in riparazione hardware: assemblaggio, diagnosi dei guasti e interventi sui componenti. Una prospettiva che cambia il modo in cui scrivo software.',
    services: {
      build: {
        title: 'Assemblaggio PC',
        text: 'Selezione dei componenti e build su misura in base a budget e carico di lavoro.',
      },
      repair: {
        title: 'Riparazioni',
        text: 'Interventi su computer, laptop e dispositivi elettronici, fino al livello dei componenti.',
      },
      diag: {
        title: 'Diagnostica',
        text: 'Individuazione della causa reale dei guasti, hardware e software, senza sostituzioni al buio.',
      },
      maint: {
        title: 'Manutenzione',
        text: 'Pulizia, aggiornamenti e manutenzione periodica per tenere i sistemi in salute.',
      },
    },
  },

  education: {
    title: 'Nove anni di percorso tecnico, senza scorciatoie',
    description:
      'Dal diploma in informatica alla laurea in ingegneria: una base costruita un livello alla volta.',
    command: 'cat formazione.log',
    linkLabel: 'Scopri il corso di studi',
    entries: {
      unisi: {
        title: 'Ingegneria Informatica e dell’Informazione',
        place: 'Università di Siena',
        period: '2021 – 2025',
        text: 'Laurea in Ingegneria Informatica e dell’Informazione, con specializzazione in algoritmi di Intelligenza Artificiale e sviluppo software. Tesi sulla segmentazione di immagini con Segment Anything.',
        tags: ['Machine Learning', 'Algoritmi', 'Data Science', 'Sviluppo Software', 'Reti'],
      },
      sarrocchi: {
        title: 'Istituto Tecnico — Informatica e Telecomunicazioni',
        place: '“Tito Sarrocchi”, Siena',
        period: '2016 – 2021',
        text: 'Diploma a indirizzo Informatica e Telecomunicazioni: programmazione, gestione di reti e sistemi operativi, con un percorso pratico orientato al mondo tecnologico.',
        tags: ['Java', 'C++', 'HTML/CSS', 'JavaScript', 'Database', 'Reti'],
      },
    },
  },

  contact: {
    title: 'Parliamo del vostro prossimo progetto',
    description:
      'Che si tratti di un modello di computer vision, di un’applicazione da costruire o di una collaborazione: scrivetemi, rispondo sempre.',
    directTitle: 'Canale diretto',
    directBlurb: 'Preferite un altro canale? Questi arrivano dritti a me.',
    location: 'Siena, Italia · disponibile da remoto',
    nameLabel: 'Nome e cognome',
    namePlaceholder: 'Mario Rossi',
    messageLabel: 'Messaggio',
    messagePlaceholder: 'Raccontami del progetto…',
    submit: 'Apri nella tua email',
    subject: 'Dal sito:',
    hint: 'Si apre il tuo programma di posta con il messaggio già scritto. Se non succede nulla, scrivimi a mattia.prugnoli@gmail.com.',
  },

  privacy: {
    aria: 'Privacy',
    counters: ['cookie', 'dati salvati', 'siti esterni contattati'],
    title: 'Nessun banner, perché non c’è nulla da accettare',
    blurb: 'Questi numeri sono contati adesso, nel tuo browser. Il sito non ti traccia.',
    link: 'Leggi l’informativa privacy',
  },

  footer: {
    blurb:
      'Ingegnere Informatico specializzato in Intelligenza Artificiale e Computer Vision. Siena, Italia.',
    rights: 'Tutti i diritti riservati.',
  },
};

const en: typeof it = {
  meta: {
    title: 'Mattia Jorgen Prugnoli — Computer Engineer | AI & Computer Vision',
    description:
      'Computer Engineer specialised in Artificial Intelligence and Computer Vision. Software development, deep learning models and hardware projects.',
    skip: 'Skip to content',
    navAria: 'Main',
    langAria: 'Change language',
  },

  nav: {
    experience: 'Experience',
    projects: 'Projects',
    ai: 'AI & Vision',
    hardware: 'Hardware',
    education: 'Education',
    contact: 'Contact',
    cta: 'Get in touch',
    open: 'Open menu',
    close: 'Close menu',
  },

  hero: {
    status: 'Available for new projects',
    role: 'Computer Engineer',
    roleAccent: 'AI & Computer Vision',
    blurb:
      'I design and train deep learning models for visual recognition, build software end to end, and carry the same care all the way down into the hardware: from the line of code to the motherboard.',
    ctaPrimary: 'Let’s work together',
    ctaSecondary: 'See the projects',
    stats: [
      { value: '2025', label: 'BSc in Computer Engineering, Siena' },
      { value: '13', label: 'public repos on GitHub' },
      { value: '4', label: 'projects to try in your browser' },
    ],
    portraitAlt: 'Portrait of Mattia Jorgen Prugnoli',
    scrollAria: 'Scroll to the projects',
  },

  cv: { label: 'CV in Italian', file: '/cv-mattia-jorgen-prugnoli-it.pdf' },

  experience: {
    title: 'Where I learned what I know',
    description: 'Point at a tool, or tap it, to see which of these places I really used it in.',
    offDuty: 'Off duty: board games, 3D printing, painting miniatures and video games.',
    places: {
      snap4: {
        name: 'SNAP4',
        when: 'since September 2025',
        role: 'Software Engineer on Snap4City',
        text: 'Snap4City is an open-source smart city platform. I work across the whole stack: dashboards, APIs and IoT services used by municipalities, research partners and citizens.',
      },
      thesis: {
        name: 'My thesis',
        when: 'Siena, July 2025',
        role: 'Recognising the ground inside a fence',
        text: 'My degree thesis at the University of Siena: using image segmentation to work out, from a photo, which part is the ground inside a fence.',
      },
      own: {
        name: 'My own time',
        when: 'always',
        role: 'Personal projects, all public',
        text: 'Multiplayer 3D games, an Android app with a widget, a command-line tool, and a page that shows where a neural network is looking.',
      },
      bench: {
        name: 'Vienna',
        when: 'August – October 2021',
        role: 'Hardware technician at Computer Hilfsdienst',
        text: 'Data recovery from damaged drives, repairs of computers, printers and phones, and software support.',
      },
    },
  },

  projects: {
    title: 'Code you can read, not just claims',
    description:
      'Every project is public on GitHub: from a 3D portfolio you sail through to multiplayer games and tools for developers.',
    allRepos: 'All repositories on GitHub',
    play: 'Try it',
    code: 'Read the code',
    items: {
      boat: {
        title: 'Sail the portfolio',
        description:
          'A playable Three.js portfolio: take the helm of a boat, sail the open sea, and every island you reach tells a milestone of my path. 3D scene, controls and navigation written from scratch.',
        type: 'Playable 3D portfolio',
      },
      snake: {
        title: 'The snake that plays itself',
        description:
          'Snake with an autopilot at the wheel: the algorithm picks its route to the apple while avoiding boxing itself in. Adjustable speed, on-screen commentary and retrowave type. The game above is real, and live.',
        type: 'Autopiloted game',
      },
      piazza: {
        title: 'Piazza',
        description:
          'Buy and build in the streets of Siena, against two bots or with friends, on a 3D table. The board, rules and cards are plain text files you can edit, and 289 tests check that the money adds up. The first load can take a minute.',
        type: '3D multiplayer game',
      },
      hex: {
        title: 'Hex Settlers',
        description:
          'A game of settling and trading, against two bots or with friends, on an animated 3D board. The server enforces every rule, and anyone who drops out gets their seat back. The first load can take a minute.',
        type: '3D multiplayer game',
      },
      gitwhy: {
        title: 'git-why',
        description:
          'git blame tells you who touched a line. git why tells you why it exists, and whether someone already tried deleting it. For Python code.',
        type: 'Command-line tool',
      },
    },
  },

  ai: {
    title: 'I teach machines to see',
    description:
      'The centre of my work: taking computer vision models from the paper to the real use case, measuring results instead of asserting them.',
    demo: {
      hint: 'Move over the photo, or tap it, to pick out an object. Then loosen or tighten the mask.',
      heroHint: 'Move over the photo, or tap it: it outlines whatever is under the point.',
      me: 'Me (outline prepared in advance)',
      tolerance: 'Tolerance',
      note: 'My thesis was on Segment Anything: one point in, one mask out. This is the same idea in miniature, with no neural network, running in your browser. It tries every tolerance and picks the one where the shape changes least, which is what stability measures.',
      aria: 'Segmentation demo. Use the arrow keys to move the point.',
      alt: 'Times Square: lit billboards, skyscrapers and people walking',
      mask: 'mask',
      stability: 'stability',
      none: 'No mask here: try another point',
    },
  },

  hardware: {
    title: 'I also know what happens under the heatsink',
    description:
      'I worked at a specialised hardware repair centre: assembly, fault diagnosis and component-level work. A perspective that changes how I write software.',
    services: {
      build: {
        title: 'PC building',
        text: 'Component selection and custom builds matched to budget and workload.',
      },
      repair: {
        title: 'Repairs',
        text: 'Work on computers, laptops and electronic devices, down to component level.',
      },
      diag: {
        title: 'Diagnostics',
        text: 'Finding the real cause of a fault, hardware or software, without blind part swaps.',
      },
      maint: {
        title: 'Maintenance',
        text: 'Cleaning, upgrades and periodic servicing to keep systems healthy.',
      },
    },
  },

  education: {
    title: 'Nine years of technical training, no shortcuts',
    description:
      'From a technical diploma in IT to an engineering degree: a foundation built one level at a time.',
    command: 'cat education.log',
    linkLabel: 'See the programme',
    entries: {
      unisi: {
        title: 'Computer and Information Engineering',
        place: 'University of Siena',
        period: '2021 – 2025',
        text: 'Bachelor degree in Computer and Information Engineering, specialising in Artificial Intelligence algorithms and software development. Thesis on image segmentation with Segment Anything.',
        tags: [
          'Machine Learning',
          'Algorithms',
          'Data Science',
          'Software Development',
          'Networking',
        ],
      },
      sarrocchi: {
        title: 'Technical Institute — IT & Telecommunications',
        place: '“Tito Sarrocchi”, Siena',
        period: '2016 – 2021',
        text: 'Diploma in IT and Telecommunications: programming, network and operating-system administration, on a hands-on technical track.',
        tags: ['Java', 'C++', 'HTML/CSS', 'JavaScript', 'Databases', 'Networking'],
      },
    },
  },

  contact: {
    title: 'Let’s talk about your next project',
    description:
      'Whether it is a computer vision model, an application to build or a collaboration: write to me, I always reply.',
    directTitle: 'Direct channel',
    directBlurb: 'Rather use another channel? These reach me directly.',
    location: 'Siena, Italy · available remotely',
    nameLabel: 'Full name',
    namePlaceholder: 'Jane Doe',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about the project…',
    submit: 'Open in your email',
    subject: 'From the website:',
    hint: 'Your mail app opens with the message ready to send. If nothing happens, write to me at mattia.prugnoli@gmail.com.',
  },

  privacy: {
    aria: 'Privacy',
    counters: ['cookies', 'saved items', 'outside sites contacted'],
    title: 'No banner, because there is nothing to accept',
    blurb: 'These numbers are being counted right now, in your browser. The site does not track you.',
    link: 'Read the privacy policy',
  },

  footer: {
    blurb:
      'Computer Engineer specialised in Artificial Intelligence and Computer Vision. Siena, Italy.',
    rights: 'All rights reserved.',
  },
};

// eslint-disable-next-line react-refresh/only-export-components
export const DICT = { it, en };

export type Page = 'home' | 'privacy';

/** Every page has one address per language, so search engines can list both. */
// eslint-disable-next-line react-refresh/only-export-components
export const pathFor = (lang: Lang, page: Page) =>
  `${lang === 'en' ? '/en' : ''}${page === 'privacy' ? '/privacy' : ''}/`;

// eslint-disable-next-line react-refresh/only-export-components
export const routeOf = (path: string): { lang: Lang; page: Page } => ({
  lang: /^\/en(\/|$)/.test(path) ? 'en' : 'it',
  page: /\/privacy\/?$/.test(path) ? 'privacy' : 'home',
});

interface LangValue {
  lang: Lang;
  page: Page;
  /** Address of the home page in this language. */
  home: string;
  /** Goes before `#section` links: empty on the home page itself. */
  base: string;
  t: typeof it;
}

const valueFor = (path: string): LangValue => {
  const { lang, page } = routeOf(path);
  const home = pathFor(lang, 'home');
  return { lang, page, home, base: page === 'home' ? '' : home, t: DICT[lang] };
};

const LangContext = createContext<LangValue>(valueFor('/'));

export const LangProvider = ({ path, children }: { path: string; children: React.ReactNode }) => {
  const value = useMemo(() => valueFor(path), [path]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext);
