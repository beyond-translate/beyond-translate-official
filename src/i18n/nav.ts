/** Top navigation and screenshot-gallery copy, shared by the header and the home page. */

import { siteLanguage, type SiteLanguage } from './languages';

export interface NavStrings {
  purchase: string;
  screenshots: string;
  alternatives: string;
  help: string;
  menu: string;
  gallery: { kicker: string; heading: string; intro: string; open: string };
}

export const navStrings: Record<SiteLanguage, NavStrings> = {
  en: {
    purchase: 'Buy license',
    screenshots: 'Screenshots',
    alternatives: 'Alternatives',
    help: 'Help center',
    menu: 'Menu',
    gallery: {
      kicker: 'Screenshots',
      heading: 'See Beyond Translate in action',
      intro: 'A look at the options page and the selection translation panel.',
      open: 'Open full size',
    },
  },
  'zh-CN': {
    purchase: '购买许可',
    screenshots: 'Screenshots',
    alternatives: '相似扩展',
    help: '帮助中心',
    menu: '菜单',
    gallery: {
      kicker: 'Screenshots',
      heading: '看看译无界长什么样',
      intro: '设置页与划词翻译面板的实际界面。',
      open: '查看原图',
    },
  },
  'zh-Hant': {
    purchase: '購買許可',
    screenshots: 'Screenshots',
    alternatives: '相似擴充功能',
    help: '說明中心',
    menu: '選單',
    gallery: {
      kicker: 'Screenshots',
      heading: '看看譯無界長什麼樣',
      intro: '設定頁與劃詞翻譯面板的實際介面。',
      open: '查看原圖',
    },
  },
  ja: {
    purchase: 'ライセンス購入',
    screenshots: 'Screenshots',
    alternatives: '類似拡張機能',
    help: 'ヘルプセンター',
    menu: 'メニュー',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate の画面',
      intro: '設定ページと選択翻訳パネルの実際の画面です。',
      open: '原寸で開く',
    },
  },
  ko: {
    purchase: '라이선스 구매',
    screenshots: 'Screenshots',
    alternatives: '유사 확장 프로그램',
    help: '도움말 센터',
    menu: '메뉴',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate 화면',
      intro: '설정 페이지와 선택 번역 패널의 실제 화면입니다.',
      open: '원본 크기로 열기',
    },
  },
  de: {
    purchase: 'Lizenz kaufen',
    screenshots: 'Screenshots',
    alternatives: 'Alternativen',
    help: 'Hilfe-Center',
    menu: 'Menü',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate in Aktion',
      intro: 'Ein Blick auf die Einstellungsseite und das Auswahlübersetzungs-Panel.',
      open: 'In voller Größe öffnen',
    },
  },
  fr: {
    purchase: 'Acheter la licence',
    screenshots: 'Screenshots',
    alternatives: 'Alternatives',
    help: "Centre d'aide",
    menu: 'Menu',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate en images',
      intro: 'Un aperçu de la page des options et du panneau de traduction de la sélection.',
      open: 'Ouvrir en taille réelle',
    },
  },
  it: {
    purchase: 'Acquista licenza',
    screenshots: 'Screenshots',
    alternatives: 'Alternative',
    help: 'Centro assistenza',
    menu: 'Menu',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate in azione',
      intro: 'Uno sguardo alla pagina delle opzioni e al pannello di traduzione della selezione.',
      open: 'Apri a dimensione intera',
    },
  },
  es: {
    purchase: 'Comprar licencia',
    screenshots: 'Screenshots',
    alternatives: 'Alternativas',
    help: 'Centro de ayuda',
    menu: 'Menú',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate en acción',
      intro: 'Un vistazo a la página de opciones y al panel de traducción de la selección.',
      open: 'Abrir a tamaño completo',
    },
  },
  pt: {
    purchase: 'Comprar licença',
    screenshots: 'Screenshots',
    alternatives: 'Alternativas',
    help: 'Central de ajuda',
    menu: 'Menu',
    gallery: {
      kicker: 'Screenshots',
      heading: 'Beyond Translate em ação',
      intro: 'Um olhar sobre a página de opções e o painel de tradução da seleção.',
      open: 'Abrir em tamanho original',
    },
  },
};

export function getNav(lang: string | undefined): NavStrings {
  return navStrings[siteLanguage(lang)];
}
