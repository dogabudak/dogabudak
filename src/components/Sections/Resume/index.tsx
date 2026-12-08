import {FC, memo} from 'react';

import {education, experience, SectionId, skills} from '../../../data/data';
import Section, {SectionHeading} from '../../Layout/Section';
import ResumeSection from './ResumeSection';
import {SkillGroup} from './Skills';
import TimelineItem from './TimelineItem';

const Resume: FC = memo(() => {
  return (
    <Section className="bg-ink-900" sectionId={SectionId.Resume}>
      <SectionHeading eyebrow="02 — Resume" title="Experience & skills" />
      <div className="flex flex-col divide-y divide-white/[0.06]">
        <ResumeSection title="Work">
          {experience.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Education">
          {education.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Skills">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skills.map((skillgroup, index) => (
              <div
                className="reveal sm:last:odd:col-span-2"
                key={`${skillgroup.name}-${index}`}
                style={{transitionDelay: `${index * 60}ms`}}>
                <SkillGroup skillGroup={skillgroup} />
              </div>
            ))}
          </div>
        </ResumeSection>
      </div>
    </Section>
  );
});

Resume.displayName = 'Resume';
export default Resume;
