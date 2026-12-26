import Image from "next/image";
import type { ReactNode } from "react";
import { FadeUp } from "@/components/animations";
import { PlockaComponents } from "@/components/case-study/plocka-components";
import {
  animationDelays,
  animationDistances,
  animationDurations,
  animationEasings,
} from "@/lib/animation-config";

// Bespoke hero compositions, keyed by case slug, for cases whose hero is
// built from illustration parts rather than a single image.

/**
 * elsewhere: one big "burst", the confetti of little objects from the
 * studio's design system (Sprout), covering the hero and bleeding off its
 * edges, with the white wordmark appearing in the middle. The artwork is a hero
 * version made in the Sprout file (Illustrations page, "Burst / jermy.design
 * hero"): elsewhere blue ground, blues turned white, objects pulled toward the
 * centre so the crop keeps them. The wordmark alone (no door) sits on top.
 */
function ElsewhereHeroArt() {
  const dir = "/images/cases/elsewhere-v1";
  return (
    <div className="relative h-full w-full overflow-hidden [container-type:size]">
      {/* A square that covers the hero whatever its shape. */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2"
        style={{ width: "calc(max(100cqw, 100cqh) * 1.08)" }}
      >
        <Image src={`${dir}/burst-hero-v2.png`} alt="" fill priority sizes="100vw" className="object-contain" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <FadeUp
          delay={animationDelays.medium}
          duration={animationDurations.slow}
          distance={animationDistances.default}
          easing={animationEasings.smooth}
          className="relative flex w-[min(60%,26rem)] items-center justify-center"
        >
          <Image
            src={`${dir}/wordmark-white.svg`}
            alt="elsewhere"
            width={948}
            height={158}
            priority
            unoptimized
            className="relative h-auto w-full"
          />
        </FadeUp>
      </div>
    </div>
  );
}

/**
 * Plocka: the seashell wordmark on violet, then the Grow screen in a phone
 * frame, with real components from the app in two straight columns either side.
 * Everything is sized by the hero's height so the composition keeps its shape;
 * narrow heroes (phones) keep just the phone.
 */
function PlockaHeroArt() {
  const dir = "/images/cases/plocka-v2";
  const column = (side: "left" | "right") => (
    <div
      className="absolute z-10 hidden flex-col gap-[2cqh] @min-[40rem]:flex"
      style={{ top: "max(34cqh, 12rem)", [side === "left" ? "right" : "left"]: "calc(50% + 30cqh)" }}
    >
      <PlockaComponents
        side={side}
        width="36cqh"
        gap="1.6cqh"
        sizes="25vw"
        wrap={(row, i) => (
          <FadeUp
            delay={animationDelays.medium + i * 80}
            duration={animationDurations.slow}
            distance={animationDistances.default}
            easing={animationEasings.smooth}
          >
            {row}
          </FadeUp>
        )}
      />
    </div>
  );
  return (
    <div className="@container relative h-full w-full overflow-hidden [container-type:size]">
      <div className="absolute inset-x-0 top-[max(9cqh,5.5rem)] flex justify-center">
        <FadeUp
          delay={animationDelays.short}
          duration={animationDurations.slow}
          distance={animationDistances.default}
          easing={animationEasings.smooth}
          className="w-[min(30cqw,34cqh,16rem)]"
        >
          <Image src={`${dir}/logo-seashell.svg`} alt="Plocka" width={539} height={137} priority unoptimized className="h-auto w-full" />
        </FadeUp>
      </div>
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[6cqh] bg-neutral-950 p-[1cqh] shadow-[0_4cqh_10cqh_-3cqh_rgb(25_14_85/0.6)]"
        style={{ top: "max(26cqh, 9rem)", height: "min(112cqh, 100cqw)" }}
      >
        <Image
          src={`${dir}/screens/grow.webp`}
          alt="Plocka's Grow screen: the garden in June, and a headline summing up the week"
          width={900}
          height={1948}
          priority
          sizes="30vw"
          className="h-full w-auto rounded-[5cqh]"
        />
      </div>
      {column("left")}
      {column("right")}
    </div>
  );
}

export const HERO_ART: Record<string, () => ReactNode> = {
  elsewhere: ElsewhereHeroArt,
  plocka: PlockaHeroArt,
};
