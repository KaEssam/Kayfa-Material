import { useEffect, useState } from 'react';

export default function FetchOne() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://dummyjson.com/products/2')
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>{error}</p>;
  return (
    <>
      <h2>{product.title}</h2>
      <p>{product.price}</p>
    </>
  );
}
