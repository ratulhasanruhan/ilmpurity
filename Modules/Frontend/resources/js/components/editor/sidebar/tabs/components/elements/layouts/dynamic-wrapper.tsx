/* eslint-disable react-hooks/static-components */
import { moduleAvailable } from '@/lib/plugin';
import { usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { useEditor } from '@/frontend/hooks/use-editor';
import DynamicComponentErrorBoundary from '@/frontend/lib/dynamic-component-error-boundary';
import {
   getDynamicComponent,
   getDynamicComponentModule,
} from '@/frontend/lib/dynamic-component-registry';
import ElementWrapper from '../element-wrapper';

interface DynamicWrapperProps {
   element: EditorElement;
}

/**
 * Wrapper component for rendering stateful/functional React components
 * Does NOT serialize children - preserves full React functionality
 */
const DynamicWrapper: React.FC<DynamicWrapperProps> = ({ element }) => {
   const { editor: editorState } = useEditor();
   const { editor } = editorState;
   const { content, className, styles } = element;

   const { props } = usePage<SharedData>();
   const hiddenMarkerRef = useRef<HTMLDivElement>(null);

   const [apiData, setApiData] = useState<any>(null);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState<string | null>(null);

   // Extract content properties
   const componentRef =
      typeof content === 'object' && 'componentRef' in content
         ? content.componentRef
         : undefined;
   const api =
      typeof content === 'object' && 'api' in content ? content.api : undefined;
   const apiMethod =
      typeof content === 'object' && 'apiMethod' in content
         ? content.apiMethod
         : 'GET';

   // On the live site, a section that shows a disabled module's content is
   // hidden entirely, instead of leaving a heading over an empty list.
   const owningModule = getDynamicComponentModule(
      typeof componentRef === 'string' ? componentRef : undefined,
      typeof api === 'string' ? api : undefined,
   );
   const isModuleDisabled =
      editor.liveMode &&
      owningModule !== null &&
      !moduleAvailable(props.pluginStatuses, owningModule);

   useEffect(() => {
      if (isModuleDisabled) {
         // The heading and wrapper markup around this component are generated
         // by the page editor, so the nearest section is hidden from here.
         hiddenMarkerRef.current
            ?.closest('section')
            ?.setAttribute('hidden', '');
      }
   }, [isModuleDisabled]);

   // Fetch API data if api endpoint is provided (works in both edit and live mode)
   useEffect(() => {
      if (!api || isModuleDisabled) {
         return;
      }

      const fetchData = async () => {
         setLoading(true);
         setError(null);

         try {
            const response = await fetch(`${window.location.origin}/${api}`, {
               method: apiMethod,
               headers: {
                  'Content-Type': 'application/json',
               },
            });

            if (!response.ok) {
               throw new Error(`API error: ${response.statusText}`);
            }

            const data = await response.json();
            setApiData(data);
         } catch (err) {
            setError(
               err instanceof Error ? err.message : 'Failed to fetch data',
            );
            console.error('API fetch error:', err);
         } finally {
            setLoading(false);
         }
      };

      fetchData();
   }, [api, apiMethod, editor.liveMode, isModuleDisabled]);

   // Get the component
   const Component = React.useMemo(
      () => (componentRef ? getDynamicComponent(componentRef) : null),
      [componentRef],
   );

   if (isModuleDisabled) {
      return <div ref={hiddenMarkerRef} hidden />;
   }

   // In edit mode: render actual component wrapped in ElementWrapper for selection
   if (!editor.liveMode) {
      if (!Component) {
         // Show placeholder if no component configured
         return (
            <ElementWrapper
               tag="div"
               element={element}
               isContainer={false}
               wrapperClassName="relative"
            >
               <div
                  className={`flex min-h-[100px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-6 ${className || ''}`}
                  style={styles}
               >
                  <div className="text-center">
                     <div className="mb-2 text-sm font-semibold">
                        🎯 Dynamic Wrapper
                     </div>
                     {!componentRef && !api && (
                        <div className="text-xs text-muted-foreground italic">
                           No component configured
                        </div>
                     )}
                     {componentRef && (
                        <div className="text-xs text-destructive">
                           Component "{componentRef}" not found
                        </div>
                     )}
                  </div>
               </div>
            </ElementWrapper>
         );
      }

      // Render actual component in edit mode
      return (
         <ElementWrapper
            tag="div"
            element={element}
            isContainer={false}
            wrapperClassName="relative w-full"
         >
            <div className={className} style={styles}>
               <DynamicComponentErrorBoundary componentRef={componentRef}>
                  {api ? (
                     // API mode in editor - show loading/error/data
                     loading ? (
                        <div className="flex items-center justify-center p-8">
                           <div className="text-muted-foreground">
                              Loading...
                           </div>
                        </div>
                     ) : error ? (
                        <div className="flex items-center justify-center p-8">
                           <div className="text-destructive">
                              Error: {error}
                           </div>
                        </div>
                     ) : (
                        <Component data={apiData} />
                     )
                  ) : (
                     // Static mode - render component without data
                     <Component />
                  )}
               </DynamicComponentErrorBoundary>
            </div>
         </ElementWrapper>
      );
   }

   // In live mode: render the actual component (same logic as edit mode but without ElementWrapper)
   if (!Component) {
      return (
         <div className={className} style={styles}>
            <div className="flex items-center justify-center p-8">
               <div className="text-muted-foreground">
                  {!componentRef
                     ? 'Dynamic wrapper not configured'
                     : `Component "${componentRef}" not found`}
               </div>
            </div>
         </div>
      );
   }

   return (
      <div className={className} style={styles}>
         <DynamicComponentErrorBoundary componentRef={componentRef}>
            {api ? (
               // API mode - show loading/error/data
               loading ? (
                  <div className="flex items-center justify-center p-8">
                     <div className="text-muted-foreground">Loading...</div>
                  </div>
               ) : error ? (
                  <div className="flex items-center justify-center p-8">
                     <div className="text-destructive">Error: {error}</div>
                  </div>
               ) : (
                  <Component data={apiData} />
               )
            ) : (
               // Static mode
               <Component />
            )}
         </DynamicComponentErrorBoundary>
      </div>
   );
};

export default DynamicWrapper;
