export interface RelatedProject {
  readonly label: string;
  readonly href: string;
}

export const relatedProjects: readonly RelatedProject[] = [
  { label: 'Bookmark Sync', href: 'https://github.com/xianghongai/browser-bookmark-sync' },
  { label: 'Reuse Tabs', href: 'https://github.com/xianghongai/browser-reuse-tabs' },
  { label: 'Agent Nota \\ Providers', href: 'https://agent-nota.github.io/providers/' },
  { label: 'Agent Nota \\ Agents', href: 'https://agent-nota.github.io/agents/' },
  { label: '鸿爪 Hongzhao', href: 'https://hongzhao.xinlu.ink/' },
  { label: 'TinyTab', href: 'https://tinytab.xinlu.ink/' },
];
