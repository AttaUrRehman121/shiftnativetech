export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for ShiftNativeTech",
};

export default function PrivacyPage() {
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>Last updated: {new Date().toLocaleDateString("en-US")}</p>
        <p>
          ShiftNativeTech respects your privacy. We collect information you provide
          when you contact us, subscribe to our newsletter, or use our services.
        </p>
        <p>
          We use this information to respond to your inquiries, send newsletters,
          and improve our services. We do not sell your data to third parties.
        </p>
        <p>
          For questions about this policy, please contact us through our contact
          page.
        </p>
      </div>
    </div>
  );
}
