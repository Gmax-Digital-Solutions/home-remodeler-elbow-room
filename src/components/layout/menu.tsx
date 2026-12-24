"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { phoneHref, site } from "@/config/site";
import { Fit } from "@/components/fit/fit";
import { BookButton } from "@/components/ui/book-button";

/** The full-screen menu on phones and tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  return (
    <div className="shrink-0 nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="btn btn-small w-27.5"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu"
      >
        <div className="flex min-h-full flex-col px-gutter pt-3.25 pb-8">
          <button type="button" onClick={close} className="btn btn-small w-27.5 self-end">
            Close
          </button>
          <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-3 py-7">
            {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
              <Link key={l.href} href={l.href} onClick={close}>
                <Fit
                  as="span"
                  max={1.5}
                  lines={[l.label]}
                  className="block text-[min(17vw,11.5dvh)]"
                />
              </Link>
            ))}
          </nav>
          <BookButton onClick={close} className="w-full" />
          <a
            href={phoneHref}
            className="mt-3 self-center py-2.5 font-semibold underline underline-offset-4"
          >
            Or call {site.contact.phone}
          </a>
        </div>
      </dialog>
    </div>
  );
}
