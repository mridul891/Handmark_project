"use client";

import CustomFloatingSelect from "@/components/ui/custom-floating-select";
import { FloatingInput } from "@/components/ui/floating-input";

const WHO_ARE_YOU_OPTIONS = [
  { label: "An Artisan", value: "An Artisan" },
  { label: "A Manufacturer", value: "A Manufacturer" },
  { label: "A Wholesaler", value: "A Wholesaler" },
  { label: "A Retailer", value: "A Retailer" },
  { label: "A Distributor", value: "A Distributor" },
  { label: "A Reseller", value: "A Reseller" },
];

export interface PersonalDetailsValues {
  email: string;
  companyName: string;
  whoAreYou: string;
  referralCode: string;
}

interface PersonalDetailsFormProps {
  values: PersonalDetailsValues;
  onChange: (values: PersonalDetailsValues) => void;
}

export default function PersonalDetailsForm({
  values,
  onChange,
}: PersonalDetailsFormProps) {
  const update = (patch: Partial<PersonalDetailsValues>) =>
    onChange({ ...values, ...patch });

  return (
    <form className="flex w-full flex-col gap-4">
      <div className="grid gap-4 grid-cols-2 ">
        <FloatingInput
          type="email"
          label="Email *"
          required
          value={values.email}
          onChange={(e) => update({ email: e.target.value })}
        />
        <FloatingInput
          type="text"
          label="Company Legal Name *"
          required
          value={values.companyName}
          onChange={(e) => update({ companyName: e.target.value })}
        />
      </div>

      <div className="grid gap-4 grid-cols-2">
        <CustomFloatingSelect
          label="Who are you? *"
          options={WHO_ARE_YOU_OPTIONS}
          value={values.whoAreYou}
          onChange={(val) => update({ whoAreYou: val })}
          allowCustom
        />
        <FloatingInput
          type="text"
          label="Seller Referral Code"
          value={values.referralCode}
          onChange={(e) => update({ referralCode: e.target.value })}
        />
      </div>
    </form>
  );
}
