import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "চুই ঝাল কি?",
    answer:
      "চুইঝাল হলো এক ধরনের ঝাঁঝালো মসলা, যা বিশেষ করে মাংস ও ঝোল জাতীয় রান্নায় ব্যবহার করা হয়।",
  },
  {
    question: "এক কেজি মাংসে কতটুকু চুই ঝাল দিব?",
    answer:
      "সাধারণত ১ কেজি মাংসে ৫০-১০০ গ্রাম চুইঝাল ব্যবহার করা যায়। স্বাদ অনুযায়ী কম-বেশি করতে পারেন।",
  },
  {
    question: "চুইঝাল কিভাবে কাটব?",
    answer:
      "চুইঝাল ভালোভাবে ধুয়ে ছোট ছোট টুকরা করে কাটতে হবে, যেন রান্নায় স্বাদ ভালোভাবে মিশে যায়।",
  },
  {
    question: "চুইঝালের রান্নার বিশেষত্ব কি?",
    answer:
      "চুইঝাল রান্নায় আলাদা ঝাঁঝ, ঘ্রাণ ও স্বাদ যোগ করে। বিশেষ করে খুলনার মাংস রান্নায় এটি খুব জনপ্রিয়।",
  },
  {
    question: "কিভাবে রান্না করব চুইঝাল দিয়ে?",
    answer:
      "মাংস বা ঝোল রান্নার সময় মসলার সাথে চুইঝাল দিয়ে ভালোভাবে কষিয়ে রান্না করলে স্বাদ সবচেয়ে ভালো হয়।",
  },
  {
    question: "গাছ ও এটো চুইঝালের মধ্যে পার্থক্য কি?",
    answer:
      "গাছ চুইঝাল সাধারণত আঁশযুক্ত এবং রান্নায় পুরোপুরি গলে যায় না। এটো চুইঝাল তুলনামূলক নরম, কম আঁশযুক্ত এবং রান্নায় ভালোভাবে ফ্লেভার ছড়ায়।",
  },
  {
    question: "দেশি ও পাহাড়ী চুইঝাল এর পার্থক্য কি?",
    answer:
      "দেশি চুইঝাল সাধারণত স্বাদ ও ঘ্রাণে বেশি জনপ্রিয়। পাহাড়ী চুইঝালের স্বাদ তুলনামূলক আলাদা হতে পারে।",
  },
  {
    question: "কি কি ঔষধি গুণ রয়েছে চুইঝালে?",
    answer:
      "চুইঝাল হজমে সহায়ক বলে অনেকেই মনে করেন। তবে কোনো স্বাস্থ্য সমস্যায় চিকিৎসকের পরামর্শ নেওয়া ভালো।",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-emerald-500 sm:text-4xl lg:text-5xl">
          সচরাচর জিজ্ঞাস্য প্রশ্নাবলি
        </h2>

        <Accordion type="single" collapsible className="mt-12 border-t">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="py-7 text-left text-xl font-extrabold text-slate-700 hover:text-emerald-500 hover:no-underline">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="pb-7 text-lg leading-8 text-slate-500">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
