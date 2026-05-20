"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout292() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 place-items-start gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-4">
          <div className="w-full">
            <div className="mb-3 md:mb-4">
              <div className="font-semibold">Cleaning</div>
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              STANDARD CLEAN
            </h3>
            <p>Remove dirt and grime from every surface with precision care</p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button variant="secondary">Book</Button>
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Arrow
              </Button>
            </div>
          </div>
          <div className="w-full">
            <div className="mb-3 md:mb-4">
              <div className="font-semibold">Restoration</div>
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              DEEP CLEAN
            </h3>
            <p>
              Professional restoration returns your sneakers to showroom
              condition
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button variant="secondary">Book</Button>
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Arrow
              </Button>
            </div>
          </div>
          <div className="w-full">
            <div className="mb-3 md:mb-4">
              <div className="font-semibold">Conditioning</div>
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              INTENSE DEEP CLEAN
            </h3>
            <p>Keep your sneakers supple and resistant to cracking and wear</p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button variant="secondary">Book</Button>
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Arrow
              </Button>
            </div>
          </div>
          <div className="w-full">
            <div className="mb-3 md:mb-4">
              <div className="font-semibold">Customization</div>
            </div>
            <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
              SUEDE/NUBUCK CARE & CLEANING
            </h3>
            <p>
              Add personal touches and modifications that reflect your style
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button variant="secondary">Book</Button>
              <Button variant="link" size="link" iconRight={<RxChevronRight />}>
                Arrow
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
