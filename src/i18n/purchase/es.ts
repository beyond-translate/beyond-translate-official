import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Comprar una licencia de Beyond Translate',
    description:
      'Compra una licencia única de Beyond Translate con Alipay, WeChat Pay o USDT. Tras una revisión manual, la licencia llega por correo y se activa en la extensión.',
  },
  closed: {
    kicker: 'Licencia',
    title: 'Aún no está a la venta',
    body: 'La licencia aún no está a la venta. Cuando se abran las ventas, esta página mostrará el precio, los métodos de pago y el formulario de pedido.',
    feedbackCta: 'Seguir el repositorio de comentarios',
    helpCta: 'Leer la documentación de ayuda',
  },
  entry: {
    heroCta: 'Comprar una licencia',
    footerLink: 'Comprar una licencia',
  },
  hero: {
    kicker: 'Licencia',
    title: 'Compra una vez, úsala para siempre',
    intro:
      'Las funciones principales son gratuitas; solo Copia de seguridad/restauración y Reglas por sitio requieren una licencia única.',
  },
  price: {
    oneTime: 'Licencia de pago único, sin renovaciones.',
    cnyLabel: 'CNY',
    usdtLabel: 'USDT',
    note: 'Inspirado en la sucesión de Fibonacci: un precio razonable, y si te convence, también se agradece un apoyo extra, jaja~',
  },
  steps: {
    title: 'Cómo comprar',
    items: [
      'Elige un método de pago y paga el precio indicado o lo que te parezca justo.',
      'Tras pagar, introduce tu correo, método de pago y número de transacción para enviar el pedido.',
      'Espera la revisión manual: intentaré procesarlo en {hours} horas y recibirás un correo cuando se apruebe.',
      'En los ajustes de la extensión, abre «Licencia», solicita el código de verificación con tu correo y actívala.',
    ],
  },
  payment: {
    title: 'Métodos de pago',
    intro:
      'Después de pagar, envía el pedido manualmente. (Al ser un desarrollador independiente no puedo integrar una pasarela de pago, así que funciona de forma manual.)',
    hint: 'Para USDT, elige la misma red que la del código QR; los fondos enviados por la red equivocada no se pueden recuperar.',
    zoom: 'Ampliar el código de {method}',
    zoomHint: 'Haz clic en un código para verlo ampliado por separado y evitar que tu teléfono capture el de al lado.',
    scan: {
      alipay: 'Abre Alipay, elige Escanear y, tras escanear el código, introduce {amount} manualmente.',
      wechat: 'Abre WeChat, elige Escanear y, tras escanear el código, introduce {amount} manualmente.',
      'usdt-trc20': 'Escanea con tu monedero o copia la dirección y envía {amount} en la red {network}.',
      'usdt-erc20': 'Escanea con tu monedero o copia la dirección y envía {amount} en la red {network}.',
    },
    close: 'Cerrar',
    copy: 'Copiar dirección',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar. Selecciona la dirección y cópiala manualmente.',
    qrLabel: 'Código de pago de {method} por {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT (TRC-20)',
    'usdt-erc20': 'USDT (ERC-20)',
  },
  form: {
    title: 'Enviar el pedido',
    intro: 'El correo de compra recibe el correo de la licencia y también debe usarse para activarla en la extensión.',
    open: 'Enviar pedido',
    emailLabel: 'Correo de compra',
    emailHint: 'El correo de la licencia se envía a esta dirección. Máximo 254 caracteres.',
    emailConfirmLabel: 'Repite el correo de compra',
    emailConfirmHint: 'Introdúcelo una segunda vez para detectar errores tipográficos.',
    methodLegend: 'Método de pago',
    amountNote: 'Los códigos QR de Alipay y WeChat no incluyen importe. Introduce {amount} manualmente al pagar.',
    transactionLabel: 'Número de transacción',
    transactionHint: 'Usa entre 6 y 66 letras, dígitos, guiones bajos o guiones.',
    transactionHints: {
      alipay: 'El número de pedido que aparece en el recibo de Alipay.',
      wechat: 'El número de transacción que aparece en el recibo de WeChat Pay.',
      'usdt-trc20': 'El hash de la transacción (TxID) de la transferencia USDT.',
      'usdt-erc20': 'El hash de la transacción (TxID) de la transferencia USDT.',
    },
    turnstileLabel: 'Verificación humana',
    turnstileHint: 'Completa la verificación antes de enviar el pedido.',
    turnstileLoading: 'Cargando la verificación humana…',
    turnstileFailed:
      'No se pudo cargar la verificación humana. Actualiza la página e inténtalo de nuevo, o realiza el pedido por correo como se explica abajo.',
    submit: 'Enviar pedido',
    submitting: 'Enviando…',
    requiredEmail: 'Introduce tu correo de compra.',
    invalidEmail: 'Introduce una dirección de correo válida (máximo 254 caracteres).',
    emailMismatch: 'Las dos direcciones de correo no coinciden.',
    requiredMethod: 'Elige un método de pago.',
    requiredTransaction: 'Introduce el número de transacción.',
    invalidTransaction: 'El número de transacción debe tener entre 6 y 66 letras, dígitos, guiones bajos o guiones.',
    missingToken: 'Completa antes la verificación humana.',
    problemTitle: 'No se pudo enviar',
    supportFallback:
      'Si la verificación humana no carga, envía tu correo de compra, método de pago y número de transacción a {email} y procesaremos el pedido manualmente.',
    noScript:
      'El formulario de pedido necesita JavaScript. Envía tu correo de compra, método de pago y número de transacción a {email} y procesaremos el pedido manualmente.',
  },
  success: {
    title: 'Pedido enviado',
    body: 'Hemos recibido el pedido de {email} y lo estamos revisando manualmente.',
    emailLabel: 'El correo de la licencia se enviará a',
    review: 'La revisión manual suele tardar hasta {hours} horas.',
    waitEmail: 'Cuando se apruebe, recibirás el correo de licencia lista. No envíes el mismo pago otra vez.',
    activate: 'Después, actívala en la sección Licencia de la extensión con el mismo correo.',
  },
  already: { title: 'Este pago ya se envió' },
  errors: {
    invalidRequest: 'Revisa el correo de compra y el número de transacción.',
    originNotAllowed: 'La configuración del sitio es incorrecta. Contacta con soporte.',
    humanCheckFailed: 'La verificación humana ha fallado. Actualiza la página e inténtalo de nuevo.',
    notOnSale: 'Este producto ya no está a la venta. Contacta con soporte.',
    methodUnavailable: 'Este método de pago no está disponible. Elige otro.',
    alreadySubmitted:
      'Este número de transacción ya cuenta con un pedido aprobado. Activa la licencia en la extensión o contacta con soporte.',
    rateLimited: 'Demasiadas solicitudes. Inténtalo de nuevo más tarde.',
    serverError: 'El servicio no está disponible. Inténtalo de nuevo más tarde.',
    unavailable: 'La red no está disponible. Inténtalo de nuevo más tarde o contacta con soporte.',
    invalidResponse:
      'El servicio devolvió un resultado inesperado. Inténtalo de nuevo más tarde o contacta con soporte.',
  },
  terms: {
    title: 'Qué estás comprando',
    items: [
      'La licencia está vinculada a tu correo y permite hasta 5 activaciones simultáneas de dispositivos.',
      'La licencia no caduca.',
      'No se admiten reembolsos: pruébala primero y «patrocina» solo cuando estés seguro.',
      'Si tienes problemas de pago o activación, contacta con soporte en {email}.',
    ],
  },
  support: {
    title: '¿Necesitas ayuda?',
    body: 'Si tienes problemas con el pago, el pedido o la activación, escribe a {email} e incluye el correo de compra y el número de transacción.',
  },
};
