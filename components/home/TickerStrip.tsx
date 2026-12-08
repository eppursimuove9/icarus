import { Marquee } from "@/components/ui/Marquee";
import { LogoMark } from "@/components/layout/Logo";

const words = ["Fly higher", "Burn brighter", "80 mg caffeine", "Real fruit", "Zero sugar options", "Know your limits"];

export function TickerStrip({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="relative z-10 -my-px border-y-2 border-theme-bg bg-theme-fg py-4 text-theme-bg">
      <Marquee speed={28} reverse={reverse}>
        {words.map((w) => (
          <span key={w} className="flex shrink-0 items-center gap-6 pr-6 font-display text-4xl md:text-6xl">
            {w}
            <LogoMark className="h-8 w-8 md:h-12 md:w-12" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
