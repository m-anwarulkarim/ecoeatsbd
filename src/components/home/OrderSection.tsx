"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import * as z from "zod";
import Image from "next/image";
import { Check, Trash2, CircleCheck, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

type Product = {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
};

const PRODUCTS: Product[] = [
  {
    id: "gach-500",
    name: "গাছ চুইঝাল",
    price: 550,
    weight: "৫০০ গ্রাম",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
  {
    id: "gach-1000",
    name: "গাছ চুইঝাল",
    price: 990,
    weight: "১ কেজি",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
  {
    id: "eto-500",
    name: "এটো চুইঝাল",
    price: 670,
    weight: "৫০০ গ্রাম",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
  {
    id: "eto-1000",
    name: "এটো চুইঝাল",
    price: 1190,
    weight: "১ কেজি",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
  {
    id: "mixed-500",
    name: "মিক্সড চুইঝাল",
    price: 620,
    weight: "৫০০ গ্রাম",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
  {
    id: "ready-500",
    name: "রেডি-টু-কুক চুইঝাল",
    price: 799,
    weight: "৫০০ গ্রাম",
    image: "https://ecoeatsbd.com/media/gallery/1.jpg",
  },
];

const DELIVERY_AREAS = [
  { id: "inside", label: "Inside Dhaka - ঢাকার ভেতরে - ৳ ৬০", charge: 60 },
  { id: "outside", label: "Outside Dhaka - ঢাকার বাইরে - ৳ ১২০", charge: 120 },
];

const formSchema = z.object({
  name: z.string().min(2, "আপনার নাম দিন।"),
  mobile: z
    .string()
    .min(11, "১১ ডিজিটের মোবাইল নাম্বার দিন।")
    .regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নাম্বার দিন।"),
  address: z.string().min(5, "সম্পূর্ণ ঠিকানা দিন।"),
  area: z.string().min(1, "ডেলিভারী এরিয়া নির্বাচন করুন।"),
});

const toBn = (num: number): string => {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  return num
    .toString()
    .split("")
    .map((d) => (/\d/.test(d) ? bnDigits[Number(d)] : d))
    .join("");
};

export default function OrderSection() {
  const router = useRouter();

  const [selectedId, setSelectedId] = useState<string>("gach-500");
  const [quantity, setQuantity] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selected =
    PRODUCTS.find((product) => product.id === selectedId) ?? PRODUCTS[0];
  const subtotal = selected.price * quantity;

  const form = useForm({
    defaultValues: {
      name: "",
      mobile: "",
      address: "",
      area: "inside",
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);

      const deliveryChargeNow =
        DELIVERY_AREAS.find((area) => area.id === value.area)?.charge ?? 60;

      const codChargeNow = Math.round(subtotal * 0.01 * 100) / 100;
      const totalNow = subtotal + deliveryChargeNow + codChargeNow;

      const orderData = {
        ...value,
        product: selected,
        quantity,
        subtotal,
        deliveryCharge: deliveryChargeNow,
        codCharge: codChargeNow,
        total: totalNow,
      };

      try {
        console.log("Order submitted:", orderData);

        router.push("/thank-you");
      } catch (error) {
        console.error("Order failed:", error);
        setIsSubmitting(false);
      }
    },
  });

  const deliveryCharge =
    DELIVERY_AREAS.find((area) => area.id === form.state.values.area)?.charge ??
    60;

  const codCharge = Math.round(subtotal * 0.01 * 100) / 100;
  const total = subtotal + deliveryCharge + codCharge;

  return (
    <section className="w-full bg-white py-10 md:py-16" id="contact">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-center text-2xl font-bold text-green-600 md:mb-12 md:text-4xl">
          অর্ডার করুন এখনই
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-lg font-bold md:text-xl">
                প্রোডাক্ট নির্বাচন করুন
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PRODUCTS.map((product) => {
                  const isActive = product.id === selectedId;

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(product.id);
                        setQuantity(1);
                      }}
                      disabled={isSubmitting}
                      className={cn(
                        "relative flex items-center gap-3 rounded-xl border-2 bg-gray-50 p-3 text-left transition-all hover:bg-gray-100",
                        isActive
                          ? "border-green-500 bg-white ring-2 ring-green-500/20"
                          : "border-transparent",
                        isSubmitting && "pointer-events-none opacity-60",
                      )}
                    >
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-white sm:h-20 sm:w-20">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold sm:text-base">
                          {product.name}
                        </p>

                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="text-sm font-medium sm:text-base">
                            ৳ {toBn(product.price)}
                          </span>
                          <span className="text-xs text-gray-500 sm:text-sm">
                            {product.weight}
                          </span>
                        </div>
                      </div>

                      {isActive && (
                        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
                          <Check className="h-3 w-3 text-white" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-bold md:text-xl">
                ডেলিভারী এড্রেস
              </h3>

              <form
                id="order-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  form.handleSubmit();
                }}
              >
                <FieldGroup className="space-y-4">
                  <form.Field name="name">
                    {(field) => {
                      const isInvalid =
                        field.state.meta.isTouched && !field.state.meta.isValid;

                      return (
                        <Field data-invalid={isInvalid}>
                          <FieldLabel htmlFor={field.name}>
                            আপনার নাম
                          </FieldLabel>

                          <Input
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(event) =>
                              field.handleChange(event.target.value)
                            }
                            aria-invalid={isInvalid}
                            disabled={isSubmitting}
                            className="h-11"
                          />

                          {isInvalid && (
                            <FieldError errors={field.state.meta.errors} />
                          )}
                        </Field>
                      );
                    }}
                  </form.Field>

                  <form.Field name="mobile">
                    {(field) => {
                      const isInvalid =
                        field.state.meta.isTouched && !field.state.meta.isValid;

                      return (
                        <Field data-invalid={isInvalid}>
                          <FieldLabel htmlFor={field.name}>
                            মোবাইল নাম্বার
                          </FieldLabel>

                          <Input
                            id={field.name}
                            name={field.name}
                            type="tel"
                            inputMode="numeric"
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(event) =>
                              field.handleChange(event.target.value)
                            }
                            aria-invalid={isInvalid}
                            disabled={isSubmitting}
                            className="h-11"
                          />

                          {isInvalid && (
                            <FieldError errors={field.state.meta.errors} />
                          )}
                        </Field>
                      );
                    }}
                  </form.Field>

                  <form.Field name="address">
                    {(field) => {
                      const isInvalid =
                        field.state.meta.isTouched && !field.state.meta.isValid;

                      return (
                        <Field data-invalid={isInvalid}>
                          <FieldLabel htmlFor={field.name}>
                            আপনার ঠিকানা
                          </FieldLabel>

                          <Input
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(event) =>
                              field.handleChange(event.target.value)
                            }
                            aria-invalid={isInvalid}
                            disabled={isSubmitting}
                            className="h-11"
                          />

                          {isInvalid && (
                            <FieldError errors={field.state.meta.errors} />
                          )}
                        </Field>
                      );
                    }}
                  </form.Field>

                  <form.Field name="area">
                    {(field) => {
                      const isInvalid =
                        field.state.meta.isTouched && !field.state.meta.isValid;

                      return (
                        <Field data-invalid={isInvalid}>
                          <FieldLabel htmlFor={field.name}>
                            ডেলিভারী এরিয়া
                          </FieldLabel>

                          <Select
                            value={field.state.value}
                            onValueChange={(value) => field.handleChange(value)}
                            disabled={isSubmitting}
                          >
                            <SelectTrigger className="h-11 w-full">
                              <SelectValue placeholder="এরিয়া নির্বাচন করুন" />
                            </SelectTrigger>

                            <SelectContent>
                              {DELIVERY_AREAS.map((area) => (
                                <SelectItem key={area.id} value={area.id}>
                                  {area.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          {isInvalid && (
                            <FieldError errors={field.state.meta.errors} />
                          )}
                        </Field>
                      );
                    }}
                  </form.Field>
                </FieldGroup>
              </form>
            </div>
          </div>

          <div>
            <div className="lg:sticky lg:top-6">
              <h3 className="mb-4 text-lg font-bold md:text-xl">
                অর্ডার সামারি
              </h3>

              <div className="space-y-4 border-b border-dashed border-gray-300 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-green-600 sm:text-base">
                      {selected.name}{" "}
                      <span className="font-normal text-gray-600">
                        {selected.weight}
                      </span>
                    </p>

                    <p className="mt-2 text-base font-bold sm:text-lg">
                      ৳ {toBn(subtotal)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Select
                      value={String(quantity)}
                      onValueChange={(value) => setQuantity(Number(value))}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-9 w-16">
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                          <SelectItem key={item} value={String(item)}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-red-500"
                      onClick={() => setQuantity(1)}
                      disabled={isSubmitting}
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-b border-dashed border-gray-300 py-4">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">মোট</span>
                  <span className="font-semibold text-green-600">
                    {subtotal.toFixed(2)} tk
                  </span>
                </div>

                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">ডেলিভারী চার্জ</span>
                  <span className="font-semibold text-green-600">
                    {deliveryCharge.toFixed(2)} tk
                  </span>
                </div>

                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-gray-700">
                    ক্যাশ অন ডেলিভারী চার্জ ১%
                  </span>
                  <span className="font-semibold text-green-600">
                    {codCharge.toFixed(2)} tk
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-dashed border-gray-300 py-4">
                <span className="text-base font-bold sm:text-lg">সর্বমোট</span>
                <span className="text-base font-bold text-green-600 sm:text-lg">
                  {total.toFixed(2)} tk
                </span>
              </div>

              <div className="flex items-center justify-between py-4">
                <span className="text-sm text-gray-700 sm:text-base">
                  ডেলিভারী মেথড
                </span>
                <span className="text-sm font-semibold text-green-600 sm:text-base">
                  ক্যাশ অন ডেলিভারী
                </span>
              </div>

              <Button
                type="submit"
                form="order-form"
                disabled={isSubmitting}
                className="h-12 w-full bg-green-500 text-base font-semibold text-white hover:bg-green-600 disabled:opacity-70 md:h-14 md:text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    অর্ডার প্রসেস হচ্ছে...
                  </>
                ) : (
                  <>
                    <CircleCheck className="mr-2 h-5 w-5" />
                    অর্ডার প্লেস করুন
                  </>
                )}
              </Button>

              <p className="mt-4 text-center text-xs italic text-gray-500 sm:text-sm">
                বিশেষ দ্রষ্টব্যঃ কাচা পণ্য হওয়ায় ওজনের তারতম্যের কারণে
                মূল্যমান কিছুটা কম অথবা বেশি হতে পারে।
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
