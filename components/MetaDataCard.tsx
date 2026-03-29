'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const MetaDataCard = () => {
  const { user } = useAuth();

  if (!user) return <p>Loading metadata...</p>;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Account Metadata</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 text-sm text-gray-700">
        <p>
          <strong>Created At:</strong> {new Date(user.created_at).toLocaleString()}
        </p>
        <p>
          <strong>Email Verified At:</strong>{' '}
          {user.confirmed_at ? new Date(user.confirmed_at).toLocaleString() : 'Not Verified'}
        </p>
        <p>
          <strong>Last Sign In:</strong>{' '}
          {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : 'N/A'}
        </p>
      </CardContent>
    </Card>
  );
};

export default MetaDataCard;