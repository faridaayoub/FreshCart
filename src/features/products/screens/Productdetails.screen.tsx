import { getProductbyId, getProducts } from "../server/products.actions";
import ProductInfo from "../components/productDetails/ProductInfo";
import ProductTabs from "../components/productDetails/ProductTabs";
import RelatedProducts from "../components/productDetails/RelatedProducts";

export default async function ProductDetailsscreen({
  productid,
}: {
  productid: string;
}) {
  const response = await getProductbyId({ id: productid });
  const product = response.data;

  const list = await getProducts();
  const products = list.data;

  const related = products;

  return (
    <main className="min-h-screen bg-gray-50">
      <ProductInfo product={product} />
      <ProductTabs product={product} />
      <RelatedProducts products={related} />
    </main>
  );
}