import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/products';

export async function fetchProducts({ limit = 100, skip = 0 } = {}) {
  const res = await axios.get(`${BASE_URL}?limit=${limit}&skip=${skip}`);
  return res.data; // { products, total, skip, limit }
}

export async function fetchCategories() {
  const res = await axios.get(`${BASE_URL}/categories`);
  return res.data; // array of strings
}

export async function fetchProductById(id) {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data; // product object
}

export async function fetchRandomProduct() {
  // simple random via list, then pick
  const data = await fetchProducts({ limit: 100 });
  const idx = Math.floor(Math.random() * data.products.length);
  return data.products[idx];
}
