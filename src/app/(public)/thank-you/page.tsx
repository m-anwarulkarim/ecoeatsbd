import Link from "next/link";
import { CheckCircle2, Home, PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-50 px-4 py-12">
      <div className="w-full max-w-2xl text-center">
        {/* Success Icon */}
        <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-emerald-100 sm:size-28">
          <CheckCircle2
            className="size-14 text-emerald-500 sm:size-16"
            strokeWidth={2}
          />
        </div>

        {/* Title */}
        <h1 className="mt-6 text-3xl font-extrabold text-slate-800 sm:text-4xl lg:text-5xl">
          ধন্যবাদ!
        </h1>

        <p className="mt-3 text-xl font-bold text-emerald-500 sm:text-2xl">
          আপনার অর্ডার সফলভাবে গ্রহণ করা হয়েছে
        </p>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
          আমাদের প্রতিনিধি অতি শীঘ্রই আপনার সাথে যোগাযোগ করবেন অর্ডার নিশ্চিত
          করার জন্য। অনুগ্রহ করে আপনার ফোন কাছে রাখুন।
        </p>

        {/* Order Info Card */}
        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">যেকোনো প্রয়োজনে কল করুন</p>
          <Link
            href="tel:+8801753492987"
            className="mt-2 inline-flex items-center gap-2 text-xl font-bold text-emerald-500 hover:text-emerald-600 sm:text-2xl"
          >
            <PhoneCall className="size-5" />
            +৮৮০ ১৭৫৩ ৪৯২৯৮৭
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            className="h-12 rounded-lg bg-emerald-500 px-6 text-base font-bold text-white hover:bg-emerald-600"
          >
            <Link href="/">
              <Home className="mr-2 size-5" />
              হোম পেজে ফিরে যান
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-12 rounded-lg border-emerald-500 px-6 text-base font-bold text-emerald-500 hover:bg-emerald-50 hover:text-emerald-600"
          >
            <Link href="/#contact">আরো অর্ডার করুন</Link>
          </Button>
        </div>

        {/* Bottom Note */}
        <p className="mt-10 text-xs italic text-slate-400 sm:text-sm">
          সকাল ১০ টা থেকে রাত ৮ টা পর্যন্ত আমরা আপনার সেবায় আছি
        </p>
      </div>
    </main>
  );
}
