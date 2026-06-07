"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FloatingInput } from "@/components/ui/floating-input";
import { ROUTES } from "@/config/routes";

export default function SellerSignupForm() {
  return (
    <form className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingInput type="text" name="name" label="Full Name *" required />
        <FloatingInput
          type="number"
          name="mobile"
          label="Mobile Number *"
          min={0}
          maxLength={10}
          minLength={10}
          required
        />
      </div>
      <div>
        <Checkbox />
        <label
          htmlFor="terms"
          className="ml-2 text-sm font-medium text-gray-900"
        >
          I agree to the{" "}
          <Link href="#" className="text-blue-400 hover:underline">
            Terms and Conditions
          </Link>
        </label>
      </div>
      <div className="flex w-full justify-end items-center">
        <Button className="max-w-1/3">Sign Up</Button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-500/20"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-light-secondary-text">OR</span>
        </div>
      </div>

      <div>
        Already have an account?{" "}
        <Link
          href={ROUTES.AUTH.SELLER.LOGIN}
          className="text-blue-400 hover:underline"
        >
          Log In
        </Link>
      </div>
    </form>
  );
}
