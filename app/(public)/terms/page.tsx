export const metadata = {
  title: "Terms of Service",
  description: "Terms of service for ShiftNativeTech",
};

export default function TermsPage() {
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>Last updated: {new Date().toLocaleDateString("en-US")}</p>
        <p>
          By using this website and our services, you agree to these terms. Our
          content is provided for informational purposes. We reserve the right to
          modify these terms at any time.
        </p>
        <p>
          For specific agreements regarding projects or services, please refer to
          your contract with us.
        </p>
      </div>
    </div>
  );
}
