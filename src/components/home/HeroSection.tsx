import { CheckCircle, PhoneCall, ShoppingCart } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { Button } from "@/components/ui/button";

const items = [
  "গরুর মাংস",
  "হাঁসের মাংস",
  "মাছ",
  "নিহারী",
  "খাসির মাংস",
  "মুড়ো ঘন্ট",
  "সবজি",
  "হালিম",
  "মুরগির মাংস",
  "ভুনা তরকারি",
  "খিচুড়ি",
  "চটপটি",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-8 md:py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:px-8">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <h1 className="text-3xl font-extrabold leading-tight text-emerald-500 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            খুলনার বিখ্যাত চুইঝাল!
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
            দৈনিক একইঘেয়েমি রান্না খেতে খেতে বিরক্ত? রান্নায় এমন কিছু ব্যবহার
            করতে চান যেন রান্নার স্বাদ হয় আরো স্পেশাল? প্রতিদিনের রান্নায়
            টুইস্ট আনতে রান্নায় ব্যবহার করুন &ldquo;চুইঝাল&rdquo;। ঝাঁঝালো ঝাঁঝ
            যুক্ত এই মসলা রান্নায় মিশে দারুন স্বাদ তৈরি করে। যেকোন রান্নায় যোগ
            করে এক অতুলনীয় ফ্লেভার। বিভিন্ন মুখরোচক খাবারকে আরো বেশি মুখরোচক
            করে তোলে এই চুইঝাল। যেসব রান্নায় ব্যবহার করা যায়:
          </p>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:gap-x-8">
            {items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-base font-medium text-slate-400 lg:text-lg"
              >
                <CheckCircle className="size-5 shrink-0 fill-slate-400 text-white" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-5">
              <div className="flex gap-1 text-2xl text-amber-500">
                {"★★★★★".split("").map((star, index) => (
                  <span key={index}>{star}</span>
                ))}
              </div>

              <p className="mt-2 max-w-sm text-sm font-semibold leading-6 text-amber-500 lg:text-base">
                ৩০,০০০ হাজারেরও অধিক গ্রাহকের কাছে
                <br className="hidden sm:block" /> আমরা চুই ঝাল পৌঁছে দিয়েছি!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button className="h-12 rounded-lg bg-emerald-500 px-6 text-base font-bold text-white hover:bg-emerald-600 lg:h-12">
                <ShoppingCart className="mr-2 size-5" />
                অর্ডার করুন
              </Button>

              <Button
                size="icon"
                className="size-12 rounded-lg bg-slate-500 text-white hover:bg-slate-600"
              >
                <FaWhatsapp className="size-5" />
              </Button>

              <Button
                size="icon"
                className="size-12 rounded-lg bg-slate-500 text-white hover:bg-slate-600"
              >
                <PhoneCall className="size-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Right Video */}
        <div className="order-1 mx-auto w-full max-w-[480px] lg:order-2 lg:ml-auto">
          <div className="overflow-hidden rounded-2xl bg-black shadow-xl">
            <iframe
              className="aspect-[4/5] w-full"
              src="https://www.youtube.com/embed/8ujBWuUa-l0"
              title="চুইঝাল রান্না ভিডিও"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
