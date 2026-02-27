import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contact ShiftNativeTech",
};

export default function ContactPage() {
  return (
    <div className="container max-w-xl py-16">
      <h1 className="text-4xl font-bold mb-4">Contact</h1>
      <p className="text-muted-foreground mb-12">
        Have a project in mind? Get in touch.
      </p>
      <ContactForm />
    </div>
  );
}
