import Image from "next/image";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  buttonText?: string;
}

interface FeaturesProps {
  features?: FeatureCardProps[];
}

const defaultFeatures: FeatureCardProps[] = [
  {
    title: "Sed ut perspiciatis",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia conseq uuntur magni dolores eos qui ratione voluptatem sa.",
    imageSrc: "/left.svg",
    imageAlt: "Sed ut perspiciatis",
    buttonText: "Learn more",
  },
  {
    title: "Lorem ipsum dolor",
    description:
      "Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.",
    imageSrc: "/right.svg",
    imageAlt: "Lorem ipsum dolor",
    buttonText: "Learn more",
  },
];

export default function Features({
  features = defaultFeatures,
}: FeaturesProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col">
              {/* Image */}
              <div className="relative w-full h-[250px] mb-6">
                <Image
                  src={feature.imageSrc}
                  alt={feature.imageAlt}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-bold text-black mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <Button className="px-6 py-2 rounded-md font-medium text-sm">
                  {feature.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
