import Image from "next/image";

interface ImageGallerySectionProps {
  images?: {
    src: string;
    alt: string;
  }[];
}

const defaultImages = [
  {
    src: "/last-1.svg",
    alt: "Car Gallery 1",
  },
  {
    src: "/last-2.svg",
    alt: "Car Gallery 2",
  },
];

export default function ImageGallery({
  images = defaultImages,
}: ImageGallerySectionProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative w-full h-[300px] overflow-hidden rounded-lg"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
