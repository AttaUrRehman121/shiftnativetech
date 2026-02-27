import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-bold">
              ShiftNativeTech
            </Link>
            <p className="text-sm text-muted-foreground mt-3 max-w-xs">
              Stories, news, and perspectives on technology, design, and the future of creative work.
            </p>
            <p className="text-sm text-muted-foreground mt-6">
              © {currentYear} ShiftNativeTech. All rights reserved.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Navigate
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/blog?category=ai" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  AI
                </Link>
              </li>
              <li>
                <Link href="/blog?category=business" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Business
                </Link>
              </li>
              <li>
                <Link href="/blog?category=engineering" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Engineering
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Subscribe
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get the best stories delivered to your inbox.
            </p>
            <Link href="/#newsletter">
              <span className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
                Join newsletter
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
