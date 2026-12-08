import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Acheter une licence Beyond Translate',
    description:
      'Achetez une licence Beyond Translate à paiement unique par Alipay, WeChat Pay ou USDT. Après un examen manuel, la licence vous parvient par e-mail et s’active dans l’extension.',
  },
  closed: {
    kicker: 'Licence',
    title: 'Pas encore en vente',
    body: 'La licence n’est pas encore en vente. À l’ouverture des ventes, cette page affichera le prix, les moyens de paiement et le formulaire de commande.',
    feedbackCta: 'Suivre le dépôt de retours',
    helpCta: 'Lire la documentation',
  },
  entry: {
    heroCta: 'Acheter une licence',
    footerLink: 'Acheter une licence',
  },
  hero: {
    kicker: 'Licence',
    title: 'Un seul achat, pour toujours',
    intro:
      'Les fonctions essentielles sont gratuites ; seules la sauvegarde/restauration et les règles par site nécessitent une licence unique.',
  },
  price: {
    oneTime: 'Licence à paiement unique, sans renouvellement.',
    cnyLabel: 'CNY',
    usdtLabel: 'USDT',
    note: 'Inspiré de la suite de Fibonacci : un tarif raisonnable, et si le projet vous plaît, un soutien supplémentaire est aussi le bienvenu, haha~',
  },
  steps: {
    title: 'Comment acheter',
    items: [
      'Choisissez un moyen de paiement et réglez le tarif indiqué ou le montant qui vous convient.',
      'Après le paiement, renseignez votre e-mail, le moyen de paiement et le numéro de transaction pour soumettre la commande.',
      'Attendez l’examen manuel : je fais de mon mieux pour traiter sous {hours} heures, puis vous recevrez un e-mail de confirmation.',
      'Dans les paramètres de l’extension, section « Licence », demandez un code de vérification avec votre e-mail et activez.',
    ],
  },
  payment: {
    title: 'Moyens de paiement',
    intro:
      'Après le paiement, merci de soumettre la commande manuellement. (En tant que développeur indépendant, je ne peux pas intégrer de plateforme de paiement, tout passe donc en manuel.)',
    hint: 'Pour USDT, utilisez le même réseau que le QR code ; les fonds envoyés sur un mauvais réseau ne peuvent pas être récupérés.',
    zoom: 'Agrandir le code {method}',
    zoomHint:
      'Cliquez sur un code pour l’afficher seul, en plus grand, afin que votre téléphone ne scanne pas celui d’à côté.',
    scan: {
      alipay: 'Ouvrez Alipay, choisissez Scanner, puis saisissez {amount} manuellement après le scan.',
      wechat: 'Ouvrez WeChat, choisissez Scanner, puis saisissez {amount} manuellement après le scan.',
      'usdt-trc20':
        'Scannez avec votre portefeuille ou copiez l’adresse, puis envoyez {amount} sur le réseau {network}.',
      'usdt-erc20':
        'Scannez avec votre portefeuille ou copiez l’adresse, puis envoyez {amount} sur le réseau {network}.',
    },
    close: 'Fermer',
    copy: 'Copier l’adresse',
    copied: 'Copié',
    copyFailed: 'La copie a échoué. Sélectionnez l’adresse et copiez-la manuellement.',
    qrLabel: 'Code de paiement {method} de {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT (TRC-20)',
    'usdt-erc20': 'USDT (ERC-20)',
  },
  form: {
    title: 'Soumettre la commande',
    intro: 'L’e-mail d’achat reçoit l’e-mail de licence et doit aussi servir à l’activation dans l’extension.',
    open: 'Soumettre la commande',
    emailLabel: 'E-mail d’achat',
    emailHint: 'L’e-mail de licence sera envoyé à cette adresse. 254 caractères maximum.',
    emailConfirmLabel: 'Confirmez l’e-mail d’achat',
    emailConfirmHint: 'Saisissez-le une seconde fois pour éviter les fautes de frappe.',
    methodLegend: 'Moyen de paiement',
    amountNote:
      'Les QR codes Alipay et WeChat ne comportent pas de montant. Saisissez {amount} manuellement au moment de payer.',
    transactionLabel: 'Numéro de transaction',
    transactionHint: 'Utilisez 6 à 66 lettres, chiffres, tirets bas ou traits d’union.',
    transactionHints: {
      alipay: 'Le numéro de commande dans le relevé Alipay.',
      wechat: 'L’identifiant de transaction dans le relevé WeChat Pay.',
      'usdt-trc20': 'Le hash de transaction du virement USDT (TxID).',
      'usdt-erc20': 'Le hash de transaction du virement USDT (TxID).',
    },
    turnstileLabel: 'Vérification humaine',
    turnstileHint: 'Effectuez la vérification avant de soumettre la commande.',
    turnstileLoading: 'Chargement de la vérification humaine…',
    turnstileFailed:
      'La vérification humaine n’a pas pu se charger. Actualisez la page et réessayez, ou commandez par e-mail comme expliqué ci-dessous.',
    submit: 'Soumettre la commande',
    submitting: 'Envoi en cours…',
    requiredEmail: 'Saisissez votre e-mail d’achat.',
    invalidEmail: 'Saisissez une adresse e-mail valide (254 caractères maximum).',
    emailMismatch: 'Les deux adresses e-mail ne correspondent pas.',
    requiredMethod: 'Choisissez un moyen de paiement.',
    requiredTransaction: 'Saisissez le numéro de transaction.',
    invalidTransaction:
      'Le numéro de transaction doit comporter 6 à 66 lettres, chiffres, tirets bas ou traits d’union.',
    missingToken: 'Effectuez d’abord la vérification humaine.',
    problemTitle: 'Échec de l’envoi',
    supportFallback:
      'Si la vérification humaine ne peut pas se charger, envoyez votre e-mail d’achat, le moyen de paiement et le numéro de transaction à {email} ; nous traiterons la commande manuellement.',
    noScript:
      'Le formulaire de commande nécessite JavaScript. Envoyez votre e-mail d’achat, le moyen de paiement et le numéro de transaction à {email} ; nous traiterons la commande manuellement.',
  },
  success: {
    title: 'Commande soumise',
    body: 'Nous avons bien reçu la commande de {email} et l’examinons manuellement.',
    emailLabel: 'L’e-mail de licence sera envoyé à',
    review: 'L’examen manuel prend généralement jusqu’à {hours} heures.',
    waitEmail:
      'Une fois approuvée, vous recevrez l’e-mail confirmant que la licence est prête. Ne soumettez pas à nouveau le même paiement.',
    activate: 'Activez ensuite la licence dans la section Licence de l’extension, avec le même e-mail.',
  },
  already: { title: 'Ce paiement a déjà été soumis' },
  errors: {
    invalidRequest: 'Vérifiez l’e-mail d’achat et le numéro de transaction.',
    originNotAllowed: 'La configuration du site est incorrecte. Contactez l’assistance.',
    humanCheckFailed: 'La vérification humaine a échoué. Actualisez la page et réessayez.',
    notOnSale: 'Cette offre n’est plus en vente. Contactez l’assistance.',
    methodUnavailable: 'Ce moyen de paiement est indisponible. Choisissez-en un autre.',
    alreadySubmitted:
      'Ce numéro de transaction a déjà une commande approuvée. Activez la licence dans l’extension ou contactez l’assistance.',
    rateLimited: 'Trop de requêtes. Réessayez plus tard.',
    serverError: 'Le service est indisponible. Réessayez plus tard.',
    unavailable: 'Le réseau est indisponible. Réessayez plus tard ou contactez l’assistance.',
    invalidResponse: 'Le service a renvoyé un résultat inattendu. Réessayez plus tard ou contactez l’assistance.',
  },
  terms: {
    title: 'Ce que vous achetez',
    items: [
      'La licence est liée à votre e-mail et permet jusqu’à 5 activations simultanées sur des appareils différents.',
      'La licence n’expire pas.',
      'Aucun remboursement : essayez d’abord l’extension et ne « sponsorisez » qu’une fois convaincu.',
      'Contactez l’assistance à {email} pour tout problème de paiement ou d’activation.',
    ],
  },
  support: {
    title: 'Besoin d’aide ?',
    body: 'Pour tout problème de paiement, de commande ou d’activation, écrivez à {email} en joignant l’e-mail d’achat et le numéro de transaction.',
  },
};
