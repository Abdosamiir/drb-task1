import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CarsDescriptionProps {
  title?: string;
  description1?: string;
  description2?: string;
  description3?: string;
  buttonText?: string;
  button?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  reverse?: boolean;
  imagePosition?: boolean;
  imageSize?: string;
}

export default function CarsDescription({
  title = "ABOUT US",
  description1 = "Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare vestibulum diam sit adipis cing elit adipis cing elit.",
  description2 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Egestas ultrices scelerisque urna sed man proin lacinia. Posuere facilisis ut nullam ipsum at enim. Ut imperdiet eu sodales eros.",
  buttonText = "Read More",
  imageSrc = "/about-us.svg",
  imageAlt = "About Us",
  reverse = false,
  button = true,
  imagePosition = false,
  imageSize = "400px",
}: CarsDescriptionProps) {
  return (
    <section className="md:py-16 py-0 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div
          className={`grid md:grid-cols-2 md:gap-12 gap-0 items-center ${
            reverse ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* Image */}
          <div
            className={cn(
              "relative",
              reverse && "md:order-2",
              imagePosition && "md:-left-[90px]",
              "mb-5"
            )}
          >
            <div className="relative w-full" style={{ height: imageSize }}>
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Content */}
          <div className={`${reverse ? "md:order-1" : ""} -mt-12`}>
            <h2 className="md:text-4xl text-3xl font-bold text-main mb-6">
              {title}
            </h2>

            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              {description1}
            </p>

            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              {description2}
            </p>
            {button && (
              <Button className="px-8 py-6 rounded-md font-medium">
                {buttonText}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
