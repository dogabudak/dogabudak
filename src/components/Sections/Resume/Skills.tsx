import {FC, memo, PropsWithChildren, useMemo} from 'react';

import {Skill as SkillType, SkillGroup as SkillGroupType} from '../../../data/dataDef';

export const SkillGroup: FC<PropsWithChildren<{skillGroup: SkillGroupType}>> = memo(({skillGroup}) => {
  const {name, skills} = skillGroup;
  return (
    <div className="card card-hover flex h-full flex-col gap-y-4 p-5">
      <span className="font-display text-base font-semibold text-white">{name}</span>
      <div className="flex flex-col gap-y-3">
        {skills.map((skill, index) => (
          <Skill key={`${skill.name}-${index}`} skill={skill} />
        ))}
      </div>
    </div>
  );
});

SkillGroup.displayName = 'SkillGroup';

export const Skill: FC<{skill: SkillType}> = memo(({skill}) => {
  const {name, level, max = 10} = skill;
  const percentage = useMemo(() => Math.round((level / max) * 100), [level, max]);

  return (
    <div className="flex flex-col gap-y-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-slate-200">{name}</span>
        <span className="text-xs tabular-nums text-slate-500">
          {level}/{max}
        </span>
      </div>
      <div
        aria-label={`${name}: ${level} out of ${max}`}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuenow={level}
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
        role="meter">
        <div className="bg-accent-gradient h-full rounded-full" style={{width: `${percentage}%`}} />
      </div>
    </div>
  );
});

Skill.displayName = 'Skill';
