import Image from "next/image";
import { BadgeCheck, Crown, RefreshCcw, Truck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BadgeCheck,
    title: "অথেন্টিক প্রোডাক্ট",
    description:
      "আমাদের কাছে পাচ্ছেন সেরা স্বাদ যুক্ত খুলনার অথেন্টিক দেশীয় চুইঝাল",
  },
  {
    icon: Crown,
    title: "প্রিমিয়াম কোয়ালিটি",
    description:
      "বেওলার বা অপরিষ্কার নয়, আমরা দিচ্ছি বাছাইকৃত প্রিমিয়াম কোয়ালিটির চুইঝাল",
  },
  {
    icon: RefreshCcw,
    title: "রিফান্ড পলিসি",
    description:
      "যেকোনো ত্রুটিপূর্ণ পণ্যের ক্ষেত্রে থাকছে পণ্য অথবা টাকা রিফান্ড সুবিধা",
  },
  {
    icon: Truck,
    title: "ক্যাশ অন ডেলিভারী",
    description:
      "আমাদের রয়েছে পণ্য হাতে পেয়ে তারপর টাকা পরিশোধ করার সুব্যবস্থা",
  },
];

export default function WhyUsSection() {
  return (
    <section className="bg-white py-14 md:py-20 " id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-center text-3xl font-extrabold text-emerald-500 sm:text-4xl lg:text-5xl">
          কেন আমাদেরই সেরা
        </h2>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-14 sm:gap-6 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="
                  group border-0 bg-white text-center shadow-none
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl
                "
              >
                <CardContent className="p-4 sm:p-6">
                  {/* Icon */}
                  <div
                    className="
                      mx-auto flex h-20 w-20 items-center justify-center
                      rounded-2xl bg-slate-50
                      transition-all duration-300
                      group-hover:bg-emerald-50
                      sm:h-28 sm:w-28
                    "
                  >
                    <Icon className="size-10 text-emerald-500 sm:size-14" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 text-base font-extrabold text-slate-700 sm:mt-6 sm:text-2xl">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm leading-6 text-slate-400 sm:mt-4 sm:text-lg sm:leading-8">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 overflow-hidden rounded-3xl">
          <Image
            src="/banner-large.jpg"
            alt="চুইঝাল ব্যানার"
            width={1600}
            height={500}
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
