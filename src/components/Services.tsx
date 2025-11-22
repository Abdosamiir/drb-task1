import Image from "next/image";

interface ServicesProps {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function Services({
  title = "WE ARE PROVIDE PROFESSIONAL",
  subtitle = "CAR SERVICES",
  imageSrc = "/car-service.svg",
  imageAlt = "Car Services",
}: ServicesProps) {
  return (
    <section className="relative mt-12 w-full h-[90vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="container mx-auto relative z-10 px-6 h-full flex items-end pb-12 max-w-7xl">
        <div>
          <h2 className="md:text-5xl text-4xl font-semibold text-white leading-tight">
            {title}
          </h2>
          <h2 className="md:text-5xl text-4xl font-semibold text-main leading-tight">
            {subtitle}
          </h2>
        </div>
      </div>
    </section>
  );
}
