import { useEffect, useState } from 'react';
import { Card, List, Image, message, Skeleton, Space } from 'antd';
import { fetchProducts, fetchCategories } from '../lib/api';

export async function getServerSideProps() {
  try {
    const productsData = await fetchProducts({ limit: 100 });
    const totalBooks = productsData.total || productsData.products?.length || 0;
    const categories = await fetchCategories();

    return { props: { totalBooks, categories } };
  } catch (e) {
    return { props: { totalBooks: 0, categories: [] } };
  }
}

export default function Dashboard({ totalBooks, categories }) {
  const [randomBook, setRandomBook] = useState(null);
  const [loadingRandom, setLoadingRandom] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoadingRandom(true);
    fetch('/api/random-book')
      .then((res) => res.json())
      .then((data) => {
        if (mounted) setRandomBook(data);
      })
      .catch(() => message.error('Failed to load random book'))
      .finally(() => setLoadingRandom(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title="Total Books (SSR)">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{totalBooks}</div>
      </Card>

      <Card title="Categories (SSG intent)">
        {categories?.length ? (
          <List
            bordered
            dataSource={categories}
            renderItem={(item) => <List.Item>{item}</List.Item>}
          />
        ) : (
          <div>No categories</div>
        )}
      </Card>

      <Card title="Random Book of the Day (Client-side)">
        <Skeleton loading={loadingRandom} active avatar>
          {randomBook ? (
            <Space>
              <Image src={randomBook.thumbnail} width={120} alt={randomBook.title} />
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{randomBook.title}</div>
                <div>Price: {randomBook.price}</div>
                <div>Category: {randomBook.category}</div>
                <div>Brand: {randomBook.brand}</div>
              </div>
            </Space>
          ) : (
            <div>Loading...</div>
          )}
        </Skeleton>
      </Card>
    </Space>
  );
}
