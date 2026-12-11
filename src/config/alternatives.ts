/**
 * Third-party browser translation extensions listed on the alternatives page. Store links were
 * checked in December 2026 and only cover the platforms where each extension is listed; the GitHub
 * link is included when the project has an official repository. The list is not ranked and carries
 * no affiliation. Chinese descriptions are used on the Simplified Chinese page; every other help
 * locale falls back to English, matching the rest of the help center.
 */

import type { StoreId } from './stores';
import { siteLanguage } from '../i18n/languages';

export interface AlternativeText {
  readonly en: string;
  readonly zh: string;
}

export interface Alternative {
  readonly id: string;
  readonly name: string;
  readonly description: AlternativeText;
  /** Only the stores where the extension is actually listed. */
  readonly stores: Partial<Record<StoreId, string>>;
  /** The official project repository, when one exists. */
  readonly github?: string;
}

export const alternatives: readonly Alternative[] = [
  {
    id: 'kiss-translator',
    name: 'KISS Translator (简约翻译)',
    description: {
      en: 'Open-source bilingual page translation with site rules, selection lookup, video subtitles and local or cloud models.',
      zh: '开源的双语网页翻译，支持站点规则、划词查词、视频字幕，并可接入本地或云端模型。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/kiss-translator/bdiifdefkgmcblbcghdlonllpjhhjgof',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/jemckldkclkinpjighnoilpbldbdmmlh',
      firefox: 'https://addons.mozilla.org/firefox/addon/kiss-translator/',
    },
    github: 'https://github.com/fishjar/kiss-translator',
  },
  {
    id: 'immersive-translate',
    name: 'Immersive Translate (沉浸式翻译)',
    description: {
      en: 'Bilingual webpages, PDFs, ebooks, images and video subtitles, with more than 20 translation engines.',
      zh: '网页、PDF、电子书、图片与视频字幕的双语翻译，支持 20 多种翻译引擎。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/immersive-translate-ai-we/bpoadfkcbjbfhfodiogcnhhhpibjhbnh',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/amkbmndfnliijdhojkpoglbnaaahippg',
      firefox: 'https://addons.mozilla.org/firefox/addon/immersive-translate/',
    },
    github: 'https://github.com/immersive-translate/immersive-translate/issues',
  },
  {
    id: 'hcfy',
    name: '划词翻译',
    description: {
      en: 'Selection, screenshot, full-page, PDF and audio/video translation with more than 20 services.',
      zh: '划词、截图、全文、PDF 与音视频翻译，可接入 20 多种翻译服务。',
    },
    stores: {
      chrome:
        'https://chromewebstore.google.com/detail/%E5%88%92%E8%AF%8D%E7%BF%BB%E8%AF%91/ikhdkkncnoglghljlkmcimlnlhkeamad',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/oikmahiipjniocckomdccmplodldodja',
      firefox: 'https://addons.mozilla.org/firefox/addon/hcfy/',
    },
    github: 'https://github.com/hcfyapp/crx-selection-translate/issues',
  },
  {
    id: 'lingocloud',
    name: '彩云小译 LingoCloud',
    description: {
      en: 'Bilingual page translation plus PDF, image, input-box and subtitle translation from Caiyun.',
      zh: '彩云推出的双语网页翻译，并提供 PDF、图片、输入框与字幕翻译。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/lingocloud-ai-translate-w/jmpepeebcbihafjjadogphmbgiffiajh',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/abbgboelhkajgikdbjclaecchkneaoma',
      firefox: 'https://addons.mozilla.org/firefox/addon/caiyunxiaoyi/',
    },
  },
  {
    id: 'huiyi',
    name: '会译',
    description: {
      en: 'Bilingual pages, PDFs, video subtitles and selection translation built on DeepL and DeepSeek.',
      zh: '基于 DeepL 与 DeepSeek 的双语网页、PDF、视频字幕与划词翻译。',
    },
    stores: {
      chrome:
        'https://chromewebstore.google.com/detail/%E4%BC%9A%E8%AF%91%E4%B8%80%E7%AB%99%E5%BC%8F-ai-%E7%BF%BB%E8%AF%91-agent%EF%BD%9C%E5%AF%B9%E7%85%A7%E5%BC%8Fdeep/dgeiaiglmhdhajbpfbmajaajdlfdinpi',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/gphhpjapiajoccfcolkgddobjamoipfm',
      firefox:
        'https://addons.mozilla.org/firefox/addon/%E4%BC%9A%E8%AF%91-%E5%AF%B9%E7%85%A7%E5%BC%8F%E7%BF%BB%E8%AF%91/',
    },
  },
  {
    id: 'newtranx',
    name: '智译网页翻译',
    description: {
      en: 'Automatic page translation, side-by-side reading, selection translation and an AI assistant for summaries and questions.',
      zh: '自动网页翻译、双语对照、划词翻译，并带有可总结页面与对话的 AI 助手。',
    },
    stores: {
      chrome:
        'https://chromewebstore.google.com/detail/%E6%99%BA%E8%AF%91%E7%BD%91%E9%A1%B5%E7%BF%BB%E8%AF%91-%E8%87%AA%E5%8A%A8%E7%BF%BB%E8%AF%91%E3%80%81%E5%8F%8C%E8%AF%AD%E5%AF%B9%E7%85%A7%E3%80%81ai%E5%AF%B9%E8%AF%9D/baganeegkidlaebaigikopklmhkdkkbk',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/eejfecdbpopckihnmmcncghifajgcegh',
    },
  },
  {
    id: 'youdao',
    name: '有道灵动翻译',
    description: {
      en: "Youdao's bilingual page translation with selection lookup, YouTube subtitles, image OCR and input-box translation.",
      zh: '网易有道的双语网页翻译，支持划词释义、YouTube 字幕、图片识别与输入框翻译。',
    },
    stores: {
      chrome:
        'https://chromewebstore.google.com/detail/%E6%9C%89%E9%81%93%E7%81%B5%E5%8A%A8%E7%BF%BB%E8%AF%91/jlpcnoohcpfgpbalhlggdhjocgnlgafn',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/memhacajcfhmibggbgilihlmiiddeggo',
      firefox: 'https://addons.mozilla.org/firefox/addon/%E6%9C%89%E9%81%93%E7%81%B5%E5%8A%A8%E7%BF%BB%E8%AF%91/',
    },
  },
  {
    id: 'saladict',
    name: 'Saladict (沙拉翻译)',
    description: {
      en: 'Dictionary lookup plus selection, immersive page, AI, image and PDF translation.',
      zh: '聚合词典查词，并提供划词、沉浸式网页、AI、图片与 PDF 翻译。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/saladict-online-dictionar/kmmcnncdadfmbjkoloakclhfllocaeap',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/nbjafifpcicckddoajdgbknjlkdjjpel',
    },
    github: 'https://github.com/crimx/ext-saladict',
  },
  {
    id: 'eudic',
    name: '欧路翻译',
    description: {
      en: 'Selection lookup, bilingual pages, PDFs and video subtitles, with vocabulary synced to the Eudic dictionary.',
      zh: '划词查词、双语网页、PDF 与视频字幕，生词可同步到欧路词典。',
    },
    stores: {
      chrome:
        'https://chromewebstore.google.com/detail/%E6%AC%A7%E8%B7%AF%E7%BF%BB%E8%AF%91-%E6%B2%89%E6%B5%B8%E7%BD%91%E9%A1%B5%E5%88%92%E8%AF%8D%E7%BF%BB%E8%AF%91%E5%B7%A5%E5%85%B7/djbfechcnkppbknmlhfcaoifgnicolin',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/eeebhkdldehjoidiochkpdpbeefdkill',
      firefox:
        'https://addons.mozilla.org/firefox/addon/%E6%AC%A7%E8%B7%AF%E7%BF%BB%E8%AF%91-%E7%BD%91%E9%A1%B5%E5%88%92%E8%AF%8D%E7%BF%BB%E8%AF%91%E5%B7%A5%E5%85%B7/',
    },
  },
  {
    id: 'simple-translate',
    name: 'Simple Translate',
    description: {
      en: 'Lightweight open-source translation for selected or typed text, using Google Translate or your own DeepL key.',
      zh: '轻量的开源划词与输入翻译，使用 Google 翻译或自己的 DeepL 密钥。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/simple-translate/ibplnjkanclpjokhdolnendpplpjiace',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/cllnohpbfenopiakdcjmjcbaeapmkcdl',
      firefox: 'https://addons.mozilla.org/firefox/addon/simple-translate/',
    },
    github: 'https://github.com/sienori/simple-translate',
  },
  {
    id: 'trancy',
    name: 'Trancy',
    description: {
      en: 'Dual subtitles on YouTube, Netflix and other video sites, plus AI page and document translation and vocabulary review.',
      zh: '在 YouTube、Netflix 等视频网站显示双语字幕，并提供 AI 网页/文档翻译与生词复习。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/trancy-dual-subtitles-ai/mjdbhokoopacimoekfgkcoogikbfgngb',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/aepdhbcjfkpncgbmlllcaloniioihlma',
      firefox: 'https://addons.mozilla.org/firefox/addon/trancyfordesktop/',
    },
  },
  {
    id: 'read-frog',
    name: 'Read Frog (陪读蛙)',
    description: {
      en: 'Open-source bilingual pages and video subtitles, with saved words turned into spaced-repetition flashcards.',
      zh: '开源的双语网页与视频字幕翻译，收藏的生词会生成间隔复习卡片。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/read-frog-ai-translation/modkelfkcfjpgbfmnbnllalkiogfofhb',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/cbcbomlgikfbdnoaohcjfledcoklcjbo',
      firefox: 'https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator/',
    },
    github: 'https://github.com/mengxi-ream/read-frog',
  },
  {
    id: 'fluentread',
    name: 'FluentRead (流畅阅读)',
    description: {
      en: 'Open-source bilingual pages, selection translation, document translation and YouTube/X subtitles.',
      zh: '开源的双语网页、划词翻译、文档翻译与 YouTube/X 字幕。',
    },
    stores: {
      chrome: 'https://chromewebstore.google.com/detail/fluentread/djnlaiohfaaifbibleebjggkghlmcpcj',
      edge: 'https://microsoftedge.microsoft.com/addons/detail/kakgmllfpjldjhcnkghpplmlbnmcoflp',
      firefox: 'https://addons.mozilla.org/firefox/addon/%E6%B5%81%E7%95%85%E9%98%85%E8%AF%BB/',
    },
    github: 'https://github.com/FluentRead/FluentRead',
  },
];

