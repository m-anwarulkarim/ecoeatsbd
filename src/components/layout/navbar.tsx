"use client";

import Link from "next/link";
import { Menu, ShoppingBag, Sprout, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const navItems = [
  { label: "পরিচিতি", href: "#about" },
  { label: "পার্থক্য", href: "#difference" },
  { label: "ফিচারস", href: "#features" },
  { label: "রিভিউ", href: "#reviews" },
  { label: "জিজ্ঞাসা", href: "#faq" },
  { label: "গ্যালারী", href: "#gallery" },
  { label: "যোগাযোগ", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-t-[3px] border-slate-800 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Sprout className="size-6" />
            </div>

            <span className="text-2xl font-bold text-emerald-500 sm:text-3xl">
              ইকোটিস
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-lg font-semibold text-slate-700 transition hover:text-emerald-500"
              >
                {item.label}
              </Link>
            ))}

            <Link href={"#contact"}>
              {" "}
              <Button className="h-12 rounded-lg bg-emerald-500 px-6 text-base font-bold text-white hover:bg-emerald-600">
                <ShoppingBag className="mr-2 size-5" />
                অর্ডার করুন
              </Button>
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
          >
            <Menu className="size-6" />
          </button>
        </nav>
      </header>

      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`
          fixed right-0 top-0 z-[70] h-screen w-[280px] bg-white shadow-2xl
          transition-transform duration-300 ease-in-out lg:hidden
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex h-20 items-center justify-between border-b px-5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2"
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Sprout className="size-5" />
            </div>

            <span className="text-xl font-bold text-emerald-500">ইকোটিস</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-2 p-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-600"
            >
              {item.label}
            </Link>
          ))}

          <Button
            onClick={() => setOpen(false)}
            className="mt-4 h-12 w-full rounded-lg bg-emerald-500 text-base font-bold text-white hover:bg-emerald-600"
          >
            <ShoppingBag className="mr-2 size-5" />
            অর্ডার করুন
          </Button>
        </div>
      </aside>
    </>
  );
}
