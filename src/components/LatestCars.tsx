"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CarCardProps {
  title: string;
  description: string;
  imageSrc: string;
}

interface LatestCarsSectionProps {
  title?: string;
  description?: string;
  cars?: CarCardProps[];
}

const defaultCars: CarCardProps[] = [
  {
    title: "Luxgrious Auto Mobile",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare vestibulum diam.",
    imageSrc: "/car-1.svg",
  },
  {
    title: "Luxgrious Auto Mobile",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare vestibulum diam.",
    imageSrc: "/car-2.svg",
  },
  {
    title: "Luxgrious Auto Mobile",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare vestibulum diam.",
    imageSrc: "/car-3.svg",
  },
];

export default function LatestCars({
  title = "OUR LATEST CARS",
  description = "Lorem ipsum dolor sit amet, consectetur adipis cing elit. Ornare vestibulum diam sit adipis cing elit adipis cing elit.",
  cars = defaultCars,
}: LatestCarsSectionProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div className="max-w-xl">
            <h2 className="md:text-4xl text-3xl font-bold text-black mb-4">
              {title}
            </h2>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-gray-300 hover:border-(--main-color) hover:bg-transparent rounded-md w-12 h-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button size="icon" className="rounded-md w-12 h-12">
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cars.map((car, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg h-[450px] w-full"
            >
              {/* Car Image */}
              <Image
                src={car.imageSrc}
                alt={car.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute top-0 left-0 w-full h-2/3 bg-linear-to-b from-black/90 via-black/50 to-transparent" />

              <div className="relative z-2 text-white backdrop-blur-lg bg-black/30 p-4">
                <h3 className="text-3xl font-bold text-white mb-3 leading-tight">
                  {car.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed max-w-[90%]">
                  {car.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                <div className="flex items-center gap-4">
                  <span className="text-main font-extrabold text-2xl uppercase tracking-wide">
                    HOT SELLS
                  </span>
                  <div className="w-24 h-1 bg-white rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
