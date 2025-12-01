import { Select } from "antd";

export default function CategoryFilter({ categories, value, onChange, allowClear = true }) {
  return (
    <Select
      placeholder="Filter by category"
      style={{ minWidth: 220 }}
      value={value || undefined}
      allowClear={allowClear}
      onChange={onChange}
      options={(categories || []).map((c) => ({ label: c.name || c, value: c.slug || c }))}
    />
  );
}
