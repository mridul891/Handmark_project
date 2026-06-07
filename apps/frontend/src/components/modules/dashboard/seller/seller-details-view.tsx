"use client";

import { type ReactNode, useState } from "react";
import { Pencil } from "@/assets/icons";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";
import { PageHeader } from "@/components/ui/page-header";
import Switch from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  getSellerById,
  type SellerAddress,
  type SellerDetails,
} from "./seller-data";

interface SellerDetailsViewProps {
  id: string;
}

type TabKey = "customer" | "account" | "addresses" | "payment";

const tabs: { key: TabKey; label: string }[] = [
  { key: "customer", label: "Customer View" },
  { key: "account", label: "Account Information" },
  { key: "addresses", label: "Addresses" },
  { key: "payment", label: "Payment Information" },
];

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

const cloneSeller = (seller: SellerDetails): SellerDetails => ({
  ...seller,
  billingAddress: { ...seller.billingAddress },
  shippingAddress: { ...seller.shippingAddress },
});

export default function SellerDetailsView({ id }: SellerDetailsViewProps) {
  const original = getSellerById(id);
  const [seller, setSeller] = useState<SellerDetails | undefined>(original);
  const [draft, setDraft] = useState<SellerDetails | undefined>(original);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("customer");
  const [newPassword, setNewPassword] = useState("");

  if (!seller || !draft) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Seller Details" backHref="/dashboard/seller" />
        <div className="bg-white border border-gray-500/20 rounded-2xl w-full p-10 text-center">
          <p className="text-base font-semibold text-light-primary-text">
            Seller not found
          </p>
          <p className="text-sm text-light-secondary-text mt-1">
            No seller exists with ID #{id}.
          </p>
          <Button
            href="/dashboard/seller"
            variant="outline"
            className="rounded-full mt-4"
          >
            Back to Sellers
          </Button>
        </div>
      </div>
    );
  }

  const startEditing = () => {
    setDraft(cloneSeller(seller));
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(cloneSeller(seller));
    setIsEditing(false);
  };

  const saveEditing = () => {
    setSeller(cloneSeller(draft));
    setIsEditing(false);
  };

  const updateField = <K extends keyof SellerDetails>(
    key: K,
    value: SellerDetails[K],
  ) => {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const updateAddress = (
    type: "billingAddress" | "shippingAddress",
    key: keyof SellerAddress,
    value: string,
  ) => {
    setDraft((prev) =>
      prev ? { ...prev, [type]: { ...prev[type], [key]: value } } : prev,
    );
  };

  const view = isEditing ? draft : seller;

  const toggleField = (
    label: string,
    checked: boolean,
    onToggle: (value: boolean) => void,
    hint?: string,
  ) => (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-500/20 px-3.5 py-2.5">
      <div className="flex flex-col">
        <span className="text-sm text-light-primary-text">{label}</span>
        {hint && (
          <span className="text-xs text-light-secondary-text">{hint}</span>
        )}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <Switch
          checked={checked}
          onChange={(value) => isEditing && onToggle(value)}
          disabled={!isEditing}
        />
        <span className="text-sm text-light-secondary-text">
          {checked ? "Yes" : "No"}
        </span>
      </div>
    </div>
  );

  const addressFields = (
    type: "billingAddress" | "shippingAddress",
    address: SellerAddress,
  ) => (
    <div className="grid grid-cols-1 gap-4">
      <FloatingInput
        label="First Name"
        value={address.firstName}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "firstName", e.target.value)}
      />
      <FloatingInput
        label="Last Name"
        value={address.lastName}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "lastName", e.target.value)}
      />
      <FloatingInput
        label="Street Address"
        value={address.street}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "street", e.target.value)}
      />
      <FloatingInput
        label="City"
        value={address.city}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "city", e.target.value)}
      />
      <FloatingInput
        label="State/Province"
        value={address.state}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "state", e.target.value)}
      />
      <FloatingInput
        label="Zip/Postal Code"
        value={address.zip}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "zip", e.target.value)}
      />
      <FloatingInput
        label="Country"
        value={address.country}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "country", e.target.value)}
      />
      <FloatingInput
        label="Phone"
        value={address.phone}
        readOnly={!isEditing}
        onChange={(e) => updateAddress(type, "phone", e.target.value)}
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={seller.name} backHref="/dashboard/seller">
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
            <Button variant="outline" className="rounded-full">
              Login as Customer
            </Button>
            <Button variant="danger-outline" className="rounded-full">
              Delete Customer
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

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <aside className="bg-white border border-gray-500/20 rounded-2xl w-full lg:w-64 shrink-0 overflow-hidden">
          <div className="px-4 py-4 border-b border-gray-500/20">
            <h3 className="text-sm font-bold text-light-primary-text uppercase tracking-wide">
              Seller Information
            </h3>
          </div>
          <nav className="p-2 flex flex-col">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "text-left text-sm rounded-lg px-3 py-2.5 transition-colors border-l-2",
                    isActive
                      ? "border-primary bg-primary-alpha-16 text-primary-dark font-semibold"
                      : "border-transparent text-light-secondary-text hover:bg-gray-50",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="flex-1 flex flex-col gap-6 w-full min-w-0">
          {activeTab === "customer" && (
            <SectionCard title="Personal Information">
              <div className="rounded-xl border border-gray-500/20 overflow-hidden">
                {[
                  { label: "Last Logged In", value: view.lastLoggedIn },
                  { label: "Account Lock", value: view.accountLock },
                  { label: "Confirmed Email", value: view.confirmedEmail },
                  { label: "Account Created", value: view.accountCreated },
                  { label: "Account Created In", value: view.accountCreatedIn },
                  { label: "Customer Group", value: view.customerGroup },
                ].map((row, index) => (
                  <div
                    key={row.label}
                    className={cn(
                      "grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3",
                      index % 2 === 0 ? "bg-gray-50" : "bg-white",
                    )}
                  >
                    <span className="text-sm text-light-secondary-text">
                      {row.label}
                    </span>
                    <span className="sm:col-span-2 text-sm font-medium text-light-primary-text">
                      {row.value || "-"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-bold text-light-primary-text">
                  Default Billing Address
                </h4>
                <div className="text-sm text-light-secondary-text leading-6 mt-1">
                  <p>
                    {view.billingAddress.firstName}{" "}
                    {view.billingAddress.lastName}
                  </p>
                  <p>{view.billingAddress.street}</p>
                  <p>
                    {view.billingAddress.city}, {view.billingAddress.state},{" "}
                    {view.billingAddress.zip}
                  </p>
                  <p>{view.billingAddress.country}</p>
                </div>
              </div>
            </SectionCard>
          )}

          {activeTab === "account" && (
            <SectionCard title="Account Information">
              <div className="grid grid-cols-1 gap-4">
                <FloatingInput
                  label="Mobile Number"
                  value={view.mobileNumber}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("mobileNumber", e.target.value)}
                />
                <FloatingInput
                  label="Company Legal Name"
                  value={view.companyLegalName}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    updateField("companyLegalName", e.target.value)
                  }
                />
                <FloatingInput
                  label="Associate to Website"
                  value={view.associateWebsite}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    updateField("associateWebsite", e.target.value)
                  }
                />
                <FloatingInput
                  label="What are you looking to sell on Handmark?"
                  value={view.sellCategory}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("sellCategory", e.target.value)}
                />
                <FloatingInput
                  label="Group"
                  value={view.group}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("group", e.target.value)}
                />
                {toggleField(
                  "Disable Automatic Group Change Based on VAT ID",
                  view.disableAutoGroupChange,
                  (value) => updateField("disableAutoGroupChange", value),
                )}
                <FloatingInput
                  label="Name Prefix"
                  value={view.namePrefix}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("namePrefix", e.target.value)}
                />
                <FloatingInput
                  label="First Name"
                  value={view.firstName}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("firstName", e.target.value)}
                />
                <FloatingInput
                  label="Middle Name/Initial"
                  value={view.middleName}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("middleName", e.target.value)}
                />
                <FloatingInput
                  label="Last Name"
                  value={view.lastName}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("lastName", e.target.value)}
                />
                <FloatingInput
                  label="Name Suffix"
                  value={view.nameSuffix}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("nameSuffix", e.target.value)}
                />
                <FloatingInput
                  label="GST Number"
                  value={view.gstNumber}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("gstNumber", e.target.value)}
                />
                <FloatingInput
                  label="Enrollment ID/URN Detail"
                  value={view.enrollmentId}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("enrollmentId", e.target.value)}
                />
                <FloatingInput
                  label="Email"
                  value={view.email}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("email", e.target.value)}
                />
                {toggleField(
                  "Allow remote shopping assistance",
                  view.allowRemoteShopping,
                  (value) => updateField("allowRemoteShopping", value),
                )}
                <FloatingInput
                  label="Date of Birth"
                  type="date"
                  value={view.dateOfBirth}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                />
                <FloatingInput
                  label="Tax/VAT Number"
                  value={view.taxVatNumber}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("taxVatNumber", e.target.value)}
                />
                <FloatingInput
                  label="Who are you"
                  value={view.whoAreYou}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("whoAreYou", e.target.value)}
                />
                <FloatingInput
                  label="Send Welcome Email From"
                  value={view.sendWelcomeEmailFrom}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    updateField("sendWelcomeEmailFrom", e.target.value)
                  }
                />
                <FloatingInput
                  label="Registration Images"
                  value={view.registrationImages}
                  readOnly={!isEditing}
                  onChange={(e) =>
                    updateField("registrationImages", e.target.value)
                  }
                />
                <FloatingInput
                  label="Unique Number"
                  value={view.uniqueNumber}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("uniqueNumber", e.target.value)}
                />
                {toggleField(
                  "Seller Managed by Admin",
                  view.sellerManagedByAdmin,
                  (value) => updateField("sellerManagedByAdmin", value),
                  "When Yes, Products menu is hidden from seller frontend panel.",
                )}
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <FloatingInput
                      label="Set New Password (min 8 chars)"
                      type="password"
                      value={newPassword}
                      disabled={!isEditing}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>
                  <Button
                    variant="info"
                    className="rounded-full shrink-0"
                    disabled={!isEditing || newPassword.length < 8}
                    onClick={() => setNewPassword("")}
                  >
                    Update Password
                  </Button>
                </div>
              </div>
            </SectionCard>
          )}

          {activeTab === "addresses" && (
            <>
              <SectionCard title="Default Billing Address">
                {addressFields("billingAddress", view.billingAddress)}
              </SectionCard>
              <SectionCard title="Default Shipping Address">
                {addressFields("shippingAddress", view.shippingAddress)}
              </SectionCard>
            </>
          )}

          {activeTab === "payment" && (
            <SectionCard title="Payment Information">
              <div className="grid grid-cols-1 gap-4">
                <FloatingInput
                  label="Payment ID"
                  value={view.paymentId}
                  readOnly={!isEditing}
                  onChange={(e) => updateField("paymentId", e.target.value)}
                />
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}
