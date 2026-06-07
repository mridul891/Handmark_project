import Image from "next/image";
import Link from "next/link";
import GoogleIcon from "@/assets/icons/google.svg";
import { ROUTES } from "@/config/routes";

export default async function LoginView() {
	return (
		<div>
			{/* Logos & Illustration */}
			<div className="flex flex-col items-center justify-center mb-8">
				<Link href={ROUTES.ROOT} className="mb-8">
					<Image src={"/logo.svg"} alt="Handmark Logo" width={150} height={50} className="h-10 w-auto" />
				</Link>
				<h1 className="text-2xl font-public-sans  font-bold text-light-primary-text mb-2">Welcome Back</h1>
				<p className="text-gray-600 font-public-sans text-sm">
					Log in with your google account to access your dashboard.
				</p>
			</div>

			{/* Social Login */}

			<button
				type="button"
				className="flex w-full items-center font-bold h-12 text-light-primary-text font-public-sans justify-center gap-2 py-3 px-4 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-colors"
			>
				<Image src={GoogleIcon} priority alt="Google Icon" width={20} height={20} className="w-auto h-auto" />
				Continue with Google
			</button>
		</div>
	);
}
