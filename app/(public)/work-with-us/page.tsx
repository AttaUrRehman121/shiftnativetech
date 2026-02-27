import LeadForm from "@/components/work-with-us/LeadForm";

export const metadata = {
  title: "Work With Us",
  description:
    "Get in touch with ShiftNativeTech. Tell us about your goals and we'll help you build or scale your software.",
};

export default function WorkWithUsPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-20">
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Work With Us
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Tell us about your goals. We&apos;ll get back to you within 24 hours.
        </p>
      </div>
      <LeadForm />
    </div>
  );
}
