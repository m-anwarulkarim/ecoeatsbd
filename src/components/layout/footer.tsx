import Link from "next/link";
import { Headphones, Mail, MapPin, Sprout } from "lucide-react";
import {
  FaFacebookF,
  FaFacebookMessenger,
  FaPhoneAlt,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";

const socialLinks = [
  {
    icon: FaUsers,
    href: "https://facebook.com/groups/ecoeats",
    label: "Community",
  },
  {
    icon: FaFacebookF,
    href: "https://facebook.com/ecoeats",
    label: "Facebook",
  },
  {
    icon: FaFacebookMessenger,
    href: "https://m.me/ecoeats",
    label: "Messenger",
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/8801753492987",
    label: "WhatsApp",
  },
  {
    icon: FaPhoneAlt,
    href: "tel:+8801753492987",
    label: "Phone",
  },
  {
    icon: Mail,
    href: "mailto:ecoeats.bd@gmail.com",
    label: "Email",
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        {/* Top: 3 columns */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-full bg-emerald-500">
                <Sprout className="size-5 text-white" />
              </span>
              <span className="text-2xl font-extrabold text-white">ইকোইটস</span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              ইকোইটস কাজ করছে দক্ষিণাঞ্চলের সর্বাধিক প্রিয় মসলা
              &ldquo;চুইঝাল&rdquo; নিয়ে। অনলাইন জগতে আমরাই প্রথম চুইঝালের
              প্রকারভেদ বোঝাতে &ldquo;গাছ চুই&rdquo; ও &ldquo;এটো চুই&rdquo;
              শব্দটির প্রচলন করি। আপনাদের আস্থা অটুট রেখে ২০২০ সাল থেকে
              প্রতিনিয়ত সমগ্র দেশ এবং দেশের বাইরেও আমরা চুইঝাল সরবরাহ করে চলেছি
              অবিরাম।
            </p>
          </div>

          {/* Address Column */}
          <div>
            <h3 className="text-lg font-bold text-white">আমাদের ঠিকানা</h3>

            <ul className="mt-5 space-y-4 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-800">
                  <MapPin className="size-4 text-emerald-500" />
                </span>
                <span>সোনাডাঙ্গা, খুলনা ৯১০০</span>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-800">
                  <Mail className="size-4 text-emerald-500" />
                </span>
                <Link
                  href="mailto:ecoeats.bd@gmail.com"
                  className="hover:text-emerald-500"
                >
                  ecoeats.bd@gmail.com
                </Link>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-800">
                  <Headphones className="size-4 text-emerald-500" />
                </span>
                <Link
                  href="tel:+8801753492987"
                  className="hover:text-emerald-500"
                >
                  +৮৮০১৭৫৩৪৯২৯৮৭
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h3 className="text-lg font-bold text-white">সোশ্যাল মিডিয়া</h3>

            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex size-11 items-center justify-center
                      rounded-lg bg-slate-800 text-slate-300
                      transition-colors hover:bg-emerald-500 hover:text-white
                    "
                  >
                    <Icon className="size-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-slate-700/60" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-slate-400 sm:flex-row sm:text-left">
          <p>© ২০২০-২০২৬ EcoEats. All rights reserved.</p>
          <p>
            Developed By{" "}
            <Link
              href="#"
              className="font-semibold text-slate-300 underline underline-offset-2 hover:text-emerald-500"
            >
              NexCraft(Refat)
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
