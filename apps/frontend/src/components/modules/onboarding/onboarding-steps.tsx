"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BusinessDetailsForm, {
  type BusinessDetailsValues,
} from "./forms/business-details-form";
import PersonalDetailsForm, {
  type PersonalDetailsValues,
} from "./forms/personal-details-form";
import SellerInformationForm, {
  type SellerInformationValues,
} from "./forms/seller-information-form";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEPS = ["Personal details", "Seller Information", "Business Details"];

function Stepper({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-start">
      {STEPS.map((title, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isLast = index === STEPS.length - 1;
        return (
          <div key={title} className="flex items-start">
            <div className="flex w-24 flex-col items-center gap-2">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors",
                  isCurrent || isCompleted
                    ? "border-primary bg-primary text-white"
                    : "border-gray-300 bg-white text-gray-400",
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={cn(
                  "text-center text-xs leading-tight",
                  isCurrent || isCompleted
                    ? "font-medium text-primary"
                    : "text-gray-400",
                )}
              >
                {title}
              </span>
            </div>
            {!isLast && (
              <div
                className={cn(
                  "mt-3.5 h-0.5 w-8 sm:w-12",
                  isCompleted ? "bg-primary" : "bg-gray-200",
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function OnboardingSteps() {
  const [currentStep, setCurrentStep] = useState(0);

  const [personalDetails, setPersonalDetails] = useState<PersonalDetailsValues>(
    {
      email: "",
      companyName: "",
      whoAreYou: "",
      referralCode: "",
    },
  );
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [sellerInformation, setSellerInformation] =
    useState<SellerInformationValues>({
      storeName: "",
      category: "",
      files: [],
    });
  const [businessDetails, setBusinessDetails] = useState<BusinessDetailsValues>(
    {
      legalBusinessName: "",
      hasGst: "",
      gstNumber: "",
      state: "",
      address: "",
      cityTown: "",
      pincode: "",
      sameAsCurrent: "",
      ownerPanCard: null,
      companyPanCard: null,
      pickupAddressProof: null,
      adharFront: null,
      adharBack: null,
      bankDetail: null,
      upiId: "",
      upiHandle: "@sbi",
    },
  );

  const isPersonalDetailsValid =
    EMAIL_REGEX.test(personalDetails.email.trim()) &&
    personalDetails.companyName.trim().length > 0 &&
    personalDetails.whoAreYou.trim().length > 0 &&
    agreedToPrivacy;

  const isSellerInformationValid =
    sellerInformation.storeName.trim().length > 2 &&
    sellerInformation.category.trim().length > 0 &&
    sellerInformation.files.length > 0;

  const isBusinessDetailsValid =
    businessDetails.legalBusinessName.trim().length > 0 &&
    businessDetails.hasGst !== "" &&
    (      businessDetails.hasGst === "no" ||
      businessDetails.gstNumber.trim().length > 0) &&
    businessDetails.state.trim().length > 0 &&
    businessDetails.address.trim().length > 0 &&
    businessDetails.cityTown.trim().length > 0 &&
    businessDetails.pincode.trim().length > 0 &&
    businessDetails.sameAsCurrent !== "" &&
    businessDetails.ownerPanCard !== null &&
    businessDetails.adharFront !== null &&
    businessDetails.adharBack !== null &&
    businessDetails.bankDetail !== null &&
    businessDetails.pickupAddressProof !== null;

  const isLastStep = currentStep === STEPS.length - 1;

  const isCurrentStepValid =
    currentStep === 0
      ? isPersonalDetailsValid
      : currentStep === 1
        ? isSellerInformationValid
        : isBusinessDetailsValid;

  const goNext = () => {
    if (!isCurrentStepValid) return;
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  };
  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleDone = () => {
    if (!isBusinessDetailsValid) return;
    // submission logic goes here
  };

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-light-secondary-text">
          <span>Registration Seller ?</span>
          <Link
            href="/login"
            className="rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-white hover:bg-primary-dark"
          >
            Login
          </Link>
        </div>
        <Stepper currentStep={currentStep} />
      </div>

      <div className="mt-8 flex flex-col gap-6">
        {currentStep === 0 && (
          <>
            <PersonalDetailsForm
              values={personalDetails}
              onChange={setPersonalDetails}
            />
            <label className="flex items-center gap-2 text-sm text-light-secondary-text">
              <input
                type="checkbox"
                checked={agreedToPrivacy}
                onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 accent-primary"
              />
              <span>
                I have read and agree to the{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy
                </Link>
              </span>
            </label>
          </>
        )}

        {currentStep === 1 && (
          <SellerInformationForm
            values={sellerInformation}
            onChange={setSellerInformation}
          />
        )}

        {currentStep === 2 && (
          <BusinessDetailsForm
            values={businessDetails}
            onChange={setBusinessDetails}
          />
        )}

        <div className="flex w-full items-center justify-end gap-4">
          <Button
            className="w-full max-w-32"
            variant={"outline"}
            onClick={goBack}
            disabled={currentStep === 0}
          >
            {isLastStep ? "Previous" : "Back"}
          </Button>
          {isLastStep ? (
            <Button
              className="w-full max-w-32"
              onClick={handleDone}
              disabled={!isBusinessDetailsValid}
            >
              Done
            </Button>
          ) : (
            <Button
              className="w-full max-w-32"
              onClick={goNext}
              disabled={!isCurrentStepValid}
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
