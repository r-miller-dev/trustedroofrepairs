import { listedServices } from "@/data/services";
import { ServiceCard } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Services band.
 *
 * The card count drives the column spans on a 6-column grid, so the row never
 * ends with a hole:
 *
 *  - A multiple of three (six cards, since velux-windows was listed): every card
 *    spans 2, giving clean rows of three.
 *  - Five cards: three at span-2 then two at span-3 — three-up then two-up, and
 *    the two on the second row get more room for their copy rather than less.
 *    (The live site instead runs two columns and lets the fifth span both, which
 *    buries the widest card at the bottom and wastes the row.)
 *
 * Ground is limestone-100 rather than the body's limestone-50 so the white
 * cards have something to sit against.
 */
export function ServicesGrid() {
  // Rows of three when the count divides by three; otherwise the 5-card layout.
  const threeUp = listedServices.length % 3 === 0;
  return (
    <section
      className="bg-limestone-100 border-limestone-200 py-band border-y"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="services-heading"
          title="How We Can Help You Today"
          intro="The jobs most roofers say no to because they are too small to bother with. They are the whole of what we do."
          align="center"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {listedServices.map((service, i) => (
            <li
              key={service.id}
              className={
                threeUp || i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              }
            >
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
