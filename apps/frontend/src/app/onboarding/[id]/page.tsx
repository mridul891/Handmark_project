import OnboardingView from "@/components/modules/onboarding/onboarding-view";

interface OnboardingPagePropsTypes {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function OnboardingPage({
  params,
  searchParams,
}: OnboardingPagePropsTypes) {
  const { id } = await params;
  const { page } = await searchParams;

  return <OnboardingView id={id} page={Number(page || "1")} />;
}
