import Image from "next/image";
import { PhoneFrame } from "@/components/phone-frame";

const SCREENS = {
  left: { src: "/showcase/explore.webp", alt: "Velora Explore screen" },
  center: { src: "/showcase/discover.webp", alt: "Velora Discover screen" },
  right: { src: "/showcase/messages.webp", alt: "Velora Messages screen" },
} as const;

export function PhoneShowcase() {
  return (
    <section className="hero-glow relative overflow-hidden py-16">
      <div className="container flex items-end justify-center">
        <div className="flex items-end justify-center -space-x-10 sm:-space-x-6">
          <div className="z-10 hidden translate-y-6 rotate-[-8deg] scale-90 sm:block">
            <div className="animate-float-phone-slow">
              <PhoneFrame>
                <Image
                  src={SCREENS.left.src}
                  alt={SCREENS.left.alt}
                  fill
                  sizes="(max-width: 640px) 0px, 220px"
                  className="object-cover"
                />
              </PhoneFrame>
            </div>
          </div>

          <div className="z-30 -translate-y-2 scale-[1.15]">
            <div className="animate-float-phone">
              <PhoneFrame>
                <Image
                  src={SCREENS.center.src}
                  alt={SCREENS.center.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  priority
                  className="object-cover"
                />
              </PhoneFrame>
            </div>
          </div>

          <div className="z-10 hidden translate-y-6 rotate-[8deg] scale-90 [animation-delay:1.2s] sm:block">
            <div className="animate-float-phone-slow [animation-delay:1.2s]">
              <PhoneFrame>
                <Image
                  src={SCREENS.right.src}
                  alt={SCREENS.right.alt}
                  fill
                  sizes="(max-width: 640px) 0px, 220px"
                  className="object-cover"
                />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}