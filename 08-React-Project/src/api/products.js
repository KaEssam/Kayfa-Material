import { api } from './client';

export async function getProducts() {
  const response = await api.get('/products', {
    params: { limit: 20 },
  });
  return response.data;
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}
