"use client";

import Link from 'next/link';
import { Container, Typography, Button } from '@mui/material';

export default function Home() {
  return (
    <Container sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        Welcome to the Admin App
      </Typography>
      <Button component={Link} href="/login" variant="contained">
        Go to Login
      </Button>
    </Container>
  );
}
