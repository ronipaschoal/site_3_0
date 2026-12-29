"use client";

import { useRef } from "react";

type Props = {
  label: string;
  open: string;
  close: string;
  links: { href: string; label: string }[];
};

/** Phone navigation: a button in the header that opens a full sheet. */
export default function Menu({ label, open, close, links }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = "h-11 rounded-full px-5 font-bold";

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={`${button} bg-sun text-ground`}
        onClick={() => dialog.current?.showModal()}
      >
        {open}
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ground text-pale"
      >
        <nav aria-label={label} className="flex h-full flex-col justify-end p-5 pb-12">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => dialog.current?.close()}
                  className="block py-2 font-display text-6xl leading-none font-extrabold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={`${button} fixed top-2.5 right-5 bg-sun text-ground`}
          onClick={() => dialog.current?.close()}
        >
          {close}
        </button>
      </dialog>
    </div>
  );
}
