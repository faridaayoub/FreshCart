import ProductDetailsscreen from "@/features/products/screens/Productdetails.screen";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailsPageProps) {
  const { id } = await params;

  return <ProductDetailsscreen productid={id} />;
}