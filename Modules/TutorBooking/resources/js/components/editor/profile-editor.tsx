import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import AvailabilitySection from './availability-section';
import BasicsSection from './basics-section';
import ExperienceSection from './experience-section';
import ReviewSection from './review-section';
import SubjectsSection from './subjects-section';
import TeachingSection from './teaching-section';

const STEPS = [
   { id: 'basics', label: '1. About you' },
   { id: 'teaching', label: '2. Teaching' },
   { id: 'subjects', label: '3. Subjects & rates' },
   { id: 'experience', label: '4. Experience' },
   { id: 'availability', label: '5. Hours' },
   { id: 'review', label: '6. Review' },
];

/**
 * The tutor profile editor, used both for the student application and for an
 * approved tutor's own dashboard. Each tab saves on its own, so nothing is
 * lost if the tutor leaves part way.
 */
const ProfileEditor = () => {
   const { props } = usePage<TutorProfileEditorProps>();
   const { profile, options, status, completeness } = props;
   const currency =
      (
         props as unknown as {
            system?: { fields?: { selling_currency?: string } };
         }
      ).system?.fields?.selling_currency ?? 'USD';
   const [tab, setTab] = useState('basics');
   const locked = status === 'pending' || status === 'suspended';

   const next = (from: string) => () => {
      const index = STEPS.findIndex((step) => step.id === from);

      setTab(STEPS[Math.min(index + 1, STEPS.length - 1)].id);
   };

   return (
      <div className="space-y-4">
         {locked && (
            <p
               role="status"
               className="rounded-md border border-yellow-300 bg-yellow-50 p-3 text-sm text-yellow-900"
            >
               {status === 'pending'
                  ? 'Your profile is waiting for review, so it is read-only for now.'
                  : 'Your profile is suspended.'}
            </p>
         )}

         <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="flex h-auto flex-wrap justify-start">
               {STEPS.map((step) => (
                  <TabsTrigger key={step.id} value={step.id}>
                     {step.label}
                  </TabsTrigger>
               ))}
            </TabsList>

            <fieldset disabled={locked} className="mt-4 min-w-0">
               <TabsContent value="basics">
                  <BasicsSection profile={profile} onSaved={next('basics')} />
               </TabsContent>
               <TabsContent value="teaching">
                  <TeachingSection
                     profile={profile}
                     styles={options.teachingStyles}
                     onSaved={next('teaching')}
                  />
               </TabsContent>
               <TabsContent value="subjects">
                  <SubjectsSection
                     profile={profile}
                     options={options}
                     currency={currency}
                     onSaved={next('subjects')}
                  />
               </TabsContent>
               <TabsContent value="experience">
                  <ExperienceSection
                     profile={profile}
                     types={options.credentialTypes}
                     onSaved={next('experience')}
                  />
               </TabsContent>
               <TabsContent value="availability">
                  <AvailabilitySection
                     profile={profile}
                     onSaved={next('availability')}
                  />
               </TabsContent>
            </fieldset>

            <TabsContent value="review">
               <ReviewSection
                  status={status}
                  slug={props.slug}
                  rejectionReason={props.rejectionReason}
                  completeness={completeness}
                  applicationsOpen={props.applicationsOpen}
               />
            </TabsContent>
         </Tabs>
      </div>
   );
};

export default ProfileEditor;
