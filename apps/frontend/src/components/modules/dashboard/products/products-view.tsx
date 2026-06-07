"use client";

import { useState } from "react";
import { Eye } from "@/assets/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Pagination } from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type ApprovalStatus, productsData } from "./product-data";

const PAGE_SIZE = 10;

const statusBadgeVariant: Record<ApprovalStatus, "warning" | "error" | "success"> = {
  Pending: "warning",
  Denied: "error",
  Approved: "success",
};

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

const statusBoxes = [
  {
    key: "all",
    label: "All Orders",
    count: 3,
    activeClass: "ring-primary bg-primary-alpha-16",
    countClass: "text-primary-dark",
  },
  {
    key: "pending",
    label: "Pending",
    count: 3,
    activeClass: "ring-warning bg-warning-alpha-16",
    countClass: "text-warning-dark",
  },
  {
    key: "processing",
    label: "Processing",
    count: 0,
    activeClass: "ring-info bg-info-lighter",
    countClass: "text-info-dark",
  },
  {
    key: "shipped",
    label: "Shipped",
    count: 0,
    activeClass: "ring-info bg-info-lighter",
    countClass: "text-info-dark",
  },
  {
    key: "complete",
    label: "Complete",
    count: 0,
    activeClass: "ring-success bg-success-alpha-16",
    countClass: "text-success-dark",
  },
  {
    key: "on-hold",
    label: "On Hold",
    count: 0,
    activeClass: "ring-warning bg-warning-alpha-16",
    countClass: "text-warning-dark",
  },
  {
    key: "canceled",
    label: "Canceled",
    count: 0,
    activeClass: "ring-error bg-error-alpha-16",
    countClass: "text-error-dark",
  },
  {
    key: "return",
    label: "Return",
    count: 0,
    activeClass: "ring-error bg-error-alpha-16",
    countClass: "text-error-dark",
  },
];

export default function ProductsView() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeBox, setActiveBox] = useState("all");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const toggleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? productsData.map((product) => product.id) : []);
  };

  const toggleSelectRow = (id: string, checked: boolean) => {
    setSelectedRows((prev) =>
      checked ? [...prev, id] : prev.filter((rowId) => rowId !== id),
    );
  };

  const isAllSelected =
    productsData.length > 0 && selectedRows.length === productsData.length;

  const paginatedProducts = productsData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="bg-white rounded-2xl w-full">
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-light-primary-text leading-7.5">
            Product List
          </h3>
          
        </div>

        <div className="flex flex-wrap rounded-2xl border border-gray-500/20">
          {statusBoxes.map(({ key, label, count, activeClass, countClass }, index) => {
            const isActive = activeBox === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveBox(key)}
                className={cn(
                  "flex-1 min-w-[120px] px-5 py-4 text-left transition-colors",
                  index !== 0 && "border-l border-gray-500/20",
                  isActive
                    ? cn("rounded-2xl ring-1 ring-inset", activeClass)
                    : "hover:bg-gray-50",
                )}
              >
                <div
                  className={cn(
                    "text-2xl font-bold",
                    isActive ? countClass : "text-light-primary-text",
                  )}
                >
                  {count}
                </div>
                <div className="text-sm text-light-secondary-text mt-0.5">
                  {label}
                </div>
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
            <TableHead>Seller Name</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Product Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Modified</TableHead>
            <TableHead>Preview</TableHead>
            <TableHead className="text-start pr-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedProducts.map((product) => (
            <TableRow
              key={product.id}
              className="border-b last:border-0 border-gray-500/20 hover:bg-gray-50/50"
            >
              <TableCell className="pl-6 whitespace-nowrap">
                <Checkbox
                  checked={selectedRows.includes(product.id)}
                  onCheckedChange={(checked) =>
                    toggleSelectRow(product.id, checked)
                  }
                />
              </TableCell>
              <TableCell className="font-normal text-sm text-light-secondary-text whitespace-nowrap">
                {product.id}
              </TableCell>
              <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                {product.sellerName}
              </TableCell>
              <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                {product.productName}
              </TableCell>
              <TableCell className="text-sm font-semibold text-primary-dark whitespace-nowrap">
                {formatPrice(product.price)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Badge variant={statusBadgeVariant[product.status]}>
                  {product.status}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {product.quantity} pcs
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Badge
                  variant={product.productStatus === "Enabled" ? "active" : "default"}
                >
                  {product.productStatus}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {product.created}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {product.modified}
              </TableCell>
              <TableCell>
                <div className="size-8 rounded-lg overflow-hidden shrink-0 bg-gray-200 flex items-center justify-center text-[8px] font-medium text-light-secondary-text">
                  100x100
                </div>
              </TableCell>
              <TableCell className="pr-6 whitespace-nowrap">

                  <Button
                    variant="icon"
                    href={`/dashboard/products/${product.id}`}
                    className="hover:text-primary transition-colors"
                  >
                    <Eye className="size-4" />
                  </Button>

              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="p-4 sm:p-6 border-t border-gray-500/20 flex justify-end">
        <Pagination
          currentPage={currentPage}
          totalPages={Math.max(1, Math.ceil(productsData.length / PAGE_SIZE))}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
