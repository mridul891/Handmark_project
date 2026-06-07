import OnboardingSteps from "./onboarding-steps";

interface OnboardingViewPropsTypes {
  id: string;
  page: number;
}

export default async function OnboardingView({
  id,
  page,
}: OnboardingViewPropsTypes) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-10">
      <div className="mb-6 flex flex-col items-center">
        <h1 className="text-2xl font-semibold text-light-primary-text">
          Seller Registration
        </h1>
        <span className="mt-2 h-0.5 w-40 rounded-full bg-primary" />
      </div>

      <div className="w-full max-w-3xl rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8">
        <OnboardingSteps />
      </div>
    </div>
  );
}
