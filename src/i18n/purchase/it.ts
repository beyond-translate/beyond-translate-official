import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Acquista una licenza Beyond Translate',
    description:
      "Acquista una licenza Beyond Translate una tantum con Alipay, WeChat Pay o USDT. Dopo la verifica manuale, la licenza arriva via email e si attiva nell'estensione.",
  },
  closed: {
    kicker: 'Licenza',
    title: 'Non ancora in vendita',
    body: "La licenza non è ancora in vendita. All'apertura delle vendite, questa pagina mostrerà prezzo, metodi di pagamento e modulo d'ordine.",
    feedbackCta: 'Segui il repository di feedback',
    helpCta: 'Leggi la documentazione',
  },
  entry: {
    heroCta: 'Acquista una licenza',
    footerLink: 'Acquista una licenza',
  },
  hero: {
    kicker: 'Licenza',
    title: 'Paghi una volta, la usi per sempre',
    intro:
      'Le funzioni principali sono gratuite; solo Backup/ripristino e Regole per sito richiedono una licenza una tantum.',
  },
  price: {
    oneTime: 'Licenza una tantum, senza rinnovi.',
    cnyLabel: 'CNY',
    usdtLabel: 'USDT',
    note: 'Ispirato alla sequenza di Fibonacci: un prezzo onesto, e se ti piace il progetto, anche un supporto extra è benvenuto, haha~',
  },
  steps: {
    title: 'Come acquistare',
    items: [
      'Scegli un metodo di pagamento e paga il prezzo indicato o quanto ritieni giusto.',
      "Dopo il pagamento, inserisci email, metodo di pagamento e numero di transazione per inviare l'ordine.",
      'Attendi la verifica manuale: cercherò di elaborarla entro {hours} ore e riceverai una notifica via email una volta approvata.',
      "Nelle impostazioni dell'estensione, sotto «Licenza», richiedi il codice di verifica con la tua email e attiva.",
    ],
  },
  payment: {
    title: 'Metodi di pagamento',
    intro:
      "Dopo il pagamento, invia l'ordine manualmente. (Come sviluppatore indipendente non posso integrare una piattaforma di pagamento, quindi si gestisce manualmente.)",
    hint: 'Per USDT scegli la stessa rete del codice QR; i fondi inviati sulla rete sbagliata non possono essere recuperati.',
    zoom: 'Ingrandisci il codice {method}',
    zoomHint: 'Tocca un codice per visualizzarlo da solo, più grande, così il telefono non inquadra quello accanto.',
    scan: {
      alipay: 'Apri Alipay, scegli Scansiona, poi inserisci {amount} manualmente dopo la scansione.',
      wechat: 'Apri WeChat, scegli Scansiona, poi inserisci {amount} manualmente dopo la scansione.',
      'usdt-trc20': "Scansiona con il wallet o copia l'indirizzo, poi invia {amount} sulla rete {network}.",
      'usdt-erc20': "Scansiona con il wallet o copia l'indirizzo, poi invia {amount} sulla rete {network}.",
    },
    close: 'Chiudi',
    copy: 'Copia indirizzo',
    copied: 'Copiato',
    copyFailed: "Copia non riuscita. Seleziona l'indirizzo e copialo manualmente.",
    qrLabel: 'Codice di pagamento {method} per {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT (TRC-20)',
    'usdt-erc20': 'USDT (ERC-20)',
  },
  form: {
    title: "Invia l'ordine",
    intro:
      "All'indirizzo di acquisto arriva l'email con la licenza, e lo stesso indirizzo serve per l'attivazione nell'estensione.",
    open: "Invia l'ordine",
    emailLabel: 'Email di acquisto',
    emailHint: "L'email con la licenza arriverà a questo indirizzo. Fino a 254 caratteri.",
    emailConfirmLabel: "Ripeti l'email di acquisto",
    emailConfirmHint: 'Inseriscila una seconda volta per evitare errori di battitura.',
    methodLegend: 'Metodo di pagamento',
    amountNote:
      "I codici QR di Alipay e WeChat non contengono l'importo. Inserisci {amount} manualmente al momento del pagamento.",
    transactionLabel: 'Numero di transazione',
    transactionHint: 'Usa 6–66 caratteri tra lettere, cifre, trattini bassi o trattini.',
    transactionHints: {
      alipay: "Il numero d'ordine nella ricevuta Alipay.",
      wechat: 'ID transazione nella ricevuta di WeChat Pay.',
      'usdt-trc20': 'Hash della transazione USDT (TxID).',
      'usdt-erc20': 'Hash della transazione USDT (TxID).',
    },
    turnstileLabel: 'Verifica umana',
    turnstileHint: "Completa la verifica prima di inviare l'ordine.",
    turnstileLoading: 'Caricamento della verifica umana…',
    turnstileFailed:
      'Impossibile caricare la verifica umana. Aggiorna la pagina e riprova, oppure ordina via email come descritto di seguito.',
    submit: "Invia l'ordine",
    submitting: 'Invio in corso…',
    requiredEmail: "Inserisci l'email di acquisto.",
    invalidEmail: 'Inserisci un indirizzo email valido (fino a 254 caratteri).',
    emailMismatch: 'I due indirizzi email non corrispondono.',
    requiredMethod: 'Scegli un metodo di pagamento.',
    requiredTransaction: 'Inserisci il numero di transazione.',
    invalidTransaction:
      'Il numero di transazione deve contenere 6–66 caratteri tra lettere, cifre, trattini bassi o trattini.',
    missingToken: 'Completa prima la verifica umana.',
    problemTitle: 'Invio non riuscito',
    supportFallback:
      "Se la verifica umana non si carica, invia la tua email di acquisto, il metodo di pagamento e il numero di transazione a {email} e gestiremo l'ordine manualmente.",
    noScript:
      "Il modulo d'ordine richiede JavaScript. Invia la tua email di acquisto, il metodo di pagamento e il numero di transazione a {email} e gestiremo l'ordine manualmente.",
  },
  success: {
    title: 'Ordine inviato',
    body: "Abbiamo ricevuto l'ordine di {email} e lo stiamo verificando manualmente.",
    emailLabel: "L'email con la licenza sarà inviata a",
    review: 'Di solito la verifica manuale richiede fino a {hours} ore.',
    waitEmail: "Una volta approvato, riceverai l'email di licenza pronta. Non inviare di nuovo lo stesso pagamento.",
    activate: "Poi attiva nella sezione Licenza dell'estensione con la stessa email.",
  },
  already: { title: 'Questo pagamento è già stato inviato' },
  errors: {
    invalidRequest: "Controlla l'email di acquisto e il numero di transazione.",
    originNotAllowed: "La configurazione del sito non è corretta. Contatta l'assistenza.",
    humanCheckFailed: 'La verifica umana non è riuscita. Aggiorna e riprova.',
    notOnSale: "Questa offerta non è più in vendita. Contatta l'assistenza.",
    methodUnavailable: 'Questo metodo di pagamento non è disponibile. Scegline un altro.',
    alreadySubmitted:
      "Questo numero di transazione ha già un ordine approvato. Attiva nell'estensione o contatta l'assistenza.",
    rateLimited: 'Troppe richieste. Riprova più tardi.',
    serverError: 'Il servizio non è disponibile. Riprova più tardi.',
    unavailable: "La rete non è disponibile. Riprova più tardi o contatta l'assistenza.",
    invalidResponse: "Il servizio ha restituito un risultato inatteso. Riprova più tardi o contatta l'assistenza.",
  },
  terms: {
    title: 'Cosa stai acquistando',
    items: [
      "La licenza è legata alla tua email e consente l'attivazione simultanea su un massimo di 5 dispositivi.",
      'La licenza non scade.',
      "Nessun rimborso: prova prima l'estensione e «sponsorizza» solo quando ne sei convinto.",
      "Per problemi di pagamento o attivazione, contatta l'assistenza all'indirizzo {email}.",
    ],
  },
  support: {
    title: 'Serve aiuto?',
    body: "Per problemi di pagamento, ordine o attivazione, scrivi a {email} allegando l'email di acquisto e il numero di transazione.",
  },
};
