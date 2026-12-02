import { router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toggle } from '@/routes/plugins/core';

const CoreModuleCard = ({ module }: { module: CoreModuleRow }) => {
   const onToggle = (enabled: boolean) => {
      router.put(
         toggle.url({ module: module.name }),
         { enabled },
         { preserveScroll: true },
      );
   };

   return (
      <Card className="p-4 md:p-6">
         <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
               <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold">{module.name}</h2>
                  {module.is_enabled ? (
                     <Badge variant="default">Enabled</Badge>
                  ) : (
                     <Badge variant="outline">Disabled</Badge>
                  )}
               </div>
               {module.description && (
                  <p className="text-sm text-muted-foreground">
                     {module.description}
                  </p>
               )}
               {module.requires.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                     Requires: {module.requires.join(', ')}
                  </p>
               )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
               <Label
                  htmlFor={`toggle-core-${module.name}`}
                  className="sr-only mb-0"
               >
                  {module.is_enabled ? 'Enabled' : 'Disabled'}
               </Label>
               <Switch
                  id={`toggle-core-${module.name}`}
                  checked={module.is_enabled}
                  onCheckedChange={onToggle}
               />
            </div>
         </div>
      </Card>
   );
};

export default CoreModuleCard;
