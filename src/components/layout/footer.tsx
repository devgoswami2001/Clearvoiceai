import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { Logo } from "../icons/logo";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <Logo />
          <p className="max-w-xs text-center text-sm text-muted-foreground md:text-left">
            {siteConfig.tagline}
          </p>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 md:ml-auto md:max-w-sm">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold">Product</h4>
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold">Legal</h4>
            <Link href="/privacy" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms of Service
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold">Community</h4>
             <Link href={siteConfig.contact.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Twitter / X
            </Link>
             <Link href="/support" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Support Us
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/40 py-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
