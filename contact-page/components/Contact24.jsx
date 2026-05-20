"use client";

import React from "react";
import { BiEnvelope, BiMap, BiMessageDetail, BiPhone } from "react-icons/bi";

export function Contact24() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">Direct</p>
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Reach us
          </h2>
          <p className="md:text-md">
            Multiple ways to connect with our team today
          </p>
        </div>
        <div className="grid grid-cols-1 items-start justify-start gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-4">
          <div>
            <div className="rb-5 mb-5 md:mb-6">
              <BiEnvelope className="size-12" />
            </div>
            <h3 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
              Email
            </h3>
            <p className="mb-5 md:mb-6">
              Send us your questions and we'll respond promptly
            </p>
            <a className="underline" href="#">
              hello@relume.io
            </a>
          </div>
          <div>
            <div className="rb-5 mb-5 md:mb-6">
              <BiMessageDetail className="size-12" />
            </div>
            <h3 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
              WhatsApp
            </h3>
            <p className="mb-5 md:mb-6">
              Quick messages for urgent sneaker care needs
            </p>
            <a className="underline" href="#">
              Message on WhatsApp
            </a>
          </div>
          <div>
            <div className="rb-5 mb-5 md:mb-6">
              <BiPhone className="size-12" />
            </div>
            <h3 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
              Phone
            </h3>
            <p className="mb-5 md:mb-6">
              Call us during business hours for immediate assistance
            </p>
            <a className="underline" href="#">
              0665884466
            </a>
          </div>
          <div>
            <div className="rb-5 mb-5 md:mb-6">
              <BiMap className="size-12" />
            </div>
            <h3 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
              Office
            </h3>
            <p className="mb-5 md:mb-6">
              Visit us in Johannesburg for in-person consultations
            </p>
            <a className="underline" href="#">
              96 Vorster Avenue, Glenanda, Johannesburg South, South Africa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
