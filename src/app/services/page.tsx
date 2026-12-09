
import { PageHeader } from "@/components/layout/PageHeader";
import { Container, Section } from "@/components/layout/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Digital services by NoL, including website development, landing pages, website customization and ongoing technical development.",
  path: "/services",
});

export default function ServicesPage() {
  const available = services.filter(
    (service) => service.state === "Available"
  );

  const future = services.filter(
    (service) => service.state !== "Available"
  );

  return (
    <>
      <PageHeader
        eyebrow="Digital Services"
        title="Practical technology for real needs"
        intro="NoL develops websites, landing pages and digital platforms while exploring emerging technologies. Services are presented according to their actual delivery readiness."
      />

      {available.length > 0 ? (
        <Section
          eyebrow="Available services"
          title="What we can work on today"
          intro="These services are marked available and can be discussed for suitable projects."
        >
          <ServiceList items={available} />
        </Section>
      ) : (
        <Section
          eyebrow="Service development"
          title="Building practical capabilities"
          intro="No services are currently listed as available. NoL is developing its technical capabilities before making service commitments."
        />
      )}

      {future.length > 0 && (
        <section className="border-t border-line py-14 md:py-20">
          <Container>
            <div className="mb-8 max-w-[68ch]">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Future direction
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Technologies in development
              </h2>

              <p className="mt-3 text-secondary">
                These areas represent ongoing learning, development or
                exploration. They are not presented as services ready for
                delivery.
              </p>
            </div>

            <ServiceList items={future} />
          </Container>
        </section>
      )}

      <ContactCta />
    </>
  );
}

function ServiceList({ items }: { items: typeof services }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <li
          key={service.name}
          className="rounded-lg border border-line bg-surface p-6"
        >
          <StatusBadge label={service.state} />

          <h3 className="mt-6 text-xl font-semibold">
            {service.name}
          </h3>

          <p className="mt-2 text-secondary">
            {service.summary}
          </p>
        </li>
      ))}
    </ul>
  );
}
