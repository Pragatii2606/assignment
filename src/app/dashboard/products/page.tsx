"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Container, TextField, Box, Card, CardMedia, CardContent, Typography, MenuItem, Select, FormControl, InputLabel, CircularProgress, Pagination, Stack, SelectChangeEvent } from '@mui/material';
import TablePagination from '@mui/material/TablePagination';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Product } from '@/lib/types';

const ProductCard = React.memo(function ProductCard({ product }: { product: Product }) {
  return (
    <Box sx={{ width: { xs: '100%', sm: '50%', md: '33.33%' } }}>
      <Card component={Link} href={`/dashboard/products/${product.id}`} sx={{ textDecoration: 'none' }}>
        <CardMedia component="img" height="140" image={product.thumbnail} alt={product.title} />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {product.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ${product.price} - {product.category}
          </Typography>
          <Typography variant="body2">Rating: {product.rating}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
});

export default function ProductsListPage() {
  const products = useStore((s) => s.products);
  const total = useStore((s) => s.productsTotal);
  const loading = useStore((s) => s.loadingProducts);
  const fetchProductsAction = useStore((s) => s.fetchProducts);

  const [limit, setLimit] = useState(10);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchProductsAction({ limit, skip, q: search, category });
  }, [limit, skip, search, category, fetchProductsAction]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setSkip(0);
  }, []);

  const handleCategoryChange = useCallback((e: SelectChangeEvent<string>) => {
    setCategory(e.target.value);
    setSkip(0);
  }, []);

  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);

  return (
    <Container sx={{ mt: 4 }}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search products"
          value={search}
          onChange={handleSearchChange}
        />
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Category</InputLabel>
          <Select value={category} label="Category" onChange={handleCategoryChange}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="smartphones">Smartphones</MenuItem>
            <MenuItem value="laptops">Laptops</MenuItem>
            <MenuItem value="fragrances">Fragrances</MenuItem>
            <MenuItem value="skincare">Skincare</MenuItem>
            <MenuItem value="groceries">Groceries</MenuItem>
            {/* add more categories as needed */}
          </Select>
        </FormControl>
      </Stack>

      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <Stack direction="row" flexWrap="wrap" spacing={2}>
            {products.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Stack>
          {totalPages > 1 && (
            <Pagination
              count={totalPages}
              page={skip / limit + 1}
              onChange={(e, page) => setSkip((page - 1) * limit)}
              sx={{ mt: 2 }}
            />
          )}
          {/* Add TablePagination for limit change to use setLimit */}
          <TablePagination
            component="div"
            count={total}
            page={skip / limit}
            onPageChange={(_event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => setSkip(newPage * limit)}
            rowsPerPage={limit}
            rowsPerPageOptions={[5, 10, 20]}
            onRowsPerPageChange={(event: React.ChangeEvent<HTMLInputElement>) => { setLimit(parseInt(event.target.value, 10)); setSkip(0); }}
          />
        </>
      )}
    </Container>
  );
}
