import { EmptyState } from './empty-state';
import { MediaCard } from './media-card';
import type { MediaItem } from './types';

interface Props {
   items: MediaItem[];
   selected: Set<number>;
   onSelect: (id: number) => void;
}

const MediaGrid = ({ items, selected, onSelect }: Props) => {
   if (items.length === 0) {
      return <EmptyState />;
   }

   return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
         {items.map((item) => (
            <MediaCard
               key={item.id}
               item={item}
               isSelected={selected.has(item.id)}
               onSelect={onSelect}
            />
         ))}
      </div>
   );
};

export default MediaGrid;
