import LandingLayout from '@/layouts/landing';
import type { ReactNode } from 'react';
import ProfileEditor from '../../components/editor/profile-editor';

const Apply = () => (
   <div className="container max-w-4xl py-8">
      <h1 className="text-2xl font-bold">Become a tutor</h1>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">
         Tell us about yourself and when you can teach. Each step saves as you
         go, and our team reviews your profile before it goes live.
      </p>
      <ProfileEditor />
   </div>
);

Apply.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Apply;
