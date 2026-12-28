export type CareerChapter = {
  id: string;
  title: string;
  summary: string;
};

export type CareerEntry = {
  id: string;
  chapterId: string;
  period: string;
  role: string;
  title: string;
  summary: string;
  detail: string;
  learning: string;
  links?: { label: string; url: string }[];
};

export const chapters: CareerChapter[] = [
  {
    id: 'ch-freelance',
    title: 'フリーランス',
    summary:
      'AIコンサルティング、研修セミナー・定着支援、AIエージェントの企画・導入推進',
  },
  {
    id: 'ch-hakuhodo',
    title: '総合広告代理店',
    summary: '生成AI活用推進、新規事業開発',
  },
  {
    id: 'ch-base',
    title: 'Webマーケティング支援会社',
    summary: '',
  },
  {
    id: 'ch-mta',
    title: '金属・非鉄金属メーカー',
    summary: '',
  },
  {
    id: 'ch-gloling',
    title: 'ITコンサルティング会社',
    summary: '',
  },
];

export const entries: CareerEntry[] = [
  {
    id: 'e-fl-1',
    chapterId: 'ch-freelance',
    period: '2026.09-現在',
    role: 'AIコンサル／1名',
    title: '中小企業のAI導入・AIエージェントの企画・導入推進',
    summary: '中小企業向けのAI導入およびAIエージェントの企画・導入推進を担当。',
    detail: '推進体制・規模：AIコンサル／1名（各種AIツール、MCP）',
    learning: '',
  },
  {
    id: 'e-fl-2',
    chapterId: 'ch-freelance',
    period: '2026.06-09',
    role: 'AIコンサルタント（研修セミナー・定着支援）／1名',
    title: '大手SIer向け生成AI活用・MCP研修セミナー',
    summary: '約170名規模の生成AI活用定着プログラムを設計・実施。',
    detail:
      '推進体制・規模：約170名規模の定着支援\n成果実績：研修を通じ、約170名の生成AI活用定着プログラムを設計・実施。',
    learning: '',
  },
  {
    id: 'e-fl-3',
    chapterId: 'ch-freelance',
    period: '2026.06-06',
    role: 'PL／4名体制',
    title: 'CS向けAIエージェントの企画・導入推進',
    summary: 'CS向けAIエージェントの企画・導入推進をPLとして担当。',
    detail: '推進体制・規模：PL／4名体制（Whisper, OpenAI API, MCP）',
    learning: '',
  },
  {
    id: 'e-fl-4',
    chapterId: 'ch-freelance',
    period: '2024.09-2026.05',
    role: 'AIコンサル／1名',
    title: '中小企業向けRAG導入支援',
    summary:
      'RAG導入により社内業務を月数百時間削減し、年間コスト削減に寄与。',
    detail:
      '推進体制・規模：AIコンサル／1名（miibo, ChatGPT API）\n成果実績：RAG導入により社内業務を月数百時間削減し、年間コスト削減に寄与。',
    learning: '',
  },
  {
    id: 'e-hakuhodo',
    chapterId: 'ch-hakuhodo',
    period: '2023年8月 ～ 2024年8月',
    role: 'プロジェクトリーダー（7名体制）',
    title: '生成AI活用推進・新規事業開発',
    summary:
      'マーケティングDX施策企画、ChatGPT活用・業務支援システム要件整理、LINE公式アカウントを用いたBtoB新規事業PoC推進。',
    detail:
      '担当業務：マーケティングDX施策企画、ChatGPT活用・業務支援システム要件整理、LINE公式アカウントを用いたBtoB新規事業PoC推進。\n成果実績：データ構造化とKPIに基づく検証サイクルの設計・推進。経営課題から逆算したビジネスモデルの確立。',
    learning: '',
  },
  {
    id: 'e-base',
    chapterId: 'ch-base',
    period: '2021年8月 ～ 2023年6月',
    role: 'Webマーケティングコンサルタント',
    title: 'マーケティングDX・動画マーケティング導入',
    summary:
      'MEO・LINE公式アカウントを活用したマーケティングDX、動画マーケティング導入、データ分析に基づく来店・売上向上施策。',
    detail:
      '担当業務：MEO・LINE公式アカウントを活用したマーケティングDX、動画マーケティング導入、データ分析に基づく来店・売上向上施策。',
    learning: '',
  },
  {
    id: 'e-mta',
    chapterId: 'ch-mta',
    period: '2019年6月 ～ 2021年4月',
    role: 'マーケティング戦略責任者',
    title: '新素材の用途探索・新規事業開発',
    summary:
      'MA導入によるリード管理・ナーチャリングを推進し、新規事業を売上構成比80%の主力事業へ成長させることに貢献。',
    detail:
      '担当業務：新素材の用途探索・新規事業開発、MA導入によるリード管理・ナーチャリング。\n成果実績：新規事業を売上構成比80%の主力事業へ成長させることに貢献。',
    learning: '',
  },
  {
    id: 'e-gloling',
    chapterId: 'ch-gloling',
    period: '2016年4月 ～ 2018年9月',
    role: '営業部 リーダー',
    title: '営業DX・新規開拓の推進',
    summary: '営業DXと新規開拓を推進し、1名体制で330社以上の新規開拓を実現。',
    detail:
      '成果実績：営業DXと新規開拓を推進し、1名体制で330社以上の新規開拓を実現。',
    learning: '',
  },
];
