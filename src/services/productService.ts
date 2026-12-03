import type { Product } from "../data/products";

const DATA_URL = "/data/products.json";

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(DATA_URL, { signal });
  if (!response.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${response.status}).`);
  }
  return response.json();
}

export async function getProductById(id: number, signal?: AbortSignal): Promise<Product | undefined> {
  const products = await getProducts(signal);
  return products.find((product) => product.id === id);
}
