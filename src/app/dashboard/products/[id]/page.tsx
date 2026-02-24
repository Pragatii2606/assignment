 "use client";

import { useEffect, useState } from 'react';
import { Container, Typography, Button, CircularProgress, CardMedia, Stack } from '@mui/material';
import Link from 'next/link';
import { fetchProduct } from '@/lib/api';
import { Product } from '@/lib/types';

interface Params {
  params: { id: string };
}

export default function ProductPage({ params }: Params) {
  const { id } = params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchProduct(Number(id));
        setProduct(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <CircularProgress />;
  if (!product) return <Typography>No product found</Typography>;

  return (
    <Container sx={{ mt: 4 }}>
      <Button component={Link} href="/dashboard/products" variant="outlined" sx={{ mb: 2 }}>
        Back to Products
      </Button>
      <Typography variant="h4" gutterBottom>
        {product.title}
      </Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
        <Stack spacing={2} sx={{ flex: 1 }}>
          {product.images.map((img, idx) => (
            <CardMedia key={idx} component="img" image={img} alt={product.title} />
          ))}
        </Stack>
        <Stack spacing={1} sx={{ flex: 1 }}>
          <Typography variant="h6">Price: ${product.price}</Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>{product.description}</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>Category: {product.category}</Typography>
          <Typography variant="body2">Rating: {product.rating}</Typography>
        </Stack>
      </Stack>
    </Container>
  );
}
