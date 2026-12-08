/**
 * Home-page screenshots. Files live in `public/screenshots/<folder>/`; Chinese variants share `zh-CN`
 * and every other language uses `en`. Captions exist in Chinese and English only.
 */

import { siteLanguage } from '@/i18n/languages';

export interface Screenshot {
  file: string;
  zh: string;
  en: string;
}

export const screenshots: readonly Screenshot[] = [
  { file: '17-bubble.png', zh: '划词翻译面板', en: 'Selection translation panel' },
  { file: '1-options-general.png', zh: '通用设置', en: 'General settings' },
  { file: '2-options-bubble.png', zh: '划词翻译设置', en: 'Selection translation settings' },
  { file: '3-options-page.png', zh: '整页翻译设置', en: 'Full-page translation settings' },
  { file: '4-options-floating-ball.png', zh: '悬浮球', en: 'Floating ball' },
  { file: '5-options-pretranslate.png', zh: '预翻译', en: 'Pre-translation' },
  { file: '6-options-providers-models.png', zh: '翻译服务：模型', en: 'Translation services: models' },
  { file: '7-options-providers-vendors.png', zh: '翻译服务：模型供应商', en: 'Translation services: vendors' },
  { file: '8-options-providers-vendors-preset.png', zh: '模型供应商预设', en: 'Vendor presets' },
  { file: '9-options-providers-machine.png', zh: '机器翻译服务', en: 'Machine translation services' },
  { file: '10-options-prompts.png', zh: '提示词', en: 'Prompts' },
  { file: '11-options-sites.png', zh: '站点规则', en: 'Site rules' },
  { file: '12-options-notebook.png', zh: '生词本', en: 'Notebook' },
  { file: '13-options-notebook-detail.png', zh: '生词详情', en: 'Notebook entry' },
  { file: '14-options-archive.png', zh: '译文存档', en: 'Translation archive' },
  { file: '15-options-data.png', zh: '数据与备份', en: 'Data and backup' },
  { file: '16-options-about.png', zh: '关于', en: 'About' },
];

export function screenshotFolder(lang: string | undefined): 'zh-CN' | 'en' {
  return siteLanguage(lang).startsWith('zh') ? 'zh-CN' : 'en';
}

export function screenshotCaption(shot: Screenshot, lang: string | undefined): string {
  return screenshotFolder(lang) === 'zh-CN' ? shot.zh : shot.en;
}
