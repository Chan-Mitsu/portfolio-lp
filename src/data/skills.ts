export type SkillArea = {
  id: string;
  title: string;
  description: string;
};

export type TechnicalSkill = {
  id: string;
  category: string;
  name: string;
  years: string;
  note: string;
};

export const skillAreas: SkillArea[] = [
  {
    id: 'ai-dev',
    title: 'AI活用の企画・導入',
    description:
      'ChatGPT API活用システムの企画・導入、RAGを活用したナレッジ検索基盤の設計・導入',
  },
  {
    id: 'data',
    title: 'データ活用',
    description:
      'VOC・FAQ・コールログ等の分析および施策立案、KPI設計・データドリブンな改善サイクルの設計・推進',
  },
  {
    id: 'pm',
    title: 'プロジェクト推進',
    description:
      '営業・マーケティング・IT部門を横断したプロジェクトマネジメントおよびPoC推進',
  },
];

export const technicalSkills: TechnicalSkill[] = [
  {
    id: 'ts-req',
    category: '担当業務',
    name: '要件定義',
    years: '約3年',
    note: 'リーダー経験あり',
  },
  {
    id: 'ts-plan',
    category: '担当業務',
    name: '企画・提案',
    years: '約10年',
    note: '',
  },
  {
    id: 'ts-adoption',
    category: '担当業務',
    name: '定着支援',
    years: '約2年',
    note: '',
  },
  {
    id: 'ts-html',
    category: 'マークアップ',
    name: 'HTML / CSS',
    years: '約3年',
    note: '実務使用に問題なし',
  },
  {
    id: 'ts-genai',
    category: 'ツール',
    name: '生成AI群 (ChatGPT/Claude/Gemini/他)',
    years: '約2~3年',
    note: '要件整理・設計・検証が可能',
  },
  {
    id: 'ts-mcp',
    category: 'ツール',
    name: 'MCP / Google AI Studio',
    years: '約1年',
    note: 'エンジニア連携・実務活用',
  },
  {
    id: 'ts-other',
    category: 'ツール',
    name: 'その他 (Obsidian/Box/Slack)',
    years: '約1~3年',
    note: '',
  },
  {
    id: 'ts-rag',
    category: '技術',
    name: 'RAG設計・導入',
    years: '約2年',
    note: 'サードパーティー活用・設計',
  },
];

export const certifications: string[] = [
  'LINEヤフーマーケティングスキルバッジ',
  'ネットマーケティング検定',
  'Webクリエイター能力認定試験（エキスパート）',
];

export const canDoItems: string[] = [
  '事業企画',
  'サービス企画',
  '要件定義',
  '生成AI活用推進',
  'PoC推進',
  '定着支援',
  'AI駆動開発による試作・公開',
];

export const cannotDoItems: string[] = [
  'Python／React等のコーディング',
  'コードレビュー',
];
