import Image from "next/image";
import Link from "next/link";

import { ROUTES } from "@/config/routes";
import SellerSignupForm from "./signup-form";

export default async function SignupView() {
  return (
    <div className="flex flex-col gap-4">
      {/* Logos & Illustration */}
      <div className="flex flex-col items-center justify-center  gap-4 ">
        <Link href={ROUTES.ROOT} className="">
          <Image
            src={"../logo.svg"}
            alt="Handmark Logo"
            width={150}
            height={50}
            className="h-10 w-auto"
          />
        </Link>
        <h1 className="text-2xl font-public-sans  font-bold text-light-primary-text mb-2">
          Seller Registration
        </h1>
      </div>

      <SellerSignupForm />
    </div>
  );
}
