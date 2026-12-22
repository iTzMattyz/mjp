import type { Lang } from './i18n';

interface Policy {
  title: string;
  updated: string;
  intro: string;
  back: string;
  sections: { heading: string; body: string[] }[];
}

/** Keep both languages in step, and update the date when anything here changes. */
export const POLICY: Record<Lang, Policy> = {
  it: {
    title: 'Informativa privacy',
    updated: 'Ultimo aggiornamento: 22 dicembre 2026',
    intro:
      'In breve: questo sito non usa cookie, non fa statistiche, non mostra pubblicità e non ti profila. Qui sotto trovi i pochi dati che vengono comunque trattati, ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR).',
    back: 'Torna al sito',
    sections: [
      {
        heading: 'Titolare del trattamento',
        body: ['Mattia Jorgen Prugnoli, Siena, Italia. Email: mattia.prugnoli@gmail.com.'],
      },
      {
        heading: 'Se visiti il sito',
        body: [
          'Il sito è ospitato da Vercel Inc. (Stati Uniti). Per inviarti le pagine e proteggere il servizio, Vercel tratta dati tecnici come l’indirizzo IP, il tipo di browser e l’ora della richiesta. Io non li uso per identificarti.',
          'Base giuridica: legittimo interesse a far funzionare il sito in sicurezza (art. 6.1.f GDPR). I log sono conservati da Vercel secondo la sua informativa.',
        ],
      },
      {
        heading: 'Se mi scrivi',
        body: [
          'Il modulo dei contatti non invia nulla: apre un messaggio nel tuo programma di posta, e sei tu a spedirlo. Se mi scrivi ricevo il tuo indirizzo, il nome e quello che scegli di raccontarmi, e li uso solo per risponderti. La mia casella è su Gmail, un servizio di Google.',
          'Base giuridica: misure precontrattuali su tua richiesta (art. 6.1.b GDPR) o, negli altri casi, legittimo interesse a rispondere (art. 6.1.f). Cancello i messaggi entro 12 mesi dall’ultimo contatto, salvo che servano per un rapporto di lavoro o per un obbligo di legge.',
          'Scrivermi è facoltativo: senza un indirizzo, però, non posso risponderti.',
        ],
      },
      {
        heading: 'Cookie e dati salvati nel browser',
        body: [
          'Questo sito non imposta cookie e non salva nulla nel tuo browser. I caratteri tipografici sono ospitati qui, quindi non parte nessuna richiesta verso altri servizi. Per questo non c’è un banner da accettare.',
        ],
      },
      {
        heading: 'I giochi collegati',
        body: [
          'Piazza e Hex Settlers sono ospitati da Render Services, Inc. (Stati Uniti), che tratta indirizzo IP e dati tecnici per far funzionare e proteggere il servizio. Il nome che scegli e, in Piazza, i messaggi al tavolo sono visibili agli altri giocatori e restano sul server solo per il tempo della partita e per un periodo limitato dopo: usa pure un soprannome.',
          'I giochi salvano nel tuo browser solo quello che serve a giocare: per esempio il nome, la lingua, le preferenze, il punteggio e il codice per rientrare in partita. Puoi cancellarlo dalle impostazioni del browser.',
        ],
      },
      {
        heading: 'Dati fuori dall’Unione Europea',
        body: [
          'Vercel, Render e Google possono trattare dati negli Stati Uniti. Vercel e Render dichiarano di aderire al Data Privacy Framework UE-USA e di usare le clausole contrattuali standard; Google descrive le proprie garanzie nella sua informativa.',
          'Non vendo i dati e non li comunico ad altri, salvo obblighi di legge.',
        ],
      },
      {
        heading: 'I tuoi diritti',
        body: [
          'Puoi chiedermi di accedere ai tuoi dati, correggerli, cancellarli, limitarne l’uso o riceverne una copia, e puoi opporti ai trattamenti basati sul legittimo interesse (artt. 15-22 GDPR). Basta un’email: rispondo entro un mese.',
          'Se ritieni che i tuoi dati siano trattati in modo scorretto, puoi presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it). Non prendo decisioni automatizzate e non faccio profilazione.',
        ],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 22 December 2026',
    intro:
      'In short: this site uses no cookies, runs no analytics, shows no ads and does not profile you. Below is the little data that is still processed, as required by Art. 13 of Regulation (EU) 2016/679 (GDPR).',
    back: 'Back to the site',
    sections: [
      {
        heading: 'Who is responsible',
        body: ['Mattia Jorgen Prugnoli, Siena, Italy. Email: mattia.prugnoli@gmail.com.'],
      },
      {
        heading: 'When you visit the site',
        body: [
          'The site is hosted by Vercel Inc. (United States). To send you the pages and protect the service, Vercel processes technical data such as your IP address, browser type and the time of the request. I do not use it to identify you.',
          'Legal basis: legitimate interest in running the site securely (Art. 6.1.f GDPR). Vercel keeps the logs according to its own privacy notice.',
        ],
      },
      {
        heading: 'When you write to me',
        body: [
          'The contact form sends nothing: it opens a message in your own mail app, and you are the one who sends it. If you write, I receive your address, your name and whatever you choose to tell me, and I use them only to reply. My mailbox is on Gmail, a Google service.',
          'Legal basis: steps taken at your request before a contract (Art. 6.1.b GDPR) or, otherwise, legitimate interest in replying (Art. 6.1.f). I delete messages within 12 months of our last contact, unless they are needed for work we are doing together or by law.',
          'Writing to me is optional, but I cannot reply without an address.',
        ],
      },
      {
        heading: 'Cookies and data saved in your browser',
        body: [
          'This site sets no cookies and saves nothing in your browser. The fonts are hosted here, so no request goes to other services. That is why there is no banner to accept.',
        ],
      },
      {
        heading: 'The linked games',
        body: [
          'Piazza and Hex Settlers are hosted by Render Services, Inc. (United States), which processes IP addresses and technical data to run and protect the service. The name you pick and, in Piazza, the messages at the table are visible to the other players and stay on the server only for the length of the game and a limited time after it: a nickname is fine.',
          'The games save in your browser only what they need to work: for example your name, language, preferences, score and the code to rejoin a game. You can delete it from your browser settings.',
        ],
      },
      {
        heading: 'Data outside the European Union',
        body: [
          'Vercel, Render and Google may process data in the United States. Vercel and Render state that they comply with the EU-US Data Privacy Framework and use standard contractual clauses; Google describes its safeguards in its own privacy policy.',
          'I do not sell data or share it with anyone else, unless the law requires it.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can ask me for access to your data, to correct it, delete it, limit its use or give you a copy, and you can object to processing based on legitimate interest (Arts. 15-22 GDPR). An email is enough: I reply within one month.',
          'If you think your data is handled wrongly, you can complain to the Italian data protection authority, the Garante per la protezione dei dati personali (garanteprivacy.it). I make no automated decisions and do no profiling.',
        ],
      },
    ],
  },
};
