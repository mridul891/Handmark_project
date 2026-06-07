"use client";

import { type ComponentType, type ReactNode, useState } from "react";
import {
  CalendarIcon,
  DiscountTagIcon,
  Pencil,
  ShoppingCartIcon,
  UserIcon,
} from "@/assets/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { FloatingTextarea } from "@/components/ui/floating-textarea";
import { PageHeader } from "@/components/ui/page-header";
import Switch from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  type ApprovalStatus,
  getProductById,
  type ProductDetails,
  type VariantStatus,
} from "./product-data";

interface ProductDetailsViewProps {
  id: string;
}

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
    <div className="flex items-center gap-3">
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

function ImagePlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl bg-gray-200 text-sm font-medium text-light-secondary-text ${className}`}
    >
      100X100
    </div>
  );
}

const cloneProduct = (product: ProductDetails): ProductDetails => ({
  ...product,
  variants: product.variants.map((variant) => ({ ...variant })),
  discount: { ...product.discount },
});

export default function ProductDetailsView({ id }: ProductDetailsViewProps) {
  const original = getProductById(id);
  const [product, setProduct] = useState<ProductDetails | undefined>(original);
  const [draft, setDraft] = useState<ProductDetails | undefined>(original);
  const [isEditing, setIsEditing] = useState(false);

  if (!product || !draft) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Product Details" backHref="/dashboard/products" />
        <div className="bg-white border border-gray-500/20 rounded-2xl w-full p-10 text-center">
          <p className="text-base font-semibold text-light-primary-text">
            Product not found
          </p>
          <p className="text-sm text-light-secondary-text mt-1">
            No product exists with ID #{id}.
          </p>
          <Button
            href="/dashboard/products"
            variant="outline"
            className="rounded-full mt-4"
          >
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const startEditing = () => {
    setDraft(cloneProduct(product));
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(cloneProduct(product));
    setIsEditing(false);
  };

  const saveEditing = () => {
    setProduct(cloneProduct(draft));
    setIsEditing(false);
  };

  const updateStatus = (status: ApprovalStatus) => {
    setProduct((prev) => (prev ? { ...prev, status } : prev));
    setDraft((prev) => (prev ? { ...prev, status } : prev));
  };

  const updateField = <K extends keyof ProductDetails>(
    key: K,
    value: ProductDetails[K],
  ) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const updateDiscount = (
    key: keyof ProductDetails["discount"],
    value: string,
  ) => {
    setDraft((prev) =>
      prev ? { ...prev, discount: { ...prev.discount, [key]: value } } : prev,
    );
  };

  const updateVariant = (
    index: number,
    key: "color" | "size" | "visible" | "status",
    value: string,
  ) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const variants = prev.variants.map((variant, i) =>
        i === index ? { ...variant, [key]: value } : variant,
      );
      return { ...prev, variants };
    });
  };

  const view = isEditing ? draft : product;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Product Details" backHref="/dashboard/products">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="rounded-full"
              onClick={cancelEditing}
            >
              Cancel
            </Button>
            <Button className="rounded-full" onClick={saveEditing}>
              Save Changes
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              variant="success"
              className="rounded-full"
              disabled={product.status === "Approved"}
              onClick={() => updateStatus("Approved")}
            >
              Approve
            </Button>
            <Button
              variant="danger-outline"
              className="rounded-full"
              disabled={product.status === "Denied"}
              onClick={() => updateStatus("Denied")}
            >
              Deny
            </Button>
            <Button
              variant="outline"
              className="rounded-full flex items-center gap-1.5"
              onClick={startEditing}
            >
              <Pencil className="size-4" />
              Edit
            </Button>
          </div>
        )}
      </PageHeader>

      <SectionCard title="Basic Information">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="size-18 shrink-0 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-light-secondary-text">
                100X100
              </div>
              {isEditing ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                  <FloatingInput
                    label="Product Name"
                    value={draft.productName}
                    onChange={(e) => updateField("productName", e.target.value)}
                  />
                  <FloatingInput
                    label="Category"
                    value={draft.category}
                    onChange={(e) => updateField("category", e.target.value)}
                  />
                  <FloatingInput
                    label="Sub Category"
                    value={draft.subCategory}
                    onChange={(e) => updateField("subCategory", e.target.value)}
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-lg font-bold text-light-primary-text">
                    {product.productName}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-light-secondary-text">
                    <span className="flex items-center gap-1.5">
                      <DiscountTagIcon className="size-4" />
                      {product.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ShoppingCartIcon className="size-4" />
                      {product.subCategory}
                    </span>
                  </div>
                </div>
              )}
            </div>
            {isEditing ? (
              <div className="flex items-center gap-2 shrink-0">
                <Switch
                  checked={draft.published}
                  onChange={(checked) => updateField("published", checked)}
                />
                <span className="text-sm text-light-primary-text">
                  {draft.published ? "Published" : "Unpublished"}
                </span>
              </div>
            ) : (
              <Badge variant={product.published ? "success" : "warning"}>
                {product.published ? "Published" : "Unpublished"}
              </Badge>
            )}
          </div>

          {isEditing ? (
            <FloatingTextarea
              label="Short Description"
              value={draft.shortDescription}
              onChange={(e) => updateField("shortDescription", e.target.value)}
            />
          ) : (
            <div className="rounded-xl border border-gray-500/20 p-4">
              <p className="text-xs text-light-secondary-text mb-1">
                Short Description
              </p>
              <p className="text-sm text-light-primary-text leading-6">
                {product.shortDescription}
              </p>
            </div>
          )}

          {isEditing ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FloatingInput
                label="Discount Title"
                value={draft.discountTitle}
                onChange={(e) => updateField("discountTitle", e.target.value)}
              />
              <FloatingInput
                label="Slug"
                value={draft.slug}
                onChange={(e) => updateField("slug", e.target.value)}
              />
              <FloatingInput
                label="Seller"
                value={draft.sellerName}
                onChange={(e) => updateField("sellerName", e.target.value)}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <InfoField
                Icon={DiscountTagIcon}
                iconClass="bg-success-alpha-16 text-success-dark"
                label="Discount Title"
                value={product.discountTitle}
              />
              <InfoField
                Icon={ShoppingCartIcon}
                iconClass="bg-error-alpha-16 text-error-dark"
                label="Slug"
                value={product.slug}
              />
              <InfoField
                Icon={UserIcon}
                iconClass="bg-warning-alpha-16 text-warning-dark"
                label="Seller"
                value={product.sellerName}
              />
            </div>
          )}
        </div>
      </SectionCard>

      <SectionCard title="Media">
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: view.mediaCount }).map((_, index) => (
            <ImagePlaceholder
              // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders
              key={index}
              className="size-18 sm:size-20"
            />
          ))}
        </div>
      </SectionCard>

      <div className="bg-white border border-gray-500/20 rounded-2xl w-full">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-500/20">
          <h3 className="text-base font-bold text-light-primary-text">
            Variant
          </h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100 border-y border-gray-500/20">
              <TableHead>SKU ID</TableHead>
              <TableHead>Variant ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Visible</TableHead>
              <TableHead className="pr-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {view.variants.map((variant, index) => (
              <TableRow
                key={variant.variantId}
                className="border-b last:border-0 border-gray-500/20 hover:bg-gray-50/50"
              >
                <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                  {variant.skuId}
                </TableCell>
                <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                  {variant.variantId}
                </TableCell>
                <TableCell>
                  <div className="size-8 rounded-lg overflow-hidden shrink-0 bg-gray-200 flex items-center justify-center text-[8px] font-medium text-light-secondary-text">
                    100x100
                  </div>
                </TableCell>
                <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                  {isEditing ? (
                    <input
                      value={variant.color}
                      onChange={(e) =>
                        updateVariant(index, "color", e.target.value)
                      }
                      className="w-24 h-9 rounded-lg border border-gray-500/20 px-2.5 text-sm text-light-primary-text focus:border-primary focus:outline-none focus:ring-0"
                    />
                  ) : (
                    variant.color
                  )}
                </TableCell>
                <TableCell className="text-sm text-light-primary-text whitespace-nowrap">
                  {isEditing ? (
                    <input
                      value={variant.size}
                      onChange={(e) =>
                        updateVariant(index, "size", e.target.value)
                      }
                      className="w-16 h-9 rounded-lg border border-gray-500/20 px-2.5 text-sm text-light-primary-text focus:border-primary focus:outline-none focus:ring-0"
                    />
                  ) : (
                    variant.size
                  )}
                </TableCell>
                <TableCell className="text-sm text-light-secondary-text whitespace-nowrap">
                  {isEditing ? (
                    <input
                      value={variant.visible}
                      onChange={(e) =>
                        updateVariant(index, "visible", e.target.value)
                      }
                      className="w-24 h-9 rounded-lg border border-gray-500/20 px-2.5 text-sm text-light-primary-text focus:border-primary focus:outline-none focus:ring-0"
                    />
                  ) : (
                    variant.visible
                  )}
                </TableCell>
                <TableCell className="pr-6 whitespace-nowrap">
                  {isEditing ? (
                    <select
                      value={variant.status}
                      onChange={(e) =>
                        updateVariant(
                          index,
                          "status",
                          e.target.value as VariantStatus,
                        )
                      }
                      className="h-9 rounded-lg border border-gray-500/20 bg-white px-2.5 text-sm text-light-primary-text focus:border-primary focus:outline-none focus:ring-0"
                    >
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                    </select>
                  ) : (
                    <Badge
                      variant={variant.status === "Active" ? "active" : "warning"}
                    >
                      {variant.status}
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <SectionCard title="Discount">
        {isEditing ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FloatingInput
              label="Discount Title"
              value={draft.discount.title}
              onChange={(e) => updateDiscount("title", e.target.value)}
            />
            <FloatingInput
              label="Discount Value"
              value={draft.discount.secondaryTitle}
              onChange={(e) => updateDiscount("secondaryTitle", e.target.value)}
            />
            <FloatingInput
              label="Discount Duration"
              value={draft.discount.duration}
              onChange={(e) => updateDiscount("duration", e.target.value)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoField
              Icon={DiscountTagIcon}
              iconClass="bg-warning-alpha-16 text-warning-dark"
              label="Discount Title"
              value={product.discount.title}
            />
            <InfoField
              Icon={DiscountTagIcon}
              iconClass="bg-warning-alpha-16 text-warning-dark"
              label="Discount Value"
              value={product.discount.secondaryTitle}
            />
            <InfoField
              Icon={CalendarIcon}
              iconClass="bg-warning-alpha-16 text-warning-dark"
              label="Discount Duration"
              value={product.discount.duration}
            />
          </div>
        )}
      </SectionCard>
    </div>
  );
}
