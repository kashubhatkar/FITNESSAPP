import React from 'react';
import { ProfileV2 } from '../../components/v2/ProfileV2';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../auth/AuthContext';

export default function ProfileAppPage() {
  const { profile, setProfile } = useAppData();
  const { user } = useAuth();

  // Ensure profile name matches auth user name (basic sync for demo)
  React.useEffect(() => {
    if (user?.name && profile.name !== user.name) {
      setProfile((p) => ({ ...p, name: user.name }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.name]);

  return <ProfileV2 profile={profile} setProfile={setProfile} />;
}
