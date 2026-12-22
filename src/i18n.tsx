import { createContext, useContext, useEffect, useMemo, useState } from 'react';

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
    skills: 'Competenze',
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
    bootLine: 'POST OK · VISION UNIT READY · 9 REPO',
    status: 'Disponibile per nuovi progetti',
    role: 'Ingegnere Informatico',
    roleAccent: 'AI & Computer Vision',
    blurb:
      'Progetto e addestro modelli di deep learning per il riconoscimento visivo, sviluppo software end-to-end e porto la stessa cura fin dentro l’hardware: dalla riga di codice alla scheda madre.',
    ctaPrimary: 'Lavoriamo insieme',
    ctaSecondary: 'Guarda i progetti',
    stats: [
      { value: '4+', label: 'anni in Ingegneria' },
      { value: '9', label: 'repo pubblici' },
      { value: 'CV', label: 'specializzazione' },
    ],
    badgeTitle: 'Ingegneria Informatica',
    badgeSub: 'Università di Siena · 2021–2025',
    portraitAlt: 'Ritratto di Mattia Jorgen Prugnoli',
    scrollAria: 'Scorri alla sezione competenze',
  },

  skills: {
    eyebrow: 'SYS.SPECS',
    title: 'Dal modello al silicio',
    description:
      'Non un elenco di linguaggi: ogni blocco qui sotto corrisponde a lavoro concreto — tesi, progetti pubblici e mesi passati in officina.',
    groups: {
      languages: {
        title: 'Linguaggi',
        blurb: 'Il nucleo con cui costruisco: sistemi performanti e applicazioni di prodotto.',
        items: ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Kotlin', 'SQL'],
      },
      ai: {
        title: 'AI & Computer Vision',
        blurb: 'Addestramento, fine-tuning e interpretabilità di modelli di visione artificiale.',
        items: ['PyTorch', 'OpenCV', 'Segment Anything', 'Grad-CAM', 'CNN', 'Segmentazione'],
      },
      web: {
        title: 'Web & Mobile',
        blurb: 'Interfacce e backend: dal prototipo al deploy in produzione.',
        items: ['React', 'Node.js', 'Firebase', 'Tailwind CSS', 'HTML/CSS', 'Android'],
      },
      hardware: {
        title: 'Hardware & Sistemi',
        blurb: 'Diagnosi, assemblaggio e riparazione: competenza maturata sul campo.',
        items: ['Assemblaggio PC', 'Diagnostica', 'Saldatura', 'Reti', 'Linux', 'Troubleshooting'],
      },
    },
  },

  projects: {
    eyebrow: 'SELECT PROJECT',
    title: 'Codice che potete leggere, non solo promesse',
    description:
      'Ogni progetto è pubblico su GitHub: dal portfolio 3D che si naviga in barca agli strumenti di explainable AI, fino ai giochi scritti da zero.',
    allRepos: 'Tutti i repository su GitHub',
    run: 'ESEGUI',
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
      monopoly: {
        title: 'Monopoly Online',
        description:
          'Monopoly multigiocatore nel browser, su un tavolo 3D. Tabellone, regole e carte si cambiano da file di testo, e 285 test controllano che i conti tornino. Progetto amatoriale non ufficiale.',
        type: 'Gioco multiplayer 3D',
      },
      catan: {
        title: 'Catan Online',
        description:
          'Il gioco base di Catan per 2-4 giocatori, con plancia 3D animata. Il server applica ogni regola, e chi perde la connessione ritrova il suo posto. Progetto amatoriale non ufficiale.',
        type: 'Gioco multiplayer 3D',
      },
      gitwhy: {
        title: 'git-why',
        description:
          'git blame dice chi ha toccato una riga. git why dice perché esiste, e se qualcuno ha già provato a cancellarla. Per codice Python.',
        type: 'Tool da riga di comando',
      },
      xai: {
        title: 'ExplainMyModel',
        description:
          'Strumento di explainable AI che mostra come una rete neurale convoluzionale “vede” un’immagine, tramite Grad-CAM e mappe di attivazione.',
        type: 'Tool XAI',
      },
      feelings: {
        title: 'FeelingsApp',
        description:
          'Applicazione social in tempo reale per condividere il proprio stato d’animo in lobby condivise. Costruita con React e Firebase.',
        type: 'Web app realtime',
      },
      parallax: {
        title: 'Paralllax',
        description:
          'Escape room sviluppata con il motore Godot: level design, logica degli enigmi e scripting di gioco in GDScript.',
        type: 'Game',
      },
    },
  },

  ai: {
    eyebrow: 'VISION UNIT',
    title: 'Insegno alle macchine a vedere',
    description:
      'Il cuore del mio percorso: portare modelli di visione artificiale dal paper al caso d’uso reale, misurando i risultati invece di dichiararli.',
    demo: {
      hint: 'Passa sulla foto, o toccala, per isolare un oggetto.',
      note: 'La mia tesi era su Segment Anything: un punto in ingresso, una maschera in uscita. Questa è la stessa idea in miniatura, senza rete neurale, e gira nel tuo browser.',
      aria: 'Demo di segmentazione. Usa le frecce per spostare il punto.',
      alt: 'Times Square: cartelloni luminosi, grattacieli e passanti',
      mask: 'maschera',
      stability: 'stabilità',
      none: 'Nessuna maschera qui: prova un altro punto',
    },
    capabilities: {
      vision: {
        title: 'Computer Vision',
        text: 'Segmentazione, rilevamento e classificazione di immagini con architetture allo stato dell’arte.',
      },
      ml: {
        title: 'Machine Learning',
        text: 'Preparazione dataset, training, fine-tuning e valutazione rigorosa delle metriche.',
      },
      nets: {
        title: 'Reti neurali',
        text: 'Progettazione e adattamento di CNN e modelli fondazionali a problemi specifici.',
      },
      xai: {
        title: 'Explainable AI',
        text: 'Grad-CAM e mappe di attivazione per rendere leggibile ciò che il modello ha imparato.',
      },
    },
  },

  hardware: {
    eyebrow: 'THE BENCH',
    title: 'So anche cosa succede sotto il dissipatore',
    description:
      'Ho lavorato in un centro specializzato in riparazione hardware: assemblaggio, diagnosi dei guasti e interventi sui componenti. Una prospettiva che cambia il modo in cui scrivo software.',
    boardCaption: 'Diagnostica a livello di componente',
    tools: 'Multimetro · Stazione saldante',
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
    eyebrow: 'SYSTEM LOG',
    title: 'Nove anni di percorso tecnico, senza scorciatoie',
    description:
      'Dal diploma in informatica alla laurea in ingegneria: una base costruita un livello alla volta.',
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
        tags: ['Programmazione', 'Telecomunicazioni', 'Reti', 'Database'],
      },
    },
  },

  contact: {
    eyebrow: 'UPLINK',
    title: 'Parliamo del vostro prossimo progetto',
    description:
      'Che si tratti di un modello di computer vision, di un’applicazione da costruire o di una collaborazione: scrivetemi, rispondo sempre.',
    directTitle: 'Canale diretto',
    directBlurb: 'Preferite saltare il modulo? Questi canali arrivano dritti a me.',
    location: 'Siena, Italia · disponibile da remoto',
    nameLabel: 'Nome e cognome',
    namePlaceholder: 'Mario Rossi',
    emailLabel: 'Email',
    emailPlaceholder: 'mario@azienda.it',
    messageLabel: 'Messaggio',
    messagePlaceholder: 'Raccontami del progetto…',
    submit: 'Invia messaggio',
    sending: 'Trasmissione in corso…',
    ok: 'Messaggio ricevuto. Ti rispondo al più presto.',
    error:
      'Errore di trasmissione. Riprova, oppure scrivimi direttamente a mattia.prugnoli@gmail.com.',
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
    skills: 'Skills',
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
    bootLine: 'POST OK · VISION UNIT READY · 9 REPOS',
    status: 'Available for new projects',
    role: 'Computer Engineer',
    roleAccent: 'AI & Computer Vision',
    blurb:
      'I design and train deep learning models for visual recognition, build software end to end, and carry the same care all the way down into the hardware: from the line of code to the motherboard.',
    ctaPrimary: 'Let’s work together',
    ctaSecondary: 'See the projects',
    stats: [
      { value: '4+', label: 'years in engineering' },
      { value: '9', label: 'public repos' },
      { value: 'CV', label: 'specialisation' },
    ],
    badgeTitle: 'BSc Computer Engineering',
    badgeSub: 'University of Siena · 2021–2025',
    portraitAlt: 'Portrait of Mattia Jorgen Prugnoli',
    scrollAria: 'Scroll to the skills section',
  },

  skills: {
    eyebrow: 'SYS.SPECS',
    title: 'From the model down to the silicon',
    description:
      'Not a list of languages: every block below maps to real work — a thesis, public projects and months spent at a repair bench.',
    groups: {
      languages: {
        title: 'Languages',
        blurb: 'The core I build with: performant systems and product applications.',
        items: ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Kotlin', 'SQL'],
      },
      ai: {
        title: 'AI & Computer Vision',
        blurb: 'Training, fine-tuning and interpretability of computer vision models.',
        items: ['PyTorch', 'OpenCV', 'Segment Anything', 'Grad-CAM', 'CNN', 'Segmentation'],
      },
      web: {
        title: 'Web & Mobile',
        blurb: 'Interfaces and backends: from prototype to production deploy.',
        items: ['React', 'Node.js', 'Firebase', 'Tailwind CSS', 'HTML/CSS', 'Android'],
      },
      hardware: {
        title: 'Hardware & Systems',
        blurb: 'Diagnosis, assembly and repair: skills earned in the field.',
        items: ['PC building', 'Diagnostics', 'Soldering', 'Networking', 'Linux', 'Troubleshooting'],
      },
    },
  },

  projects: {
    eyebrow: 'SELECT PROJECT',
    title: 'Code you can read, not just claims',
    description:
      'Every project is public on GitHub: from a 3D portfolio you sail through to explainable-AI tooling and games written from scratch.',
    allRepos: 'All repositories on GitHub',
    run: 'RUN',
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
      monopoly: {
        title: 'Monopoly Online',
        description:
          'Multiplayer Monopoly in the browser, on a 3D table. The board, rules and cards are plain text files you can edit, and 285 tests check that the money adds up. Unofficial fan project.',
        type: '3D multiplayer game',
      },
      catan: {
        title: 'Catan Online',
        description:
          'The Catan base game for 2 to 4 players, on an animated 3D board. The server enforces every rule, and anyone who drops out gets their seat back. Unofficial fan project.',
        type: '3D multiplayer game',
      },
      gitwhy: {
        title: 'git-why',
        description:
          'git blame tells you who touched a line. git why tells you why it exists, and whether someone already tried deleting it. For Python code.',
        type: 'Command-line tool',
      },
      xai: {
        title: 'ExplainMyModel',
        description:
          'Explainable-AI tool that shows how a convolutional neural network “sees” an image, through Grad-CAM and activation maps.',
        type: 'XAI tool',
      },
      feelings: {
        title: 'FeelingsApp',
        description:
          'Realtime social app for sharing how you feel inside shared lobbies. Built with React and Firebase.',
        type: 'Realtime web app',
      },
      parallax: {
        title: 'Paralllax',
        description:
          'Escape-room game built in the Godot engine: level design, puzzle logic and gameplay scripting in GDScript.',
        type: 'Game',
      },
    },
  },

  ai: {
    eyebrow: 'VISION UNIT',
    title: 'I teach machines to see',
    description:
      'The centre of my work: taking computer vision models from the paper to the real use case, measuring results instead of asserting them.',
    demo: {
      hint: 'Move over the photo, or tap it, to pick out an object.',
      note: 'My thesis was on Segment Anything: one point in, one mask out. This is the same idea in miniature, with no neural network, running in your browser.',
      aria: 'Segmentation demo. Use the arrow keys to move the point.',
      alt: 'Times Square: lit billboards, skyscrapers and people walking',
      mask: 'mask',
      stability: 'stability',
      none: 'No mask here: try another point',
    },
    capabilities: {
      vision: {
        title: 'Computer Vision',
        text: 'Segmentation, detection and image classification with state-of-the-art architectures.',
      },
      ml: {
        title: 'Machine Learning',
        text: 'Dataset preparation, training, fine-tuning and rigorous metric evaluation.',
      },
      nets: {
        title: 'Neural networks',
        text: 'Designing and adapting CNNs and foundation models to specific problems.',
      },
      xai: {
        title: 'Explainable AI',
        text: 'Grad-CAM and activation maps to make what the model learned legible.',
      },
    },
  },

  hardware: {
    eyebrow: 'THE BENCH',
    title: 'I also know what happens under the heatsink',
    description:
      'I worked at a specialised hardware repair centre: assembly, fault diagnosis and component-level work. A perspective that changes how I write software.',
    boardCaption: 'Component-level diagnostics',
    tools: 'Multimeter · Soldering station',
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
    eyebrow: 'SYSTEM LOG',
    title: 'Nine years of technical training, no shortcuts',
    description:
      'From a technical diploma in IT to an engineering degree: a foundation built one level at a time.',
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
        tags: ['Programming', 'Telecommunications', 'Networking', 'Databases'],
      },
    },
  },

  contact: {
    eyebrow: 'UPLINK',
    title: 'Let’s talk about your next project',
    description:
      'Whether it is a computer vision model, an application to build or a collaboration: write to me, I always reply.',
    directTitle: 'Direct channel',
    directBlurb: 'Rather skip the form? These channels reach me directly.',
    location: 'Siena, Italy · available remotely',
    nameLabel: 'Full name',
    namePlaceholder: 'Jane Doe',
    emailLabel: 'Email',
    emailPlaceholder: 'jane@company.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about the project…',
    submit: 'Send message',
    sending: 'Transmitting…',
    ok: 'Message received. I will get back to you shortly.',
    error: 'Transmission failed. Try again, or write to me at mattia.prugnoli@gmail.com.',
  },

  footer: {
    blurb:
      'Computer Engineer specialised in Artificial Intelligence and Computer Vision. Siena, Italy.',
    rights: 'All rights reserved.',
  },
};

const DICT = { it, en };
const STORAGE_KEY = 'mjp-lang';

interface LangValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: typeof it;
}

const LangContext = createContext<LangValue>({ lang: 'it', setLang: () => {}, t: it });

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    // Italian is the default; only an explicit past choice overrides it.
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'en' || saved === 'it' ? saved : 'it';
    } catch {
      return 'it';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode: the toggle still works for this visit */
    }
    document.documentElement.lang = lang;
    document.title = DICT[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', DICT[lang].meta.description);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: DICT[lang] }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(LangContext);
