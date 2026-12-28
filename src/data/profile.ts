export type ProfileLink = {
  label?: string;
  url: string;
};

export type Profile = {
  name: string;
  title: string;
  headline: string;
  lead: string;
  summary: string;
  workflowLabel: string;
  workflowNote: string;
  introVideoLabel: string;
  introVideoUrl: string;
  prototypeAppLabel: string;
  prototypeAppDescription: string;
  prototypeAppUrl: string;
  photoUrl: string;
  photoAlt: string;
  link: string | ProfileLink;
  copyright: string;
};

export const profile: Profile = {
  name: '北澤 光弘',
  title: 'AIコンサルタント',
  headline: '企画から導入、定着化までを一貫して推進',
  lead: '営業・マーケティング・事業開発領域で約13年の実務経験。生成AI活用推進からAIエージェントの企画・導入推進、定着支援まで一貫して担っています。',
  summary:
    '営業・マーケティング・事業開発領域で約13年の実務経験を有し、近年は生成AI活用推進およびDXプロジェクトを牽引。総合広告代理店等での経験を通じ、RAGを活用したナレッジ基盤の設計・導入、ChatGPT APIを利用した業務支援の企画・導入など、技術導入から業務プロセス設計、定着化までを一貫して推進。現在はAIコンサルタントとして、MCP等を活用した業務自動化の企画・推進やAIエージェントの企画・導入推進を支援している。',
  workflowLabel: '試作・公開の実証',
  workflowNote:
    'AI駆動開発の実証として、Google AI Studio、Google Antigravity、GitHub、Vercel、Firebaseを使い、企画から公開・自動デプロイまでをAIと組んで回しています。',
  introVideoLabel: 'AIアバター動画で自己紹介',
  introVideoUrl: 'https://youtu.be/kgKMLR8Cnew',
  prototypeAppLabel: '試作アプリ',
  prototypeAppDescription:
    'AI導入チェック ＋ 90日試行プラン。12問で業務・データ・体制・習熟を見て、最初に試す90日の進め方を出す試作アプリです。',
  prototypeAppUrl:
    'https://sites.google.com/realrythem.com/portfolio/full-page-embed',
  photoUrl: '/assets/aistudio/profile_c24bd331.jpg',
  photoAlt: '北澤光弘の宣材写真',
  link: '',
  copyright: '',
};

export function resolveProfileLink(
  link: Profile['link'],
): { label: string; url: string } | null {
  if (typeof link === 'string') {
    const trimmed = link.trim();
    if (!trimmed) {
      return null;
    }
    return { label: '関連リンク', url: trimmed };
  }

  const trimmedUrl = link?.url?.trim() ?? '';
  if (!trimmedUrl) {
    return null;
  }
  const trimmedLabel = link.label?.trim() ?? '';
  return {
    label: trimmedLabel || '関連リンク',
    url: trimmedUrl,
  };
}
