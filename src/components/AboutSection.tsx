"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { scrollToEstimate } from "@/lib/estimate-bridge";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F4F1E8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Genuine Team & Equipment Photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#0C2318] shadow-[0_20px_50px_-15px_rgba(16,45,32,0.22)]">
              <Image
                src="/images/about-crew-truck.webp"
                alt="All Terrain Tree Service Inc. crew member beside Vermeer wood chipper and commercial dump truck"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right: Clean Editorial Story */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
              <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
              <span>About Us</span>
            </div>

            <h2
              id="about-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B] leading-tight"
            >
              YOUR LOCAL TREE SERVICE TEAM IN SACRAMENTO
            </h2>

            <div className="space-y-4 text-base text-[#252525]/90 leading-relaxed">
              <p>
                At All Terrain Tree Service Inc., we understand how important proper tree maintenance is for maintaining a safe, clean and attractive property.
              </p>
              <p>
                We provide tree removal, tree trimming, pruning and cleanup services to residential and commercial customers in Sacramento and surrounding communities.
              </p>
              <p>
                From unwanted trees and overgrown branches to storm-related tree damage, we help customers address their tree care requirements with practical solutions and professional attention.
              </p>
              <p>
                Our goal is to make the process straightforward, from your first enquiry to the completion of your project.
              </p>
              <p className="font-semibold text-[#173F2B]">
                Whether you need a small trimming job or assistance with a large tree removal, get in touch with our team today.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToEstimate({ placement: "about_section" })}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#173F2B] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#0C2318] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>GET YOUR FREE ESTIMATE</span>
                <ArrowRight className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
