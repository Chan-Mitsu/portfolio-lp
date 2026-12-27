import type { SkillArea, TechnicalSkill } from '../data/skills';
import { useReveal } from '../hooks/useReveal';

type SkillsSectionProps = {
  skillAreas: SkillArea[];
  technicalSkills: TechnicalSkill[];
  certifications: string[];
};

export function SkillsSection({
  skillAreas,
  technicalSkills,
  certifications,
}: SkillsSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const areasReveal = useReveal<HTMLDivElement>();
  const tableReveal = useReveal<HTMLDivElement>();
  const certReveal = useReveal<HTMLDivElement>();

  const hasAreas = skillAreas.length > 0;
  const hasTable = technicalSkills.length > 0;
  const hasCerts = certifications.length > 0;

  if (!hasAreas && !hasTable && !hasCerts) {
    return null;
  }

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-line bg-canvas scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-20 md:px-10 md:py-28">
        <div
          ref={headerReveal.ref}
          className={`reveal-item ${headerReveal.isVisible ? 'is-visible' : ''} mb-14 md:mb-16 max-w-2xl`}
        >
          <h2
            id="skills-heading"
            className="text-2xl md:text-[2rem] font-bold text-ink tracking-[0.02em]"
          >
            スキル・資格
          </h2>
          <p className="mt-4 text-base md:text-[1.0625rem] text-ink-muted leading-[1.8]">
            得意分野と実務で使用している技術、保有資格をまとめています。
          </p>
        </div>

        <div className="space-y-16 md:space-y-20">
          {hasAreas && (
            <div
              ref={areasReveal.ref}
              className={`reveal-item ${areasReveal.isVisible ? 'is-visible' : ''}`}
            >
              <h3 className="mb-8 text-lg md:text-xl font-bold text-ink">
                得意分野・スキル
              </h3>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
                {skillAreas.map((area) => (
                  <div
                    key={area.id}
                    className="border-t border-line-strong pt-5 space-y-2.5"
                  >
                    <h4 className="text-base md:text-lg font-bold text-ink">
                      {area.title}
                    </h4>
                    <p className="text-base text-ink-muted leading-[1.8]">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasTable && (
            <div
              ref={tableReveal.ref}
              className={`reveal-item ${tableReveal.isVisible ? 'is-visible' : ''}`}
            >
              <h3 className="mb-6 text-lg md:text-xl font-bold text-ink">
                PC・テクニカルスキル
              </h3>
              <div className="overflow-x-auto rounded-xl border border-line bg-canvas shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm md:text-base">
                  <thead>
                    <tr className="border-b border-line bg-surface">
                      <th
                        scope="col"
                        className="px-5 py-3.5 font-bold text-ink whitespace-nowrap"
                      >
                        カテゴリ
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 font-bold text-ink whitespace-nowrap"
                      >
                        種別
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 font-bold text-ink whitespace-nowrap"
                      >
                        経験年数
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 font-bold text-ink whitespace-nowrap"
                      >
                        備考
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicalSkills.map((skill, index) => {
                      const prevCategory =
                        index > 0 ? technicalSkills[index - 1].category : null;
                      const showCategory = skill.category !== prevCategory;
                      return (
                        <tr
                          key={skill.id}
                          className="border-t border-line first:border-t-0"
                        >
                          <td className="px-5 py-4 font-bold text-ink whitespace-nowrap align-top">
                            {showCategory ? (
                              skill.category
                            ) : (
                              <span className="sr-only">{skill.category}</span>
                            )}
                          </td>
                          <th
                            scope="row"
                            className="px-5 py-4 font-normal text-ink align-top"
                          >
                            {skill.name}
                          </th>
                          <td className="px-5 py-4 text-ink-muted tabular-nums whitespace-nowrap align-top">
                            {skill.years}
                          </td>
                          <td className="px-5 py-4 text-ink-muted align-top">
                            {skill.note}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {hasCerts && (
            <div
              ref={certReveal.ref}
              className={`reveal-item ${certReveal.isVisible ? 'is-visible' : ''}`}
            >
              <h3 className="mb-6 text-lg md:text-xl font-bold text-ink">
                資格
              </h3>
              <ul className="m-0 list-none divide-y divide-line border-t border-b border-line p-0">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="py-4 text-base text-ink leading-[1.7]"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
