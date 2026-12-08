import {FC, memo, PropsWithChildren} from 'react';

const ResumeSection: FC<PropsWithChildren<{title: string}>> = memo(({title, children}) => {
  return (
    <div className="grid grid-cols-1 gap-y-6 py-12 first:pt-0 last:pb-0 md:grid-cols-4 md:gap-x-8">
      <div className="reveal col-span-1">
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 md:sticky md:top-28">
          {title}
        </h3>
      </div>
      <div className="col-span-1 flex flex-col md:col-span-3">{children}</div>
    </div>
  );
});

ResumeSection.displayName = 'ResumeSection';
export default ResumeSection;
