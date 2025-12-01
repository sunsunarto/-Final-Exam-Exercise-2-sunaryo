import { fetchRandomProduct } from '../../lib/api';

export default async function handler(req, res) {
  try {
    const product = await fetchRandomProduct();
    res.status(200).json(product);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch random book' });
  }
}
