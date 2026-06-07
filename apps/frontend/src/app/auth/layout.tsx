export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-primary justify-center items-center lg:p-10 p-5 min-h-screen">
      <div className="bg-white rounded-3xl lg:p-10 p-5 w-full max-w-2xl mx-auto">
        {children}
      </div>
    </div>
  );
}
