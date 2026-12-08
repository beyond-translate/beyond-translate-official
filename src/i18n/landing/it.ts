import type { LandingStrings } from '../landing';

export const landing: LandingStrings = {
  eyebrow: 'Selezione e pagina intera · Regole per sito · Il tuo motore',
  status: 'Disponibile su Chrome, Edge e Firefox.',
  stores: {
    label: 'Installa',
  },
  story: {
    eyebrow: 'Beyond Translate, estensione di traduzione per browser',
    title: 'Leggi tutto il web nella tua lingua.',
    lead: 'Ho usato molte estensioni di traduzione, poche mi convincevano davvero. Alcune fanno pagare come extra il collegamento di un modello. Altre non hanno chiarito fornitori e servizi di modelli, e ti fanno configurare tutto più volte. Altre sono diventate app social o applicazioni enormi. Altre ancora si impongono: design manipolativo, registrazione o accesso obbligatori… Così non mi è rimasto che costruire una nuova estensione: bella, mirata, sicura, economica e gratuita.',
    points: [
      {
        title: 'Collega qualsiasi modello',
        body: 'Alcune estensioni bloccano l’accesso ai modelli dietro un upgrade. Non lo volevo.',
      },
      {
        title: 'Una chiave, molti modelli',
        body: 'Prova più modelli di un fornitore senza reinserire fornitore e credenziali.',
      },
      {
        title: 'Archivio delle traduzioni',
        body: 'Documentazione tecnica, standard e normative cambiano poco. Riaprendole risponde l’archivio delle traduzioni, con molto meno tempo e costi.',
      },
      {
        title: 'Silenziosa, senza invadenza',
        body: 'Niente promozioni, nessuna registrazione o accesso obbligatori. L’interazione non invade la pagina, l’interfaccia è pulita e le impostazioni sono organizzate in livelli logici.',
      },
      {
        title: 'Privacy e sicurezza dei dati al primo posto',
        body: 'Alcune estensioni di traduzione ragionano da « prodotto internet », con funzioni social, e alcune hanno perfino perso dati. Questa l’ho progettata con la sicurezza al primo posto: niente funzioni social, niente tracciamento tramite telemetria, impostazioni e dati sempre cifrati.',
      },
    ],
    free: {
      label: 'Gratis',
      body: 'Traduzione della selezione, traduzione dell’intera pagina (completa, o solo il contenuto principale, senza menu e simili), modelli a tua scelta, quaderno del vocabolario, archivio delle traduzioni… le funzioni principali sono gratuite.',
    },
    paid: {
      label: 'Acquisto una tantum',
      body: 'Solo due funzioni sono a pagamento, a meno del prezzo di un caffè:',
      items: ['Sincronizzare le impostazioni tra dispositivi e browser', 'Regole di sito « ostiche »'],
    },
  },
  kickers: {
    features: 'Funzionalità',
    services: 'Motori',
    privacy: 'Privacy',
    release: 'Disponibile',
    faq: 'FAQ',
  },
  tools: {
    language: 'Lingua',
    theme: 'Cambia tema',
  },
  preview: {
    url: 'fieldnotes.example/essay/bilingual-reading',
    title: 'The Quiet Power of Bilingual Reading',
    byline: 'Field Notes · 6 min read',
    sourceLabel: 'Original · English',
    targetLabel: 'Traduzione · Italiano',
    firstSource:
      'Reading in two languages changes more than the words you see. It slows the pace, keeps the original close, and lets the meaning settle between the lines.',
    firstTranslation:
      "Leggere in due lingue cambia più delle parole che vedi. Rallenta il ritmo, tiene l'originale a portata di mano e lascia che il significato si depositi tra le righe.",
    secondSource:
      'A good translation does not replace the page. It sits beside it, ready to disappear the moment you want the original back.',
    secondTranslation:
      "Una buona traduzione non sostituisce la pagina. Le sta accanto, pronta a sparire nel momento in cui vuoi ritrovare l'originale.",
    selectedSource: 'It slows the pace, keeps the original close, and lets the meaning settle between the lines.',
    selectedTranslation:
      "Rallenta il ritmo, tiene l'originale a portata di mano e lascia che il significato si depositi tra le righe.",
    bubbleLabel: 'Traduci in italiano',
    bilingual: 'Bilingue',
    translationOnly: 'Solo traduzione',
    translated: 'Tradotta',
    selection: 'Selezione',
    translatePage: 'Traduci pagina',
    showOriginal: 'Mostra originale',
  },
  features: {
    heading: 'Oltre la traduzione',
    intro:
      'Privacy, regole per sito e blocco note: è qui che Beyond Translate si distingue di più dalle altre estensioni di traduzione.',
    items: {
      privacy: {
        title: 'Privacy',
        body: 'Le chiavi restano sul tuo dispositivo, i backup sono sempre crittografati, le pagine di origine non vengono mai registrate e il testo va solo al servizio che scegli.',
      },
      rules: {
        title: 'Regole per sito',
        body: 'Ricorda ambito, lingua, prompt e traduzione automatica per ogni sito, con regole integrate per GitHub, Stack Overflow, Wikipedia e altri.',
      },
      memory: {
        title: 'Blocco note e archivio',
        body: 'Le parole e le frasi salvate restano nel blocco note; le traduzioni delle pagine possono essere archiviate e mostrate subito la volta successiva.',
      },
      selection: {
        title: 'Seleziona e traduci',
        body: 'Seleziona il testo e la traduzione compare accanto; per le singole parole vedi anche fonetica, parti del discorso, significati ed esempi.',
      },
      compare: {
        title: 'Confronta i servizi',
        body: 'Inserisci più servizi di traduzione nello slot di selezione e confronta i risultati; salva il blocco che preferisci.',
      },
      engine: {
        title: 'Il tuo motore',
        body: 'Circa 37 provider di modelli preimpostati su quattro protocolli, più Google, Bing e la traduzione automatica cloud.',
      },
    },
    more: "Include anche la sfera flottante, la pre-traduzione, la ricerca rapida e 25 lingue dell'interfaccia.",
  },
  services: {
    heading: 'Il motore lo scegli tu',
    intro: 'Nessun vincolo. Usa gli endpoint gratuiti o porta i tuoi modelli.',
    stats: [
      { value: '≈37', label: 'provider di modelli preimpostati' },
      { value: '≈130', label: 'lingue di destinazione' },
      { value: '25', label: "lingue dell'interfaccia" },
      { value: '4', label: 'protocolli API' },
    ],
    body: 'La traduzione automatica di Google e Bing funziona subito, senza chiave API. Puoi anche collegare i tuoi provider di modelli o le API ufficiali di Google Cloud, Azure, Alibaba Cloud e Volcengine.',
    chips: [
      'OpenAI Chat Completions',
      'Anthropic Messages',
      'Gemini',
      'Google Translate',
      'Bing Translate',
      'Google Cloud Translation',
      'Azure Translator',
      'Alibaba Cloud MT',
      'Volcengine MT',
    ],
  },
  privacy: {
    heading: 'Le tue parole vanno solo dove scegli tu',
    intro:
      "La traduzione deve inviare il testo a un servizio di traduzione. È tutto ciò che l'estensione fa con quel testo: i backup passano obbligatoriamente per AES-256-GCM e il testo in chiaro non è nemmeno un'opzione.",
    items: [
      {
        title: 'Le chiavi restano sul tuo dispositivo',
        body: 'Le chiavi API, le chiavi di accesso cloud e le credenziali di sincronizzazione sono salvate localmente e non sono esposte agli script di contenuto.',
      },
      {
        title: 'I backup devono essere crittografati',
        body: 'Impostazioni, blocco note e archivio delle pagine sono crittografati ciascuno con AES-256-GCM, poi impacchettati in uno zip; la sincronizzazione cloud carica solo quel pacchetto crittografato. La chiave dei dati non lascia mai il tuo dispositivo: se la perdi, nemmeno noi possiamo aprire il file.',
      },
      {
        title: 'Nessun dato di navigazione raccolto',
        body: 'Le pagine di origine non vengono mai registrate, non ci sono analisi in background né pubblicità. Non sappiamo, né ci interessa, cosa leggi.',
      },
    ],
    link: 'Scopri come non ti guardiamo',
  },
  release: {
    heading: 'Installa',
    intro: 'Beyond Translate è disponibile su Chrome, Edge e Firefox.',
    body: "Scegli lo store del tuo browser per installare l'estensione; le istruzioni di installazione e la documentazione di aiuto restano allineate.",
    browsers: ['Chrome', 'Edge', 'Firefox'],
    notes: 'Chromium 111+ · Firefox 136+ · Manifest V3',
    helpCta: 'Sfoglia il centro assistenza',
    feedbackCta: 'Apri il repository di feedback',
  },
  faq: {
    heading: 'Domande frequenti',
    items: [
      {
        question: 'Dove posso installarla?',
        answer:
          "Installala dal Chrome Web Store, da Microsoft Edge Add-ons o da Firefox Add-ons, poi aggiungi l'estensione alla barra degli strumenti.",
      },
      {
        question: 'Serve una chiave API personale?',
        answer:
          "No. Gli endpoint integrati di Google e Bing funzionano senza alcuna configurazione. Aggiungi la tua chiave solo quando vuoi un modello migliore o un'API ufficiale di traduzione automatica.",
      },
      {
        question: 'La traduzione carica i contenuti delle mie pagine?',
        answer:
          'Viene inviato solo il testo da tradurre al servizio che scegli. Le chiavi e le credenziali di sincronizzazione restano sul tuo dispositivo, i backup sono crittografati e nessuna cronologia di navigazione viene raccolta.',
      },
      {
        question: 'Quali browser sono supportati?',
        answer: 'Browser basati su Chromium (Chrome 111+, Edge) e Firefox 136+, su Manifest V3.',
      },
      {
        question: 'Ci sono funzioni a pagamento?',
        answer:
          "La selezione e la traduzione dell'intera pagina sono gratuite. Backup/ripristino e la scrittura delle regole per sito richiedono una licenza una tantum: quando la pagina di acquisto sarà aperta, paga lì, invia il numero di transazione e, dopo la verifica manuale, attivala nell'estensione con l'email di acquisto.",
      },
    ],
  },
  footer: {
    brandName: 'Beyond Translate',
    brandSub: '译无界',
    tagline: 'Leggi tutto il web nella tua lingua.',
    navLabel: 'Piè di pagina',
    groups: [
      {
        title: 'Prodotto',
        links: [
          { label: 'Schermate', href: 'screenshots/' },
          { label: 'Privacy', href: 'help/privacy/' },
          { label: 'Feedback', href: 'https://github.com/beyond-translate/feedback/issues', external: true },
        ],
      },
      {
        title: 'Assistenza',
        links: [
          { label: 'Centro assistenza', href: 'help/' },
          { label: 'Primi passi', href: 'help/getting-started/' },
          { label: 'Traduzione automatica', href: 'help/machine-translation/' },
          { label: 'FAQ', href: 'help/faq/' },
        ],
      },
    ],
    legal: '© 2026 Beyond Translate · 译无界',
  },
};
