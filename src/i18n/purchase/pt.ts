import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Comprar uma licença do Beyond Translate',
    description:
      'Compre uma licença única do Beyond Translate via Alipay, WeChat Pay ou USDT. Após a revisão manual, a licença chega por e-mail e é ativada na extensão.',
  },
  closed: {
    kicker: 'Licença',
    title: 'Ainda não está à venda',
    body: 'A licença ainda não está à venda. Quando as vendas abrirem, esta página mostrará o preço, as formas de pagamento e o formulário de pedido.',
    feedbackCta: 'Acompanhe o repositório de feedback',
    helpCta: 'Ler a documentação de ajuda',
  },
  entry: {
    heroCta: 'Comprar uma licença',
    footerLink: 'Comprar uma licença',
  },
  hero: {
    kicker: 'Licença',
    title: 'Compre uma vez, use para sempre',
    intro:
      'Os recursos principais são gratuitos; apenas Backup/restauração e Regras por site exigem uma licença única.',
  },
  price: {
    oneTime: 'Licença de compra única, sem renovação.',
    cnyLabel: 'CNY',
    usdtLabel: 'USDT',
    note: 'Inspirado na sequência de Fibonacci — um preço justo, e se você curtir, um apoio extra também é bem-vindo, haha~',
  },
  steps: {
    title: 'Como comprar',
    items: [
      'Escolha uma forma de pagamento e pague o valor indicado ou o quanto achar justo.',
      'Depois de pagar, preencha e-mail, forma de pagamento e número da transação para enviar o pedido.',
      'Aguarde a revisão manual — tento processar em até {hours} horas, e você receberá um e-mail quando for aprovado.',
      'Nas configurações da extensão, em «Licença», peça o código de verificação com seu e-mail e ative.',
    ],
  },
  payment: {
    title: 'Formas de pagamento',
    intro:
      'Após pagar, envie o pedido manualmente. (Como desenvolvedor independente, não consigo integrar uma plataforma de pagamento, então o processo é manual.)',
    hint: 'Para USDT, escolha a mesma rede do código QR; fundos enviados na rede errada não podem ser recuperados.',
    zoom: 'Ampliar o código {method}',
    zoomHint: 'Clique em um código para exibi-lo sozinho e maior, para que seu celular não leia o código ao lado.',
    scan: {
      alipay: 'Abra o Alipay, escolha Escanear e digite {amount} manualmente após a leitura.',
      wechat: 'Abra o WeChat, escolha Escanear e digite {amount} manualmente após a leitura.',
      'usdt-trc20': 'Escaneie com sua carteira ou copie o endereço e envie {amount} na rede {network}.',
      'usdt-erc20': 'Escaneie com sua carteira ou copie o endereço e envie {amount} na rede {network}.',
    },
    close: 'Fechar',
    copy: 'Copiar endereço',
    copied: 'Copiado',
    copyFailed: 'Falha ao copiar. Selecione o endereço e copie manualmente.',
    qrLabel: 'Código de pagamento {method} no valor de {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT (TRC-20)',
    'usdt-erc20': 'USDT (ERC-20)',
  },
  form: {
    title: 'Enviar o pedido',
    intro: 'O e-mail de compra recebe o e-mail da licença e também deve ser usado para ativar na extensão.',
    open: 'Enviar pedido',
    emailLabel: 'E-mail de compra',
    emailHint: 'O e-mail da licença vai para este endereço. Até 254 caracteres.',
    emailConfirmLabel: 'Repita o e-mail de compra',
    emailConfirmHint: 'Digite novamente para evitar erros de digitação.',
    methodLegend: 'Forma de pagamento',
    amountNote: 'Os códigos QR do Alipay e do WeChat não incluem valor. Digite {amount} manualmente ao pagar.',
    transactionLabel: 'Número da transação',
    transactionHint: 'Use de 6 a 66 letras, dígitos, sublinhados ou hífens.',
    transactionHints: {
      alipay: 'O número do pedido no extrato do Alipay.',
      wechat: 'O ID da transação no extrato do WeChat Pay.',
      'usdt-trc20': 'O hash da transação de transferência USDT (TxID).',
      'usdt-erc20': 'O hash da transação de transferência USDT (TxID).',
    },
    turnstileLabel: 'Verificação humana',
    turnstileHint: 'Conclua a verificação antes de enviar.',
    turnstileLoading: 'Carregando a verificação humana…',
    turnstileFailed:
      'Não foi possível carregar a verificação humana. Atualize a página e tente novamente, ou faça o pedido por e-mail conforme descrito abaixo.',
    submit: 'Enviar pedido',
    submitting: 'Enviando…',
    requiredEmail: 'Informe seu e-mail de compra.',
    invalidEmail: 'Informe um endereço de e-mail válido (até 254 caracteres).',
    emailMismatch: 'Os dois endereços de e-mail não coincidem.',
    requiredMethod: 'Escolha uma forma de pagamento.',
    requiredTransaction: 'Informe o número da transação.',
    invalidTransaction: 'O número da transação deve ter de 6 a 66 letras, dígitos, sublinhados ou hífens.',
    missingToken: 'Conclua a verificação humana primeiro.',
    problemTitle: 'Falha no envio',
    supportFallback:
      'Se a verificação humana não carregar, envie seu e-mail de compra, a forma de pagamento e o número da transação para {email} e processaremos o pedido manualmente.',
    noScript:
      'O formulário de pedido precisa de JavaScript. Envie seu e-mail de compra, a forma de pagamento e o número da transação para {email} e processaremos o pedido manualmente.',
  },
  success: {
    title: 'Pedido enviado',
    body: 'Recebemos o pedido de {email} e estamos revisando manualmente.',
    emailLabel: 'O e-mail da licença será enviado para',
    review: 'A revisão manual normalmente leva até {hours} horas.',
    waitEmail:
      'Após a aprovação, você recebe o e-mail avisando que a licença está pronta. Não envie o mesmo pagamento novamente.',
    activate: 'Depois, ative na seção Licença da extensão com o mesmo e-mail.',
  },
  already: { title: 'Este pagamento já foi enviado' },
  errors: {
    invalidRequest: 'Verifique o e-mail de compra e o número da transação.',
    originNotAllowed: 'A configuração do site está incorreta. Entre em contato com o suporte.',
    humanCheckFailed: 'A verificação humana falhou. Atualize a página e tente novamente.',
    notOnSale: 'Esta oferta não está mais à venda. Entre em contato com o suporte.',
    methodUnavailable: 'Esta forma de pagamento não está disponível. Escolha outra.',
    alreadySubmitted:
      'Este número de transação já tem um pedido aprovado. Ative na extensão ou entre em contato com o suporte.',
    rateLimited: 'Muitas solicitações. Tente novamente mais tarde.',
    serverError: 'O serviço está indisponível. Tente novamente mais tarde.',
    unavailable: 'A rede está indisponível. Tente novamente mais tarde ou entre em contato com o suporte.',
    invalidResponse:
      'O serviço retornou um resultado inesperado. Tente novamente mais tarde ou entre em contato com o suporte.',
  },
  terms: {
    title: 'O que você está comprando',
    items: [
      'A licença é vinculada ao seu e-mail e permite até 5 ativações simultâneas de dispositivos.',
      'A licença não expira.',
      'Não há reembolso — experimente primeiro e só «patrocine» quando tiver certeza.',
      'Entre em contato com o suporte em {email} para problemas de pagamento ou ativação.',
    ],
  },
  support: {
    title: 'Precisa de ajuda?',
    body: 'Para problemas de pagamento, pedido ou ativação, envie um e-mail para {email} com o e-mail de compra e o número da transação.',
  },
};
