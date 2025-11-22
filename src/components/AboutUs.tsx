import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function AboutUs() {
  return (
    <section className="md:py-16 py-0 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 md:gap-12 gap-0 items-center">
          {/* Image */}
          <div className="relative md:-left-[90px] mb-5">
            <div className="relative w-full" style={{ height: "500px" }}>
              <Image
                src="/about-us.svg"
                alt="About Us"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Content */}
          <div className="-mt-12">
            <h2 className="md:text-4xl text-3xl font-bold text-main mb-6">
              ABOUT US
            </h2>

            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare
              vestibulum diam sit adipis cing elit adipis cing elit.
            </p>

            <p className="text-gray-700 text-lg font-semibold mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Egestas
              ultrices scelerisque urna sed man proin lacinia. Posuere facilisis
              ut nullam ipsum at enim. Ut imperdiet eu sodales eros. nibh
              elementum eget. Integer qedor urna egestas sit donec neque, mi
              elit. Diam praesent mi blandit ulces vel amet. Sapien, ac tortor
              vel ut pharetra, celerisqd. sklois kias rabs raffeqd book.
            </p>

            <Button className="px-8 py-6 rounded-md font-medium">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
