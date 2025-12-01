
import { Button, Input, Space, Table, message } from "antd";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CategoryFilter from "./CategoryFilter";
import { toCSV } from "../../lib/utils";

export default function BookTable({ products = [], categories = [], defaultCategory = "" }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(defaultCategory || "");
  const [data, setData] = useState(products || []);

  useEffect(() => {
    setData(products || []);
  }, [products]);

  const filtered = useMemo(() => {
    return (data || []).filter((p) => {
      const matchesSearch = p.title?.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category ? p.category === category : true;
      return matchesSearch && matchesCat;
    });
  }, [data, search, category]);

  const columns = useMemo(
    () => [
      { title: "Title", dataIndex: "title", key: "title" },
      { title: "Price", dataIndex: "price", key: "price", render: (v) => `$${v}` },
      { title: "Brand", dataIndex: "brand", key: "brand" },
      { title: "Category", dataIndex: "category", key: "category" },
      {
        title: "Action",
        key: "action",
        render: (_, record) => (
          <Space>
            <Link href={`/books/${record.id}`}><Button type="link">View Details</Button></Link>
          </Space>
        )
      }
    ],
    []
  );

  const onExportCSV = () => {
    const csv = toCSV(filtered, columns);
    downloadCSV("books.csv", csv);
    message.success("Exported current list to CSV");
  };

  return (
    <div>
      <Space style={{ marginBottom: 16 }} wrap>
        <Input.Search
          placeholder="Search by title"
          allowClear
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 240 }}
        />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={(v) => setCategory(v || "")}
        />
        <Button onClick={() => { setSearch(""); setCategory(""); }}>Reset</Button>
        <Button type="primary" onClick={onExportCSV}>Export CSV</Button>
      </Space>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 10, showSizeChanger: true }}
      />
    </div>
  );
}
