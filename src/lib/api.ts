const BASE = 'https://dummyjson.com';

export async function fetchUsers({ limit = 10, skip = 0, q = '' } = {}) {
  const url = new URL(`${BASE}/users`);
  url.searchParams.set('limit', limit.toString());
  url.searchParams.set('skip', skip.toString());
  if (q) url.searchParams.set('q', q);
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function fetchUser(id: number) {
  const res = await fetch(`${BASE}/users/${id}`);
  if (!res.ok) throw new Error('Failed to fetch user');
  return res.json();
}

export async function fetchProducts({ limit = 10, skip = 0, q = '', category = '' } = {}) {
  let url;
  if (q) {
    url = new URL(`${BASE}/products/search`);
    url.searchParams.set('q', q);
  } else if (category) {
    url = new URL(`${BASE}/products/category/${encodeURIComponent(category)}`);
    url.searchParams.set('limit', limit.toString());
    url.searchParams.set('skip', skip.toString());
  } else {
    url = new URL(`${BASE}/products`);
    url.searchParams.set('limit', limit.toString());
    url.searchParams.set('skip', skip.toString());
  }
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(id: number) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}
