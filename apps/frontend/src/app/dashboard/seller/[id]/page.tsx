import SellerDetailsView from "@/components/modules/dashboard/seller/seller-details-view";

interface SellerDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SellerDetailsPage({
  params,
}: SellerDetailsPageProps) {
  const { id } = await params;

  return <SellerDetailsView id={id} />;
}
