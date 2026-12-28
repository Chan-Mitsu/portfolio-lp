export type Strength = {
  id: string;
  title: string;
  summary: string;
  evidenceIds: string[];
};

export const strengths: Strength[] = [
  {
    id: 's1',
    title: '上流工程から定着支援までの一貫した経験',
    summary:
      '現場課題のヒアリングから要件定義、導入後の定着支援までをワンストップで担える点が強みです。特に総合広告代理店での7名体制のPoCプロジェクトでは、技術とビジネスの橋渡しとして確かな成果を上げました。',
    evidenceIds: ['e-hakuhodo', 'e-fl-4'],
  },
  {
    id: 's2',
    title: '事業成果につながる新規事業開発能力',
    summary:
      'マーケティング戦略責任者として売上構成比80%の事業を立ち上げた経験や、170名規模の研修セミナー・定着支援を成功させた実績から、組織変革とビジネス成長を同時にドライブする推進力には自信があります。',
    evidenceIds: ['e-mta', 'e-fl-2'],
  },
];
