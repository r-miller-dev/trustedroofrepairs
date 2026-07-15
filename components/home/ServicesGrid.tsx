import { listedServices } from "@/data/services";
import { ServiceCard } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Services band.
 *
 * Five cards into a three-column grid leaves a hole. The live site solves it by
 * running two columns and letting the fifth span both, which buries the widest
 * card at the bottom and wastes the row. This runs a 6-column grid instead:
 * three cards at span-2, then two at span-3. Three-up then two-up, no hole, and
 * the two survivors on the second row get more room for their copy rather than
 * less.
 *
 * Ground is limestone-100 rather than the body's limestone-50 so the white
 * cards have something to sit against.
 */
export function ServicesGrid() {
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
              className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
