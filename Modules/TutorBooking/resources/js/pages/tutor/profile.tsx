import Breadcrumbs from '@/components/breadcrumbs';
import DashboardLayout from '@/layouts/dashboard/layout';
import type { ReactNode } from 'react';
import ProfileEditor from '../../components/editor/profile-editor';

const Profile = () => (
   <>
      <Breadcrumbs
         title="Tutor profile"
         breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Tutoring' },
            { title: 'My tutor profile' },
         ]}
         className="mb-4"
      />
      <ProfileEditor />
   </>
);

Profile.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Profile;
