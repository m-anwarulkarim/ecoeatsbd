import Image from "next/image";

const galleryImages = [
  "https://ecoeatsbd.com/media/gallery/1.jpg",
  "https://ecoeatsbd.com/media/gallery/2.jpg",
  "https://ecoeatsbd.com/media/gallery/3.jpg",
  "https://ecoeatsbd.com/media/gallery/4.jpg",
  "https://ecoeatsbd.com/media/gallery/5.jpg",
  "https://ecoeatsbd.com/media/gallery/6.jpg",
  "https://ecoeatsbd.com/media/gallery/7.jpg",
  "https://ecoeatsbd.com/media/gallery/8.jpg",
];

export default function ChuiGallerySection() {
  return (
    <section id="gallery" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-emerald-500 sm:text-4xl lg:text-5xl">
          চুইঝাল গ্যালারী
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className="group overflow-hidden rounded-xl bg-slate-100"
            >
              <Image
                src={image}
                alt={`চুইঝাল গ্যালারী ${index + 1}`}
                width={600}
                height={450}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
