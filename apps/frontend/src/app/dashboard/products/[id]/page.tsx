import ProductDetailsView from "@/components/modules/dashboard/products/product-details-view";

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;

  return <ProductDetailsView id={id} />;
}
