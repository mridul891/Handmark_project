"use client";

import { Check, UploadCloud, X } from "lucide-react";
import { useRef } from "react";
import CustomFloatingSelect from "@/components/ui/custom-floating-select";
import { FloatingInput } from "@/components/ui/floating-input";

const SELL_CATEGORY_OPTIONS = [
  { label: "Clothing", value: "Clothing" },
  { label: "Jewellery", value: "Jewellery" },
  { label: "Home and Living", value: "Home and Living" },
  { label: "Bags and Purses", value: "Bags and Purses" },
  { label: "Footwear", value: "Footwear" },
  { label: "Accessories", value: "Accessories" },
  { label: "Art and Collectibles", value: "Art and Collectibles" },
  { label: "Pooja Essentials", value: "Pooja Essentials" },
  { label: "Bath and Beauty", value: "Bath and Beauty" },
  { label: "Toys and Games", value: "Toys and Games" },
  { label: "Craft Supplies and Tools", value: "Craft Supplies and Tools" },
  { label: "Kids", value: "Kids" },
  { label: "Wedding Decor", value: "Wedding Decor" },
  { label: "Corporate Gifting", value: "Corporate Gifting" },
];

export interface SellerInformationValues {
  storeName: string;
  category: string;
  files: File[];
}

interface SellerInformationFormProps {
  values: SellerInformationValues;
  onChange: (values: SellerInformationValues) => void;
}

export default function SellerInformationForm({
  values,
  onChange,
}: SellerInformationFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    onChange({ ...values, files: [...values.files, ...Array.from(fileList)] });
  };

  const removeFile = (index: number) => {
    onChange({
      ...values,
      files: values.files.filter((_, i) => i !== index),
    });
  };

  return (
    <form className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1">
        <FloatingInput
          type="text"
          label="Store Business Name *"
          required
          value={values.storeName}
          onChange={(e) => onChange({ ...values, storeName: e.target.value })}
        />
        {values.storeName.trim().length > 2 && (
          <span className="flex items-center gap-1 pl-1 text-xs text-success">
            <Check className="h-3.5 w-3.5" />
            Congratulations! Shop name is available
          </span>
        )}
      </div>

      <CustomFloatingSelect
        label="What are you looking to sell on Handmark? *"
        options={SELL_CATEGORY_OPTIONS}
        value={values.category}
        onChange={(val) => onChange({ ...values, category: val })}
        allowCustom
      />

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-light-secondary-text">
          Upload Product Photos *
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            onDrop={(e) => {
              e.preventDefault();
              handleFiles(e.dataTransfer.files);
            }}
            onDragOver={(e) => e.preventDefault()}
            className="flex min-h-[150px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gray-500/30 bg-white p-6 text-center transition-colors hover:bg-gray-50"
          >
            <UploadCloud className="h-8 w-8 text-light-secondary-text" />
            <span className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-white">
              Browse
            </span>
            <p className="text-xs text-light-secondary-text">
              drag and drop here
            </p>
            <p className="text-[11px] text-light-disabled-text">
              File supported jpeg, png, jpg only
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".jpeg,.jpg,.png"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </button>

          <div className="flex flex-col gap-2 rounded-xl border border-gray-500/20 bg-white p-4">
            <p className="text-sm font-medium text-light-secondary-text">
              Uploaded Files
            </p>
            {values.files.length === 0 ? (
              <p className="text-xs text-light-disabled-text">
                No files uploaded yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {values.files.map((file, index) => (
                  <li
                    key={`${file.name}-${file.size}-${file.lastModified}`}
                    className="flex items-center justify-between gap-2 rounded-md bg-gray-50 px-2 py-1.5"
                  >
                    <span className="truncate text-xs text-light-secondary-text">
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-light-secondary-text hover:text-error"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
