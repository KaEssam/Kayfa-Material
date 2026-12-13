import { api } from './client';

export const pageSize = 20;

export async function getProducts({ search = '', page = 1 }) {
  // const response = await api.get('/products', {
  //   params: { limit: 20 },
  // });

  const url = search ? '/products/search' : '/products';

  const response = await api.get(url, {
    params: {
      q: search || undefined,
      limit: pageSize,
      skip: (page - 1) * pageSize,
    },
  });
  return response.data;
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}
