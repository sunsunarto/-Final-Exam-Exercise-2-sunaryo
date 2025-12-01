import { useState } from 'react';
import { Card, Descriptions, Image, Button, Modal, Form, Input, InputNumber, Skeleton, Space, message } from 'antd';
import Link from 'next/link';
import { fetchProducts, fetchProductById } from '../../lib/api';

export async function getStaticPaths() {
  try {
    const data = await fetchProducts({ limit: 50 });
    const paths = data.products.map((p) => ({ params: { id: String(p.id) } }));
    return { paths, fallback: 'blocking' };
  } catch {
    return { paths: [], fallback: 'blocking' };
  }
}

export async function getStaticProps({ params }) {
  try {
    const product = await fetchProductById(params.id);
    return { props: { product }, revalidate: 60 };
  } catch {
    return { notFound: true };
  }
}

export default function BookDetailPage({ product }) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [form] = Form.useForm();

  if (!product) {
    return <Skeleton active />;
  }

  const handleEdit = () => {
    form.setFieldsValue(product);
    setEditing(true);
  };

  const handleEditSubmit = async () => {
    const values = await form.validateFields();
    message.success('Book updated (local simulation)');
    setEditing(false);
  };

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      message.success('Book deleted (local simulation)');
    }, 800);
  };

  return (
    <Card
      title={product.title}
      extra={
        <Space>
          <Link href="/books">
            <Button>Back</Button>
          </Link>
          <Button type="primary" onClick={handleEdit}>Edit Book</Button>
          <Button danger loading={deleting} onClick={handleDelete}>Delete Book</Button>
        </Space>
      }
    >
      <Skeleton loading={!product} active>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Image src={product.thumbnail} width={240} alt={product.title} />
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Title">{product.title}</Descriptions.Item>
            <Descriptions.Item label="Description">{product.description}</Descriptions.Item>
            <Descriptions.Item label="Price">${product.price}</Descriptions.Item>
            <Descriptions.Item label="Discount">{product.discountPercentage}%</Descriptions.Item>
            <Descriptions.Item label="Category">{product.category}</Descriptions.Item>
            <Descriptions.Item label="Rating">{product.rating}</Descriptions.Item>
            <Descriptions.Item label="Stock">{product.stock}</Descriptions.Item>
            <Descriptions.Item label="Brand">{product.brand}</Descriptions.Item>
          </Descriptions>
        </Space>
      </Skeleton>

      <Modal
        title="Edit Book"
        open={editing}
        onCancel={() => setEditing(false)}
        onOk={handleEditSubmit}
        okText="Save"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="discountPercentage" label="Discount (%)">
            <InputNumber style={{ width: '100%' }} min={0} max={100} />
          </Form.Item>
          <Form.Item name="stock" label="Stock">
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="brand" label="Brand">
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
