"use client";

import { useState } from "react";
import { Eye } from "@/assets/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Pagination } from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  type OrderApprovalStatus,
  type OrderStatus,
  ordersData,
} from "./order-data";

type StatusFilter = "all" | OrderStatus;

const PAGE_SIZE = 10;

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

export default function OrdersView() {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const countByStatus = (status: OrderStatus) =>
    ordersData.filter((order) => order.status === status).length;

  const filterCards = [
    {
      key: "all" as StatusFilter,
      label: "All Orders",
      count: ordersData.length,
      activeClass: "border-primary bg-primary-alpha-16",
      countClass: "text-primary-dark",
    },
    {
      key: "Pending" as StatusFilter,
      label: "Pending",
      count: countByStatus("Pending"),
      activeClass: "border-warning bg-warning-alpha-16",
      countClass: "text-warning-dark",
    },
    {
      key: "Processing" as StatusFilter,
      label: "Processing",
      count: countByStatus("Processing"),
      activeClass: "border-info bg-info-lighter",
      countClass: "text-info-dark",
    },
    {
      key: "Shipped" as StatusFilter,
      label: "Shipped",
      count: countByStatus("Shipped"),
      activeClass: "border-info bg-info-lighter",
      countClass: "text-info-dark",
    },
    {
      key: "Complete" as StatusFilter,
      label: "Complete",
      count: countByStatus("Complete"),
      activeClass: "border-success bg-success-alpha-16",
      countClass: "text-success-dark",
    },
    {
      key: "On Hold" as StatusFilter,
      label: "On Hold",
      count: countByStatus("On Hold"),
      activeClass: "border-warning bg-warning-alpha-16",
      countClass: "text-warning-dark",
    },
    {
      key: "Canceled" as StatusFilter,
      label: "Canceled",
      count: countByStatus("Canceled"),
      activeClass: "border-error bg-error-alpha-16",
      countClass: "text-error-dark",
    },
    {
      key: "Return" as StatusFilter,
      label: "Return",
      count: countByStatus("Return"),
      activeClass: "border-error bg-error-alpha-16",
      countClass: "text-error-dark",
    },
  ];

  const handleFilterChange = (key: StatusFilter) => {
    setStatusFilter(key);
    setCurrentPage(1);
    setSelectedRows([]);
  };

  const filteredOrders = ordersData.filter((order) =>
    statusFilter === "all" ? true : order.status === statusFilter,
  );

  const toggleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? filteredOrders.map((order) => order.id) : []);
  };

  const toggleSelectRow = (id: string, checked: boolean) => {
    setSelectedRows((prev) =>
      checked ? [...prev, id] : prev.filter((rowId) => rowId !== id),
    );
  };

  const isAllSelected =
    filteredOrders.length > 0 &&
    selectedRows.length === filteredOrders.length;

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="bg-white rounded-2xl w-full">
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-light-primary-text leading-7.5">
            Orders
          </h3>
          <Button>Create New Order</Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {filterCards.map(({ key, label, count, activeClass, countClass }) => {
            const isActive = statusFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleFilterChange(key)}
                className={cn(
                  "flex flex-col gap-1 rounded-2xl border p-4 text-left transition-colors",
                  isActive
                    ? activeClass
                    : "border-gray-500/20 bg-white hover:bg-gray-50",
                )}
              >
                <span className="text-sm text-light-secondary-text">
                  {label}
                </span>
                <span
                  className={cn("text-xl font-bold", countClass)}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-gray-100 hover:bg-gray-100 border-y border-gray-500/20">
            <TableHead className="w-12.5 pl-6">
              <Checkbox
                checked={isAllSelected}
                onCheckedChange={toggleSelectAll}
              />
            </TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Purchase Point</TableHead>
            <TableHead>Purchase Date</TableHead>
            <TableHead>Bill-to Name</TableHead>
            <TableHead>Ship-to Name</TableHead>
            <TableHead>Grand Total (Base)</TableHead>
            <TableHead>Grand Total (Purchased)</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Allocated sources</TableHead>
            <TableHead className="pr-6">Approval Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedOrders.map((order) => (
            <TableRow
              key={order.id}
              className="border-b last:border-0 border-gray-500/20 hover:bg-gray-50/50"
            >
              <TableCell className="pl-6 whitespace-nowrap">
                <Checkbox
                  checked={selectedRows.includes(order.id)}
                  onCheckedChange={(checked) =>
                    toggleSelectRow(order.id, checked)
                  }
                />
              </TableCell>
              <TableCell className="font-medium text-sm text-light-primary-text whitespace-nowrap">
                {order.id}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text max-w-44">
                {order.purchasePoint}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {order.purchaseDate}
              </TableCell>
              <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                {order.billToName}
              </TableCell>
              <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                {order.shipToName}
              </TableCell>
              <TableCell className="text-sm font-semibold text-primary-dark whitespace-nowrap">
                {formatPrice(order.grandTotalBase)}
              </TableCell>
              <TableCell className="text-sm font-semibold text-primary-dark whitespace-nowrap">
                {formatPrice(order.grandTotalPurchased)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Badge variant={statusBadgeVariant[order.status]}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Button
                  variant="icon"
                  href={`/dashboard/orders/${order.id}`}
                  className="hover:text-primary transition-colors"
                >
                  <Eye className="size-4" />
                </Button>
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {order.allocatedSources}
              </TableCell>
              <TableCell className="pr-6 whitespace-nowrap">
                <Badge variant={approvalBadgeVariant[order.approvalStatus]}>
                  {order.approvalStatus}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="p-4 sm:p-6 border-t border-gray-500/20 flex items-center justify-between gap-4">
        <span className="text-sm text-light-secondary-text">
          {filteredOrders.length} records found
        </span>
        <Pagination
          currentPage={currentPage}
          totalPages={Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE))}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
