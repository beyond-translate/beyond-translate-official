import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Beyond-Translate-Lizenz kaufen',
    description:
      'Kaufe eine einmalige Beyond-Translate-Lizenz per Alipay, WeChat Pay oder USDT. Nach manueller Prüfung kommt die Lizenz per E-Mail und wird in der Erweiterung aktiviert.',
  },
  closed: {
    kicker: 'Lizenz',
    title: 'Noch nicht im Verkauf',
    body: 'Die Lizenz ist noch nicht im Verkauf. Sobald der Verkauf startet, erscheinen hier Preis, Zahlungsmethoden und Bestellformular.',
    feedbackCta: 'Dem Feedback-Repository folgen',
    helpCta: 'Hilfedokumentation lesen',
  },
  entry: {
    heroCta: 'Lizenz kaufen',
    footerLink: 'Lizenz kaufen',
  },
  hero: {
    kicker: 'Lizenz',
    title: 'Einmal kaufen, dauerhaft nutzen',
    intro:
      'Die Kernfunktionen sind kostenlos; nur für Backup & Wiederherstellung sowie Website-Regeln ist eine einmalige Lizenz nötig.',
  },
  price: {
    oneTime: 'Einmalige Lizenz ohne Verlängerung.',
    cnyLabel: 'CNY',
    usdtLabel: 'USDT',
    note: 'Inspiriert von der Fibonacci-Folge – ein fairer Preis; wenn dir die Erweiterung gefällt, ist auch eine größere Unterstützung willkommen, haha~',
  },
  steps: {
    title: 'So kaufst du',
    items: [
      'Wähle eine Zahlungsmethode und zahle den angegebenen Preis oder so viel, wie es dir wert ist.',
      'Gib nach der Zahlung deine E-Mail, Zahlungsmethode und Transaktionsnummer ein, um die Bestellung abzuschicken.',
      'Warte auf die manuelle Prüfung – ich bemühe mich, sie innerhalb von {hours} Stunden zu bearbeiten; nach der Freigabe erhältst du eine E-Mail.',
      'Fordere in den Einstellungen der Erweiterung unter „Lizenz“ mit deiner E-Mail einen Bestätigungscode an und aktiviere die Lizenz.',
    ],
  },
  payment: {
    title: 'Zahlungsmethoden',
    intro:
      'Bitte sende die Bestellung nach der Zahlung manuell ab. (Als unabhängiger Entwickler kann ich keine Zahlungsplattform anbinden, daher läuft das manuell.)',
    hint: 'Wähle für USDT dasselbe Netzwerk wie beim QR-Code; über das falsche Netzwerk gesendete Beträge können nicht wiederhergestellt werden.',
    zoom: '{method}-Code vergrößern',
    zoomHint:
      'Klicke auf einen Code, um ihn einzeln und größer anzuzeigen, damit dein Handy nicht den benachbarten Code erfasst.',
    scan: {
      alipay: 'Öffne Alipay, wähle „Scannen“ und gib nach dem Scan {amount} manuell ein.',
      wechat: 'Öffne WeChat, wähle „Scannen“ und gib nach dem Scan {amount} manuell ein.',
      'usdt-trc20': 'Scanne mit deiner Wallet oder kopiere die Adresse und sende dann {amount} im {network}-Netzwerk.',
      'usdt-erc20': 'Scanne mit deiner Wallet oder kopiere die Adresse und sende dann {amount} im {network}-Netzwerk.',
    },
    close: 'Schließen',
    copy: 'Adresse kopieren',
    copied: 'Kopiert',
    copyFailed: 'Kopieren fehlgeschlagen. Markiere die Adresse und kopiere sie manuell.',
    qrLabel: '{method}-Zahlungscode über {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT (TRC-20)',
    'usdt-erc20': 'USDT (ERC-20)',
  },
  form: {
    title: 'Bestellung abschicken',
    intro:
      'Die E-Mail-Adresse aus dem Kauf erhält deine Lizenz-E-Mail und muss auch zur Aktivierung in der Erweiterung verwendet werden.',
    open: 'Bestellung abschicken',
    emailLabel: 'Kauf-E-Mail',
    emailHint: 'Die Lizenz-E-Mail geht an diese Adresse. Bis zu 254 Zeichen.',
    emailConfirmLabel: 'Kauf-E-Mail wiederholen',
    emailConfirmHint: 'Gib sie ein zweites Mal ein, um Tippfehler zu vermeiden.',
    methodLegend: 'Zahlungsmethode',
    amountNote: 'Die QR-Codes von Alipay und WeChat enthalten keinen Betrag. Gib beim Bezahlen {amount} manuell ein.',
    transactionLabel: 'Transaktionsnummer',
    transactionHint: 'Verwende 6–66 Buchstaben, Ziffern, Unterstriche oder Bindestriche.',
    transactionHints: {
      alipay: 'Die Bestellnummer in der Alipay-Abrechnung.',
      wechat: 'Die Transaktions-ID in der WeChat-Pay-Abrechnung.',
      'usdt-trc20': 'Der Transaktions-Hash (TxID) der USDT-Überweisung.',
      'usdt-erc20': 'Der Transaktions-Hash (TxID) der USDT-Überweisung.',
    },
    turnstileLabel: 'Menschliche Überprüfung',
    turnstileHint: 'Schließe die Überprüfung ab, bevor du die Bestellung abschickst.',
    turnstileLoading: 'Menschliche Überprüfung wird geladen…',
    turnstileFailed:
      'Die menschliche Überprüfung konnte nicht geladen werden. Lade die Seite neu und versuche es erneut oder bestelle wie unten beschrieben per E-Mail.',
    submit: 'Bestellung abschicken',
    submitting: 'Wird gesendet…',
    requiredEmail: 'Gib deine Kauf-E-Mail ein.',
    invalidEmail: 'Gib eine gültige E-Mail-Adresse ein (bis zu 254 Zeichen).',
    emailMismatch: 'Die beiden E-Mail-Adressen stimmen nicht überein.',
    requiredMethod: 'Wähle eine Zahlungsmethode.',
    requiredTransaction: 'Gib die Transaktionsnummer ein.',
    invalidTransaction:
      'Die Transaktionsnummer muss aus 6–66 Buchstaben, Ziffern, Unterstrichen oder Bindestrichen bestehen.',
    missingToken: 'Schließe zuerst die menschliche Überprüfung ab.',
    problemTitle: 'Übermittlung fehlgeschlagen',
    supportFallback:
      'Wenn die menschliche Überprüfung nicht geladen werden kann, sende deine Kauf-E-Mail, Zahlungsmethode und Transaktionsnummer an {email}; wir bearbeiten die Bestellung dann manuell.',
    noScript:
      'Das Bestellformular benötigt JavaScript. Sende deine Kauf-E-Mail, Zahlungsmethode und Transaktionsnummer an {email}; wir bearbeiten die Bestellung dann manuell.',
  },
  success: {
    title: 'Bestellung eingegangen',
    body: 'Wir haben die Bestellung für {email} erhalten und prüfen sie manuell.',
    emailLabel: 'Die Lizenz-E-Mail geht an',
    review: 'Die manuelle Prüfung dauert in der Regel bis zu {hours} Stunden.',
    waitEmail: 'Nach der Freigabe erhältst du die E-Mail „Lizenz bereit“. Reiche dieselbe Zahlung nicht erneut ein.',
    activate: 'Aktiviere die Lizenz anschließend im Lizenzbereich der Erweiterung mit derselben E-Mail.',
  },
  already: { title: 'Diese Zahlung wurde bereits eingereicht' },
  errors: {
    invalidRequest: 'Prüfe die Kauf-E-Mail und die Transaktionsnummer.',
    originNotAllowed: 'Die Website-Konfiguration ist fehlerhaft. Wende dich an den Support.',
    humanCheckFailed: 'Die menschliche Überprüfung ist fehlgeschlagen. Lade die Seite neu und versuche es erneut.',
    notOnSale: 'Dieses Angebot ist nicht mehr im Verkauf. Wende dich an den Support.',
    methodUnavailable: 'Diese Zahlungsmethode ist nicht verfügbar. Wähle eine andere.',
    alreadySubmitted:
      'Zu dieser Transaktionsnummer gibt es bereits eine freigegebene Bestellung. Aktiviere die Lizenz in der Erweiterung oder wende dich an den Support.',
    rateLimited: 'Zu viele Anfragen. Versuche es später erneut.',
    serverError: 'Der Dienst ist vorübergehend nicht verfügbar. Versuche es später erneut.',
    unavailable: 'Das Netzwerk ist nicht verfügbar. Versuche es später erneut oder wende dich an den Support.',
    invalidResponse:
      'Der Dienst hat ein unerwartetes Ergebnis zurückgegeben. Versuche es später erneut oder wende dich an den Support.',
  },
  terms: {
    title: 'Was du kaufst',
    items: [
      'Die Lizenz ist an deine E-Mail gebunden und erlaubt bis zu 5 gleichzeitige Geräteaktivierungen.',
      'Die Lizenz läuft nicht ab.',
      'Keine Erstattung – probiere die Erweiterung bitte zuerst aus und „sponsere“ erst, wenn du sicher bist.',
      'Wende dich bei Zahlungs- oder Aktivierungsproblemen an {email}.',
    ],
  },
  support: {
    title: 'Brauchst du Hilfe?',
    body: 'Bei Problemen mit Zahlung, Bestellung oder Aktivierung schreibe eine E-Mail an {email} mit deiner Kauf-E-Mail und der Transaktionsnummer.',
  },
};
