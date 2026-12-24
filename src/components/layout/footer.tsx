import Link from "next/link";
import { isDemo } from "@/config/env";
import { bookHref, phoneHref, site } from "@/config/site";
import { footer } from "@/content/footer";
import { BigName, DemoNote, Fill } from "@/components/demo/company";

const link = "py-1.5 underline underline-offset-4 hover:decoration-3";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="px-gutter pt-[clamp(44px,5vw,90px)] pb-24 on-ink">
      <Link href="/" className="block">
        <BigName />
        <span className="sr-only">, home</span>
      </Link>
      <div className="mt-10 grid gap-x-15 gap-y-7.5 wide:grid-cols-[1.3fr_1fr_1fr]">
        <p className="max-w-[22em]">
          <Fill text={footer.line} />
        </p>
        <address className="not-italic">
          <a href={phoneHref} className={`inline-block ${link}`}>
            {contact.phone}
          </a>
          <br />
          {contact.street}, <Fill text="{city}" />, {contact.state}
          <br />
          {contact.state} license {contact.license}
        </address>
        <nav aria-label="Footer" className="flex flex-col items-start">
          {[
            ...site.nav,
            { label: site.book.label, href: bookHref },
            { label: "Privacy", href: "/privacy" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={link}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mt-8.5 max-w-[58em] text-fine">
        {isDemo ? <DemoNote /> : `© ${new Date().getFullYear()} ${site.name}`}
      </p>
    </footer>
  );
}
