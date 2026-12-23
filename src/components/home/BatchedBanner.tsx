import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BATCHED, cutoffLabel, openPickups } from "@/data/batchedVibations";
import photo from "@/assets/batched/new-fashioned.jpg";

// Home-page band for the Christmas batched Vibations. Lists only the shops still
// taking orders and renders nothing after the last cutoff (src/data/batchedVibations.ts).
const BatchedBanner = () => {
  const open = openPickups();
  if (open.length === 0) return null;

  return (
    <section className="brand-type relative overflow-hidden bg-forest-deep text-cream">
      <div className="grain absolute inset-0 pointer-events-none opacity-40" />
      <div className="relative z-10 mx-auto max-w-6xl grid md:grid-cols-[1.2fr_1fr] items-stretch">
        <div className="px-6 py-10 md:py-14 md:pr-10 flex flex-col justify-center">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-gold">Batched Vibations</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl leading-[1.05]">
            Christmas, <span className="font-script text-gold">bottled.</span>
          </h2>
          <p className="mt-4 max-w-md font-sans text-sm md:text-base text-cream/90 leading-relaxed">
            Six zero-proof Vibations, made fresh in 16 oz bottles. Order ahead, or just stop by.
          </p>
          <ul className="mt-4 space-y-2 font-sans text-sm md:text-base">
            {open.map((p) => (
              <li key={p.id}>
                <span className="font-semibold">{p.shop}: {p.dayShort}, {p.hours}</span>
                <span className="block text-cream/80">Order by {cutoffLabel(p)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <a href={BATCHED.path}>
              <Button size="lg" className="bg-cream text-forest-deep hover:bg-cream/90 font-sans text-sm font-bold uppercase tracking-widest px-8 py-6">
                See the menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
        <div className="relative min-h-[200px] md:min-h-0">
          <img src={photo} alt="Old fashioned style drink with an orange peel" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default BatchedBanner;
