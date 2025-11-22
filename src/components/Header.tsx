"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "/" },
    { name: "Cars", href: "/" },
    { name: "Services", href: "/" },
  ];

  return (
    <header className="w-full bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto flex min-h-20 items-center justify-between px-6 max-w-7xl">
        <div className="flex items-center gap-10 lg:gap-28">
          <Link href="/" className="h-20 w-44 shrink-0">
            <Image
              src="/Logo.svg"
              alt="Careos Logo"
              width={176}
              height={80}
              className="w-full h-full object-contain"
            />
          </Link>
        </div>

        <div className="flex gap-25 items-center ">
          <nav className="hidden md:flex items-center gap-8 ">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-black hover:text-main transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <Button className="hidden md:flex px-8 py-2 rounded-md font-medium">
            Order Now
          </Button>

          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-black">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    <Image
                      src="/Logo.svg"
                      alt="Careos Logo"
                      width={140}
                      height={60}
                      className="object-contain"
                    />
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-6 p-4">
                  <nav className="flex flex-col gap-4 p-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)} // Close menu on click
                        className="text-lg font-medium text-black hover:text-main transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </nav>

                  <Button className="w-full rounded-md font-medium mt-4">
                    Order Now
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
