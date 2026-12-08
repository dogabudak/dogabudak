import {FC, memo} from 'react';

import {TimelineItem} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItem}> = memo(({item}) => {
  const {title, date, location, content} = item;
  return (
    <div className="reveal relative pb-6 pl-8 last:pb-0">
      {/* Timeline rail and dot */}
      <span className="absolute bottom-0 left-[5px] top-2 w-px bg-gradient-to-b from-orange-400/40 via-white/10 to-white/5" />
      <span className="absolute left-0 top-7 h-[11px] w-[11px] rounded-full bg-orange-400 shadow-[0_0_0_4px_rgba(10,12,23,1),0_0_12px_2px_rgba(251,146,60,0.5)]" />

      <div className="card card-hover p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="flex flex-col gap-y-1">
            <h4 className="font-display text-lg font-semibold text-white sm:text-xl">{title}</h4>
            <span className="text-sm font-medium text-orange-300">{location}</span>
          </div>
          <span className="w-max shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            {date.trim()}
          </span>
        </div>
        <div className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-[15px]">{content}</div>
      </div>
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
