import OrderDetailsView from "@/components/modules/dashboard/orders/order-details-view";

interface OrderDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const { id } = await params;

  return <OrderDetailsView id={id} />;
}
