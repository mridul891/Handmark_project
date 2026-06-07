"use client";

import type { ComponentType, ReactNode } from "react";
import {
  CalendarIcon,
  CreditCardPosIcon,
  Mail01Icon,
  MapMarkerIcon,
  PhoneIcon,
  ShoppingCartIcon,
  StoreIcon,
  UserIcon,
} from "@/assets/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getOrderById,
  type OrderApprovalStatus,
  type OrderStatus,
} from "./order-data";

interface OrderDetailsViewProps {
  id: string;
}

const statusBadgeVariant: Record<
  OrderStatus,
  "warning" | "info" | "success" | "error"
> = {
  Pending: "warning",
  Processing: "info",
  Shipped: "info",
  Complete: "success",
  "On Hold": "warning",
  Canceled: "error",
  Return: "error",
};

const approvalBadgeVariant: Record<OrderApprovalStatus, "success" | "error"> = {
  Approved: "success",
  Disapproved: "error",
};

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-500/20 rounded-2xl w-full">
      <div className="px-4 sm:px-6 py-4 border-b border-gray-500/20">
        <h3 className="text-base font-bold text-light-primary-text">{title}</h3>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

function InfoField({
  Icon,
  iconClass,
  label,
  value,
}: {
  Icon: ComponentType<{ className?: string }>;
  iconClass: string;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${iconClass}`}
      >
        <Icon className="size-4.5" />
      </span>
      <div className="flex flex-col">
        <span className="text-xs text-light-secondary-text">{label}</span>
        <span className="text-sm font-semibold text-light-primary-text">
          {value}
        </span>
      </div>
    </div>
  );
}

export default function OrderDetailsView({ id }: OrderDetailsViewProps) {
  const order = getOrderById(id);

  if (!order) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Order Details" backHref="/dashboard/orders" />
        <div className="bg-white border border-gray-500/20 rounded-2xl w-full p-10 text-center">
          <p className="text-base font-semibold text-light-primary-text">
            Order not found
          </p>
          <p className="text-sm text-light-secondary-text mt-1">
            No order exists with ID #{id}.
          </p>
          <Button
            href="/dashboard/orders"
            variant="outline"
            className="rounded-full mt-4"
          >
            Back to Orders
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={`Order #${order.id}`} backHref="/dashboard/orders">
        <div className="flex items-center gap-2">
          <Badge variant={statusBadgeVariant[order.status]}>
            {order.status}
          </Badge>
          <Badge variant={approvalBadgeVariant[order.approvalStatus]}>
            {order.approvalStatus}
          </Badge>
        </div>
      </PageHeader>

      <SectionCard title="Order Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoField
            Icon={CalendarIcon}
            iconClass="bg-primary-alpha-16 text-primary-dark"
            label="Purchase Date"
            value={order.purchaseDate}
          />
          <InfoField
            Icon={StoreIcon}
            iconClass="bg-info-lighter text-info-dark"
            label="Purchase Point"
            value={order.purchasePoint}
          />
          <InfoField
            Icon={CreditCardPosIcon}
            iconClass="bg-success-alpha-16 text-success-dark"
            label="Payment Method"
            value={order.paymentMethod}
          />
          <InfoField
            Icon={ShoppingCartIcon}
            iconClass="bg-warning-alpha-16 text-warning-dark"
            label="Shipping Method"
            value={order.shippingMethod}
          />
          <InfoField
            Icon={UserIcon}
            iconClass="bg-primary-alpha-16 text-primary-dark"
            label="Allocated Sources"
            value={order.allocatedSources}
          />
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Customer">
          <div className="flex flex-col gap-5">
            <InfoField
              Icon={UserIcon}
              iconClass="bg-primary-alpha-16 text-primary-dark"
              label="Name"
              value={order.billToName}
            />
            <InfoField
              Icon={Mail01Icon}
              iconClass="bg-info-lighter text-info-dark"
              label="Email"
              value={order.email}
            />
            <InfoField
              Icon={PhoneIcon}
              iconClass="bg-success-alpha-16 text-success-dark"
              label="Phone"
              value={order.phone}
            />
          </div>
        </SectionCard>

        <SectionCard title="Addresses">
          <div className="flex flex-col gap-5">
            <InfoField
              Icon={MapMarkerIcon}
              iconClass="bg-primary-alpha-16 text-primary-dark"
              label="Billing Address"
              value={
                <span className="whitespace-pre-line font-normal">
                  {order.billingAddress}
                </span>
              }
            />
            <InfoField
              Icon={MapMarkerIcon}
              iconClass="bg-warning-alpha-16 text-warning-dark"
              label="Shipping Address"
              value={
                <span className="whitespace-pre-line font-normal">
                  {order.shippingAddress}
                </span>
              }
            />
          </div>
        </SectionCard>
      </div>

      <div className="bg-white border border-gray-500/20 rounded-2xl w-full">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-500/20">
          <h3 className="text-base font-bold text-light-primary-text">
            Items Ordered
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100 border-y border-gray-500/20">
              <TableHead className="pl-6">Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead className="pr-6">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.items.map((item) => (
              <TableRow
                key={item.sku}
                className="border-b last:border-0 border-gray-500/20 hover:bg-gray-50/50"
              >
                <TableCell className="pl-6 text-sm font-medium text-light-primary-text whitespace-nowrap">
                  {item.name}
                </TableCell>
                <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                  {item.sku}
                </TableCell>
                <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                  {formatPrice(item.price)}
                </TableCell>
                <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                  {item.quantity}
                </TableCell>
                <TableCell className="pr-6 text-sm font-semibold text-primary-dark whitespace-nowrap">
                  {formatPrice(item.price * item.quantity)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="p-4 sm:p-6 border-t border-gray-500/20 flex justify-end">
          <div className="w-full sm:w-72 flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-light-secondary-text">Subtotal</span>
              <span className="text-light-primary-text">
                {formatPrice(order.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-light-secondary-text">Shipping</span>
              <span className="text-light-primary-text">
                {formatPrice(order.shipping)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-light-secondary-text">Tax</span>
              <span className="text-light-primary-text">
                {formatPrice(order.tax)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-500/20 pt-2 mt-1">
              <span className="text-sm font-bold text-light-primary-text">
                Grand Total
              </span>
              <span className="text-base font-bold text-primary-dark">
                {formatPrice(order.grandTotalPurchased)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
