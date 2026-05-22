import Image from "next/image";

const leftItems = [
  "চুইঝাল গাছের কাণ্ডকে গাছ চুইঝাল বলে। স্থানীয়দের ভাষায় একে খাঁটি চুই বলা হয়ে থাকে।",
  "গাছ চুইঝাল সাধারণত রান্নার সময় গলে যায় না, তাই আঁশ অবস্থায় থাকে।",
  "ঝাঁঝালো স্বাদযুক্ত এবং রান্নায় গলে না গিয়ে আঁশ থাকার জন্য যারা চিবিয়ে ঝাল স্বাদ উপভোগ করতে চান তাদের পছন্দের তালিকায় শীর্ষে থাকে গাছ চুইঝাল।",
  "সাধারণত একসাথে অধিক পরিমাণে মাংস রান্না, খিচুড়ি, চটপটি, হালিম, ছোলা ভুনা এবং সুস্বাদু আচার তৈরিতে গাছ চুই ঝাল ব্যবহার করা হয়।",
  "মাত্রগাছের ধরনভেদে গাছ চুইঝাল মাঝারি থেকে অধিক ঝাল স্বাদের হয়ে থাকে।",
];

const rightItems = [
  "চুইঝাল গাছের গোড়া এবং গোড়া সংলগ্ন মোটা অথবা মাঝারি মোটা অংশকে এটো চুইঝাল বলে।",
  "এটো চুইঝালে ফাইবার কম থাকায় এটি রান্নায় গলে গিয়ে গ্রেভি ফ্লেভার নিয়ে আসে।",
  "তুলনামূলক কম-ঝালযুক্ত এবং রান্নায় গলে যাওয়ার জন্য এই চুইঝালও কিন্তু বেশ সুস্বাদু এবং সবার পছন্দের তালিকায় শীর্ষে থাকে।",
  "যেকোনো ধরনের মাংস, ঝোলের তরকারি, মাছের ঝোল, মাছ ভুনা সহ যেকোনো ধরনের ভুনা তরকারিতে এটো চুইঝাল ব্যবহার করা হয়।",
  "মাঝারি সাইজের এটো চুইঝালে সাধারণত ঝালের তীব্রতা বেশি থাকে।",
];

export default function DifferenceSection() {
  return (
    <section id="difference" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-emerald-500 sm:text-4xl lg:text-5xl">
          চুইঝালের পার্থক্যসমূহ
        </h2>

        {/* Mobile Layout */}
        <div className="mt-10 grid gap-8 lg:hidden">
          <div>
            <Image
              src="/diff-gach-chui.jpg"
              alt="গাছ চুইঝাল"
              width={720}
              height={720}
              className="aspect-square w-full rounded-xl object-cover"
            />

            <h3 className="mt-5 text-center text-2xl font-extrabold text-slate-700">
              গাছ চুইঝাল
            </h3>

            <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {leftItems.map((item) => (
                <p
                  key={item}
                  className="py-4 text-center text-base font-semibold leading-8 text-slate-400"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div>
            <Image
              src="/diff-eto-chui.jpg"
              alt="এটো চুইঝাল"
              width={720}
              height={720}
              className="aspect-square w-full rounded-xl object-cover"
            />

            <h3 className="mt-5 text-center text-2xl font-extrabold text-slate-700">
              এটো চুইঝাল
            </h3>

            <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {rightItems.map((item) => (
                <p
                  key={item}
                  className="py-4 text-center text-base font-semibold leading-8 text-slate-400"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="mt-12 hidden items-center gap-8 lg:grid lg:grid-cols-[320px_1fr_320px]">
          {/* Left Image */}
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/diff-gach-chui.jpg"
              alt="গাছ চুইঝাল"
              width={720}
              height={720}
              className="aspect-square w-full object-cover"
            />
          </div>

          {/* Middle Content - Two columns */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* গাছ চুইঝাল column */}
            <div>
              <h3 className="mb-4 text-center text-xl font-extrabold text-slate-700 lg:text-2xl">
                গাছ চুইঝাল
              </h3>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {leftItems.map((item) => (
                  <p
                    key={item}
                    className="py-4 text-center text-sm font-medium leading-7 text-slate-400 lg:text-base"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* এটো চুইঝাল column */}
            <div>
              <h3 className="mb-4 text-center text-xl font-extrabold text-slate-700 lg:text-2xl">
                এটো চুইঝাল
              </h3>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {rightItems.map((item) => (
                  <p
                    key={item}
                    className="py-4 text-center text-sm font-medium leading-7 text-slate-400 lg:text-base"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/diff-eto-chui.jpg"
              alt="এটো চুইঝাল"
              width={720}
              height={720}
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