export const alternativeCopy = {
  storeLabels: {
    chrome: { en: 'Chrome Web Store', zh: 'Chrome 应用商店' },
    edge: { en: 'Microsoft Edge Add-ons', zh: 'Microsoft Edge 加载项' },
    firefox: { en: 'Firefox Add-ons', zh: 'Firefox 附加组件' },
  },
  githubLabel: { en: 'GitHub', zh: 'GitHub' },
  note: {
    en: "Links open each extension's store listing or GitHub repository. Features, pricing and browser availability are set by their developers and can change; check the listing before installing. These are third-party products, and Beyond Translate is not affiliated with them.",
    zh: '链接指向各扩展的应用商店页面或 GitHub 仓库。功能、价格与浏览器支持由各开发者决定，可能随时调整，安装前请以商店页面为准。这些是第三方产品，与「译无界 Beyond Translate」没有关联。',
  },
} as const satisfies {
  storeLabels: Record<StoreId, AlternativeText>;
  githubLabel: AlternativeText;
  note: AlternativeText;
};

/** Chinese copy is written only for Simplified Chinese; other help locales fall back to English. */
export function alternativeText(text: AlternativeText, lang: string | undefined): string {
  return siteLanguage(lang) === 'zh-CN' ? text.zh : text.en;
}
