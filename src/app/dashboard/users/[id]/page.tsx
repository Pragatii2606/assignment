"use client";

import { useEffect, useState } from 'react';
import { Container, Typography, Button, CircularProgress, Stack } from '@mui/material';
import Link from 'next/link';
import { fetchUser } from '@/lib/api';
import { User } from '@/lib/types';

interface Params {
  params: { id: string };
}

export default function UserPage({ params }: Params) {
  const { id } = params;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchUser(Number(id));
        setUser(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <CircularProgress />;
  if (!user) return <Typography>No user found</Typography>;

  return (
    <Container sx={{ mt: 4 }}>
      <Button component={Link} href="/dashboard/users" variant="outlined" sx={{ mb: 2 }}>
        Back to Users
      </Button>
      <Typography variant="h4" gutterBottom>
        {user.firstName} {user.lastName}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4}>
        <Stack spacing={1} sx={{ flex: 1 }}>
          <Typography><strong>Email:</strong> {user.email}</Typography>
          <Typography><strong>Phone:</strong> {user.phone}</Typography>
          <Typography><strong>Gender:</strong> {user.gender}</Typography>
        </Stack>
        <Stack spacing={1} sx={{ flex: 1 }}>
          <Typography><strong>Company:</strong> {user.company?.name}</Typography>
          <Typography><strong>Title:</strong> {user.company?.title}</Typography>
          <Typography><strong>Department:</strong> {user.company?.department}</Typography>
        </Stack>
      </Stack>
    </Container>
  );
}
