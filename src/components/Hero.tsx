"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero.svg"
          alt="Hero Background"
          fill
          className="object-cover opacity-70"
          priority
        />
      </div>

      <div className="container mx-auto relative z-10 px-6 h-full flex gap-20 items-center max-w-7xl">
        <div className="max-w-2xl">
          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-tight">
            PURCHASE YOUR <span className="text-main">PERFECT</span> CAR
          </h1>

          <p className="mb-4 text-xl font-semibold">
            Over 1000+ New Cars Available Here
          </p>

          <p className="mb-8 text-lg text-gray-300 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscin elitvit ae
            plentesgue sed etiam tortor.
          </p>

          <div className="flex gap-4">
            <Button className="border-2 border-main md:px-12 md:py-5 rounded-md font-medium text-base">
              Explore More
            </Button>
            <Button
              variant="outline"
              className="border-2 border-main hover:text-gray-300 hover:bg-main/10 md:px-12 md:py-5 rounded-md font-medium text-base bg-transparent"
            >
              See Cars
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
