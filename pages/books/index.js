import { useEffect, useMemo, useState } from 'react';
import { Table, Input, Select, Button, Space, Card, message } from 'antd';
import Link from 'next/link';
import { fetchProducts, fetchCategories } from '../../lib/api';
import { filterByCategory, filterByTitle, toCSV } from '../../lib/utils';
import { useAppContext } from '../../context/AppContext';

export async function getServerSideProps() {
  try {
    const data = await fetchProducts({ limit: 100 });
    return { props: { initialProducts: data.products } };
  } catch (e) {
    return { props: { initialProducts: [] } };
  }
}

export default function BooksPage({ initialProducts }) {
  const { selectedCategory, setSelectedCategory } = useAppContext();
  const [products, setProducts] = useState(initialProducts || []);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCategories()
      .then((cats) => {
        if (mounted) setCategories(cats || []);
      })
      .catch(() => {
        message.error('Failed to load categories');
      })
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  // Apply global selectedCategory and local search
  const filtered = useMemo(() => {
    const byCategory = filterByCategory(products, selectedCategory);
    return filterByTitle(byCategory, searchQuery);
  }, [products, selectedCategory, searchQuery]);

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <Link href={`/books/${record.id}`}>{text}</Link>
      ),
    },
    { title: 'Price', dataIndex: 'price', key: 'price' },
    { title: 'Brand', dataIndex: 'brand', key: 'brand' },
    { title: 'Category', dataIndex: 'category', key: 'category' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Link href={`/books/${record.id}`}>
            <Button type="primary">View Details</Button>
          </Link>
        </Space>
      ),
    },
  ];

  const handleTableChange = (pag) => {
    setPagination(pag);
  };

  const handleExportCSV = () => {
    const headers = ['id', 'title', 'price', 'brand', 'category'];
    const csv = toCSV(filtered, headers);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'books.csv';
    a.click();
    URL.revokeObjectURL(url);
    message.success('Exported CSV');
  };

  return (
    <Card title="Books" extra={<Button onClick={handleExportCSV}>Export CSV</Button>}>
      <Space style={{ marginBottom: 16 }} wrap>
        <div>
          <div style={{ marginBottom: 4, fontWeight: 600 }}>Search by title</div>
          <Input
            placeholder="Type a title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
        </div>

        <div>
          <div style={{ marginBottom: 4, fontWeight: 600 }}>Filter by category</div>
          <Select
            placeholder="Select category"
            value={selectedCategory || undefined}
            onChange={(value) => setSelectedCategory(value || '')}
            allowClear
            loading={loading}
            style={{ width: 240 }}
            options={(categories || []).map((c) => ({ label: c, value: c }))}
          />
        </div>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
        pagination={pagination}
        onChange={handleTableChange}
      />
    </Card>
  );
}
