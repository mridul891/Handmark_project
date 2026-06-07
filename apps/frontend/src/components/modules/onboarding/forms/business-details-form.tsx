"use client";

import Link from "next/link";
import { useRef } from "react";
import { FloatingInput } from "@/components/ui/floating-input";
import { FloatingTextarea } from "@/components/ui/floating-textarea";
import { cn } from "@/lib/utils";

const UPI_HANDLE_OPTIONS = [
  "@sbi",
  "@oksbi",
  "@okhdfcbank",
  "@okicici",
  "@okaxis",
  "@ybl",
  "@paytm",
  "@apl",
];

export interface BusinessDetailsValues {
  legalBusinessName: string;
  hasGst: "yes" | "no" | "";
  gstNumber: string;
  state: string;
  address: string;
  cityTown: string;
  pincode: string;
  sameAsCurrent: "yes" | "no" | "";
  ownerPanCard: File | null;
  companyPanCard: File | null;
  pickupAddressProof: File | null;
  adharFront: File | null;
  adharBack: File | null;
  bankDetail: File | null;
  upiId: string;
  upiHandle: string;
}

interface BusinessDetailsFormProps {
  values: BusinessDetailsValues;
  onChange: (values: BusinessDetailsValues) => void;
}

function FileField({
  label,
  required,
  file,
  onSelect,
  accept = ".jpeg,.jpg,.png,.pdf",
  className,
}: {
  label: string;
  required?: boolean;
  file: File | null;
  onSelect: (file: File | null) => void;
  accept?: string;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <p className="text-xs font-semibold uppercase tracking-wide text-light-secondary-text">
        {label}
        {required && <span className="text-error"> *</span>}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="shrink-0 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-xs font-medium text-light-secondary-text hover:bg-gray-100"
        >
          Choose file
        </button>
        <span className="truncate text-xs text-light-disabled-text">
          {file ? file.name : "No file chosen"}
        </span>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onSelect(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}

function RadioGroup({
  name,
  value,
  onChange,
}: {
  name: string;
  value: "yes" | "no" | "";
  onChange: (val: "yes" | "no") => void;
}) {
  return (
    <div className="flex items-center gap-6">
      {(["yes", "no"] as const).map((option) => (
        <label
          key={option}
          className="flex cursor-pointer items-center gap-2 text-sm text-light-secondary-text capitalize"
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="h-4 w-4 accent-primary"
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export default function BusinessDetailsForm({
  values,
  onChange,
}: BusinessDetailsFormProps) {
  const update = (patch: Partial<BusinessDetailsValues>) =>
    onChange({ ...values, ...patch });

  return (
    <form className="flex w-full flex-col gap-5">
      <FloatingInput
        type="text"
        label="Legal Business Name *"
        required
        value={values.legalBusinessName}
        onChange={(e) => update({ legalBusinessName: e.target.value })}
      />

      <div className="flex flex-col gap-2">
        <p className="text-sm text-light-secondary-text">
          Do you have a GST number?
        </p>
        <RadioGroup
          name="hasGst"
          value={values.hasGst}
          onChange={(val) => update({ hasGst: val })}
        />
      </div>

      {values.hasGst === "yes" && (
        <FloatingInput
          type="text"
          label="GST Number *"
          required
          value={values.gstNumber}
          onChange={(e) => update({ gstNumber: e.target.value })}
        />
      )}

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-light-secondary-text">
          Current Address
        </p>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <FloatingInput
              type="text"
              label="State"
              value={values.state}
              onChange={(e) => update({ state: e.target.value })}
            />
            <FloatingInput
              type="text"
              label="City Town"
              value={values.cityTown}
              onChange={(e) => update({ cityTown: e.target.value })}
            />
            <FloatingInput
              type="text"
              label="Pincode"
              value={values.pincode}
              onChange={(e) => update({ pincode: e.target.value })}
            />
          </div>
          <FloatingTextarea
            label="Address / Mention Village"
            className="h-full min-h-[160px]"
            value={values.address}
            onChange={(e) => update({ address: e.target.value })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm text-light-secondary-text">
          Is your permanent residence same as current residence?
        </p>
        <RadioGroup
          name="sameAsCurrent"
          value={values.sameAsCurrent}
          onChange={(val) => update({ sameAsCurrent: val })}
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-gray-100 pt-5">
        <div>
          <p className="text-sm font-semibold text-light-primary-text">
            Need Following Information For Approval
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <FileField
            label="Owner's PAN Card"
            required
            file={values.ownerPanCard}
            onSelect={(file) => update({ ownerPanCard: file })}
          />

          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-light-secondary-text">
              Adhar Card<span className="text-error"> *</span>
            </p>
            <div className="grid grid-cols-2 gap-3">
              <FileField
                label="Adhar Front"
                file={values.adharFront}
                onSelect={(file) => update({ adharFront: file })}
              />
              <FileField
                label="Adhar Back"
                file={values.adharBack}
                onSelect={(file) => update({ adharBack: file })}
              />
            </div>
          </div>

          <FileField
            label="Company PAN Card"
            file={values.companyPanCard}
            onSelect={(file) => update({ companyPanCard: file })}
          />

          <FileField
            label="Bank Detail"
            required
            file={values.bankDetail}
            onSelect={(file) => update({ bankDetail: file })}
          />

          <FileField
            label="Pick Up Address Proof"
            required
            file={values.pickupAddressProof}
            onSelect={(file) => update({ pickupAddressProof: file })}
          />

          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-light-secondary-text">
              Payment Details (UPI Details)
            </p>
            <div className="flex items-stretch gap-2">
              <input
                type="text"
                placeholder="UPI ID"
                value={values.upiId}
                onChange={(e) => update({ upiId: e.target.value })}
                className="w-full rounded-xl border border-gray-500/20 px-3.5 py-2 text-sm text-light-primary-text focus:border-primary focus:outline-none"
              />
              <select
                value={values.upiHandle}
                onChange={(e) => update({ upiHandle: e.target.value })}
                className="rounded-xl border border-gray-500/20 bg-white px-2 text-sm text-light-secondary-text focus:border-primary focus:outline-none"
              >
                {UPI_HANDLE_OPTIONS.map((handle) => (
                  <option key={handle} value={handle}>
                    {handle}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm text-light-secondary-text">
        Back to login?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Login
        </Link>
      </div>
    </form>
  );
}
