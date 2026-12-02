import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { MediaGroupOption } from './types';

interface Props {
   groups: MediaGroupOption[];
   stats: Record<string, number>;
   activeTab: string;
   onTabChange: (tab: string) => void;
}

const MediaTabs = ({ groups, stats, activeTab, onTabChange }: Props) => {
   const tabs = [
      { key: 'all', label: 'All', count: stats.all ?? 0 },
      ...groups.map((group) => ({
         key: group.value,
         label: group.label,
         count: stats[group.value] ?? 0,
      })),
      { key: 'archived', label: 'Archived', count: stats.archived ?? 0 },
   ];

   return (
      <div className="flex flex-wrap items-center gap-2 border-b pb-3">
         {tabs.map((tab) => (
            <Button
               size="sm"
               type="button"
               key={tab.key}
               onClick={() => onTabChange(tab.key)}
               variant={activeTab === tab.key ? 'default' : 'ghost'}
            >
               {tab.label}
               <span
                  className={cn(
                     'rounded-full px-1.5 pt-0.5 text-xs',
                     activeTab === tab.key
                        ? 'bg-primary-foreground/20'
                        : 'bg-muted',
                  )}
               >
                  {tab.count}
               </span>
            </Button>
         ))}
      </div>
   );
};

export default MediaTabs;
