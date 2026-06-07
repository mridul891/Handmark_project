"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BannedIcon,
  ClockIcon,
  SafeDeliveryIcon,
  UserMultipleIcon,
} from "@/assets/icons";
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
import { type Seller, type SellerStatus, sellersData } from "./seller-data";

type StatusFilter = "all" | SellerStatus;

const PAGE_SIZE = 10;

const statusBadgeVariant: Record<SellerStatus, "warning" | "success" | "error"> =
  {
    Pending: "warning",
    Approved: "success",
    Denied: "error",
  };

export default function SellersView() {
  const [sellers, setSellers] = useState<Seller[]>(sellersData);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const countByStatus = (status: SellerStatus) =>
    sellers.filter((seller) => seller.status === status).length;

  const filterCards = [
    {
      key: "all" as StatusFilter,
      label: "All Sellers",
      count: sellers.length,
      Icon: UserMultipleIcon,
      activeClass: "border-primary bg-primary-alpha-16",
      iconClass: "bg-primary-alpha-16 text-primary-dark",
    },
    {
      key: "Pending" as StatusFilter,
      label: "Pending Sellers",
      count: countByStatus("Pending"),
      Icon: ClockIcon,
      activeClass: "border-warning bg-warning-alpha-16",
      iconClass: "bg-warning-alpha-16 text-warning-dark",
    },
    {
      key: "Approved" as StatusFilter,
      label: "Approved Sellers",
      count: countByStatus("Approved"),
      Icon: SafeDeliveryIcon,
      activeClass: "border-success bg-success-alpha-16",
      iconClass: "bg-success-alpha-16 text-success-dark",
    },
    {
      key: "Denied" as StatusFilter,
      label: "Denied Sellers",
      count: countByStatus("Denied"),
      Icon: BannedIcon,
      activeClass: "border-error bg-error-alpha-16",
      iconClass: "bg-error-alpha-16 text-error-dark",
    },
  ];

  const handleFilterChange = (key: StatusFilter) => {
    setStatusFilter(key);
    setCurrentPage(1);
    setSelectedRows([]);
  };

  const updateStatus = (id: string, status: SellerStatus) => {
    setSellers((prev) =>
      prev.map((seller) =>
        seller.id === id ? { ...seller, status } : seller,
      ),
    );
  };

  const filteredSellers = sellers.filter((seller) =>
    statusFilter === "all" ? true : seller.status === statusFilter,
  );

  const toggleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? filteredSellers.map((seller) => seller.id) : []);
  };

  const toggleSelectRow = (id: string, checked: boolean) => {
    setSelectedRows((prev) =>
      checked ? [...prev, id] : prev.filter((rowId) => rowId !== id),
    );
  };

  const isAllSelected =
    filteredSellers.length > 0 &&
    selectedRows.length === filteredSellers.length;

  const paginatedSellers = filteredSellers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="bg-white rounded-2xl w-full">
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-light-primary-text leading-7.5">
            Seller List
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filterCards.map(
            ({ key, label, count, Icon, activeClass, iconClass }) => {
              const isActive = statusFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleFilterChange(key)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors",
                    isActive
                      ? activeClass
                      : "border-gray-500/20 bg-white hover:bg-gray-50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-full",
                      iconClass,
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm text-light-secondary-text">
                      {label}
                    </span>
                    <span className="text-xl font-bold text-light-primary-text">
                      {count}
                    </span>
                  </span>
                </button>
              );
            },
          )}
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
            <TableHead>Seller ID</TableHead>
            <TableHead>Seller Name</TableHead>
            <TableHead>Seller Status</TableHead>
            <TableHead>Seller Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>ZIP</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>State/Province</TableHead>
            <TableHead>Web Site</TableHead>
            <TableHead>Seller Since</TableHead>
            <TableHead className="text-start pr-6">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedSellers.map((seller) => (
            <TableRow
              key={seller.id}
              className="border-b last:border-0 border-gray-500/20 hover:bg-gray-50/50"
            >
              <TableCell className="pl-6 whitespace-nowrap">
                <Checkbox
                  checked={selectedRows.includes(seller.id)}
                  onCheckedChange={(checked) =>
                    toggleSelectRow(seller.id, checked)
                  }
                />
              </TableCell>
              <TableCell className="font-normal text-sm text-light-secondary-text whitespace-nowrap">
                {seller.id}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Link
                  href={`/dashboard/seller/${seller.id}`}
                  className="text-sm font-medium text-primary-dark hover:text-primary hover:underline transition-colors"
                >
                  {seller.name}
                </Link>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                <Badge variant={statusBadgeVariant[seller.status]}>
                  {seller.status}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.email}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.phone}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.zip}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.country}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.state}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.website}
              </TableCell>
              <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                {seller.since}
              </TableCell>
              <TableCell className="pr-6 whitespace-nowrap">
                <div className="flex items-center justify-start gap-2">
                  <Button
                    variant="success"
                    size="xs"
                    className="rounded-full"
                    disabled={seller.status === "Approved"}
                    onClick={() => updateStatus(seller.id, "Approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="danger-outline"
                    size="xs"
                    className="rounded-full"
                    disabled={seller.status === "Denied"}
                    onClick={() => updateStatus(seller.id, "Denied")}
                  >
                    Deny
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="p-4 sm:p-6 border-t border-gray-500/20 flex justify-end">
        <Pagination
          currentPage={currentPage}
          totalPages={Math.max(1, Math.ceil(filteredSellers.length / PAGE_SIZE))}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
