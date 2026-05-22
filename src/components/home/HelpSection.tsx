import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";

import { Button } from "@/components/ui/button";

export default function HelpSection() {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="
            relative overflow-hidden rounded-2xl
            bg-emerald-50/40
            px-6 py-12 sm:px-10 md:py-16
          "
          style={{
            backgroundImage: "url('/leaf-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Subtle white overlay so text stays readable on the leaves */}
          <div className="absolute inset-0 bg-white/40" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold text-slate-700 sm:text-3xl lg:text-4xl">
              সাহায্য প্রয়োজন?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              যেকোন জিজ্ঞাসা ও অর্ডারজনিত সমস্যায় কল করুন আমাদের হেল্পলাইনে
              অথবা নক করুন আমাদের হোয়াটসঅ্যাপ বা ফেসবুক পেজে। আমরা আছি সকাল ১০
              টা থেকে রাত ৮ টা পর্যন্ত আপনার সেবায়।
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                className="h-12 rounded-lg bg-emerald-500 px-6 text-base font-bold text-white hover:bg-emerald-600"
              >
                <Link href="tel:+8801753492987">
                  <PhoneCall className="mr-2 size-5" />
                  হেল্পলাইন
                </Link>
              </Button>

              <Button
                asChild
                size="icon"
                className="size-12 rounded-lg bg-slate-500 text-white hover:bg-slate-600"
              >
                <Link
                  href="https://wa.me/8801753492987"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="size-5" />
                </Link>
              </Button>

              <Button
                asChild
                size="icon"
                className="size-12 rounded-lg bg-slate-500 text-white hover:bg-slate-600"
              >
                <Link
                  href="https://m.me/ecoeats"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Messenger"
                >
                  <FaFacebookMessenger className="size-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
