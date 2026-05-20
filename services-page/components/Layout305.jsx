"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout305() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 max-w-lg md:mb-18 lg:mb-20">
          <h2 className="text-4xl font-bold leading-[1.2] md:text-5xl lg:text-6xl">
            Complete sneaker care solutions
          </h2>
        </div>
        <div className="grid grid-cols-1 items-start gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-4">
          <div className="flex gap-6">
            <div className="min-h-12 min-w-12">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                alt="Relume logo 1"
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
                SOLE WHITENING
              </h3>
              <p>
                A quick refresh to keep your sneaker soles bright, white, and
                ready to wear.
              </p>
              <div className="mt-6 md:mt-8">
                <Button
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Book
                </Button>
              </div>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="min-h-12 min-w-12">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                alt="Relume logo 1"
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
                SNEAKER CUSTOMISATION
              </h3>
              <p>
                Transform faded and worn sneakers into custom showstoppers using
                professional restoration and customization techniques.
              </p>
              <div className="mt-6 md:mt-8">
                <Button
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Book
                </Button>
              </div>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="min-h-12 min-w-12">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                alt="Relume logo 1"
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
                NANO COATING
              </h3>
              <p>
                Nano coating is a microscopic protective layer applied to fabric
                surfaces. This advanced technology creates a shield that repels
                water, oil, and stains while allowing the material to breathe
                naturally. The coating bonds at the molecular level, providing
                long-lasting protection without altering the fabric's texture or
                appearance.
              </p>
              <div className="mt-6 md:mt-8">
                <Button
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Book
                </Button>
              </div>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="min-h-12 min-w-12">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/relume-icon.svg"
                alt="Relume logo 1"
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl">
                COLOUR RESTORISATION
              </h3>
              <p>
                Restore your kicks' original color with expert personalized
                techniques and refinements.
              </p>
              <div className="mt-6 md:mt-8">
                <Button
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Book
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
