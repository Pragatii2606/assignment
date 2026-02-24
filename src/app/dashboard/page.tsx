"use client";

import { Typography, Container, Button, Stack } from '@mui/material';
import { signOut } from 'next-auth/react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';

export default function DashboardPage() {
  const token = useStore((s) => s.token);
  const router = useRouter();

  // if we have no token on client, try load from localStorage
  useEffect(() => {
    if (!token) {
      const t = localStorage.getItem('token');
      if (t) {
        useStore.getState().setToken(t);
      }
    }
  }, [token]);

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    useStore.getState().setToken(null);
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <Container sx={{ mt: 8 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography>Authenticated token: {token}</Typography>
      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button component={Link} href="/dashboard/users" variant="outlined">
          Users
        </Button>
        <Button component={Link} href="/dashboard/products" variant="outlined">
          Products
        </Button>
      </Stack>
      <Button variant="contained" onClick={handleSignOut} sx={{ mt: 2 }}>
        Logout
      </Button>
    </Container>
  );
}
