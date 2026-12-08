import type { PurchaseStrings } from '../purchase';

export const purchase: PurchaseStrings = {
  meta: {
    title: 'Beyond Translate ライセンスを購入',
    description:
      'Beyond Translate ライセンスを一度の購入で。Alipay、WeChat Pay、USDT に対応し、手動審査後にメールでライセンスをお届け、拡張機能で有効化します。',
  },
  closed: {
    kicker: 'ライセンス',
    title: 'まだ販売していません',
    body: 'ライセンスはまだ販売を開始していません。販売開始後、このページに価格、支払い方法、注文フォームが表示されます。',
    feedbackCta: 'フィードバックリポジトリをフォロー',
    helpCta: 'ヘルプドキュメントを見る',
  },
  entry: {
    heroCta: 'ライセンスを購入',
    footerLink: 'ライセンスを購入',
  },
  hero: {
    kicker: 'ライセンス',
    title: '一度の購入で、ずっと使える',
    intro: '主要機能は無料です。「バックアップ・復元」と「サイトルール」のみ買い切りライセンスが必要です。',
  },
  price: {
    oneTime: '買い切りのライセンスです。更新は不要です。',
    cnyLabel: '人民元',
    usdtLabel: 'USDT',
    note: 'フィボナッチ数列を参考にした妥当な価格です。気に入っていただけたら、さらなるご支援も大歓迎です、ははは〜',
  },
  steps: {
    title: '購入の流れ',
    items: [
      '支払い方法を選び、提示価格またはお気持ちの金額をお支払いください。',
      '支払い後、「メールアドレス・支払い方法・取引番号」を入力して注文を送信してください。',
      '手動審査をお待ちください。できるだけ {hours} 時間以内に対応し、承認後にメールでお知らせします。',
      '拡張機能の設定「ライセンス」で同じメールアドレスを使って認証コードを取得し、有効化します。',
    ],
  },
  payment: {
    title: '支払い方法',
    intro:
      'お支払い後、お手数ですが手動で「注文を送信」してください。（個人開発のため決済プラットフォームを導入できず、手動対応となります）',
    hint: 'USDT は QR コードと同じネットワークを選択してください。誤ったネットワークに送金した資金は取り戻せません。',
    zoom: '{method}の QR コードを拡大',
    zoomHint: 'QR コードをクリックすると単独で拡大表示されます。隣のコードを読み取ってしまう心配がありません。',
    scan: {
      alipay: 'Alipay の「スキャン」で QR コードを読み取り、スキャン後に {amount} を手動で入力してください。',
      wechat: 'WeChat の「スキャン」で QR コードを読み取り、スキャン後に {amount} を手動で入力してください。',
      'usdt-trc20':
        'ウォレットで QR コードを読み取るかアドレスをコピーし、{network} ネットワークで {amount} を送金してください。',
      'usdt-erc20':
        'ウォレットで QR コードを読み取るかアドレスをコピーし、{network} ネットワークで {amount} を送金してください。',
    },
    close: '閉じる',
    copy: 'アドレスをコピー',
    copied: 'コピーしました',
    copyFailed: 'コピーに失敗しました。アドレスを選択して手動でコピーしてください。',
    qrLabel: '{method}の QR コード、金額 {amount}',
  },
  paymentMethods: {
    alipay: 'Alipay',
    wechat: 'WeChat Pay',
    'usdt-trc20': 'USDT（TRC-20）',
    'usdt-erc20': 'USDT（ERC-20）',
  },
  form: {
    title: '注文を送信',
    intro: '購入メールアドレスはライセンスメールの受信用です。拡張機能での有効化にも同じメールアドレスが必要です。',
    open: '注文を送信',
    emailLabel: '購入メールアドレス',
    emailHint: 'ライセンスメールはこのアドレスに届きます。最大 254 文字。',
    emailConfirmLabel: '購入メールアドレスを再入力',
    emailConfirmHint: '入力ミスを防ぐため、もう一度入力してください。',
    methodLegend: '支払い方法',
    amountNote: 'Alipay と WeChat の QR コードには金額が含まれません。支払い時に {amount} を手動で入力してください。',
    transactionLabel: '取引番号',
    transactionHint: '取引番号は 6〜66 文字の英数字、アンダースコア、ハイフンです。',
    transactionHints: {
      alipay: 'Alipay の請求明細にある注文番号。',
      wechat: 'WeChat Pay の請求明細にある取引番号。',
      'usdt-trc20': 'USDT 送金のトランザクションハッシュ（TxID）。',
      'usdt-erc20': 'USDT 送金のトランザクションハッシュ（TxID）。',
    },
    turnstileLabel: '人間であることの確認',
    turnstileHint: '確認を完了すると注文を送信できます。',
    turnstileLoading: '確認を読み込み中…',
    turnstileFailed:
      '確認の読み込みに失敗しました。ページを再読み込みして再試行するか、下記の方法でサポートメールから注文してください。',
    submit: '注文を送信',
    submitting: '送信中…',
    requiredEmail: '購入メールアドレスを入力してください。',
    invalidEmail: '有効なメールアドレスを入力してください（最大 254 文字）。',
    emailMismatch: '2 つのメールアドレスが一致しません。',
    requiredMethod: '支払い方法を選択してください。',
    requiredTransaction: '取引番号を入力してください。',
    invalidTransaction: '取引番号は 6〜66 文字の英数字、アンダースコア、ハイフンで入力してください。',
    missingToken: '先に人間であることの確認を完了してください。',
    problemTitle: '送信に失敗しました',
    supportFallback:
      '確認が読み込めない場合は、購入メールアドレス、支払い方法、取引番号を {email} までお送りください。注文は手動で処理します。',
    noScript:
      '注文フォームには JavaScript が必要です。購入メールアドレス、支払い方法、取引番号を {email} までお送りください。注文は手動で処理します。',
  },
  success: {
    title: '注文を送信しました',
    body: '{email} の注文を受け付け、手動審査を進めています。',
    emailLabel: 'ライセンスメールの送信先',
    review: '手動審査は通常 {hours} 時間以内に完了します。',
    waitEmail:
      '承認されると「ライセンスの準備ができました」というメールが届きます。同じ支払いを重複して送信しないでください。',
    activate:
      'メールを受け取ったら、拡張機能のライセンスセクションで同じメールアドレスを使って認証コードを取得し、有効化してください。',
  },
  already: { title: 'この支払いはすでに送信されています' },
  errors: {
    invalidRequest: '購入メールアドレスと取引番号を確認してください。',
    originNotAllowed: 'サイトの設定に誤りがあります。サポートメールまでご連絡ください。',
    humanCheckFailed: '人間であることの確認に失敗しました。再読み込みして再試行してください。',
    notOnSale: 'この商品は販売を終了しました。サポートメールまでご連絡ください。',
    methodUnavailable: 'この支払い方法は現在利用できません。別の方法を選択してください。',
    alreadySubmitted:
      'この取引番号にはすでに承認済みの注文があります。拡張機能で有効化するか、サポートメールまでご連絡ください。',
    rateLimited: 'リクエストが多すぎます。しばらくしてから再試行してください。',
    serverError: 'サービスは一時的に利用できません。しばらくしてから再試行してください。',
    unavailable:
      'ネットワークが一時的に利用できません。しばらくしてから再試行するか、サポートメールまでご連絡ください。',
    invalidResponse:
      'サービスから認識できない応答が返されました。しばらくしてから再試行するか、サポートメールまでご連絡ください。',
  },
  terms: {
    title: '購入にあたって',
    items: [
      'ライセンスはメールアドレスに紐づき、同時に最大 5 台のデバイスで有効化できます。',
      'ライセンスに有効期限はありません。',
      '返金には対応していません。まずはお試しいただき、納得したうえで「ご支援」ください。',
      '支払いや有効化で問題が発生した場合は、サポートメール {email} までご連絡ください。',
    ],
  },
  support: {
    title: 'お困りですか？',
    body: '支払い、注文、有効化で問題が発生した場合は、購入メールアドレスと取引番号を添えて {email} までメールをお送りください。',
  },
};
