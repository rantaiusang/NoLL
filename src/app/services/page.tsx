import { PageHeader } from "@/components/layout/PageHeader";
import { Container, Section } from "@/components/layout/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description: "The future service direction of NoL, with the real readiness state of each area.",
  path: "/services",
});

export default function ServicesPage() {
  const available = services.filter((service) => service.state === "Available");
  const future = services.filter((service) => service.state !== "Available");

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={available.length ? "Services" : "Currently in Development"}
        intro={
          available.length
            ? "Only the services marked Available are offered today. Everything else is future direction."
            : "No services are offered yet. NoL is developing its technical capabilities and shaping its future service direction."
        }
      />

      {available.length > 0 && (
        <Section title="Available now">
          <ServiceList items={available} />
        </Section>
      )}

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="mb-8 text-2xl font-semibold">Future direction</h2>
          <ServiceList items={future} />
          <p className="mt-8 max-w-[68ch] text-secondary">
            A service becomes available only when there is work to show that it can be delivered responsibly.
          </p>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

function ServiceList({ items }: { items: typeof services }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <li key={service.name} className="rounded-lg border border-line bg-surface p-6">
          <StatusBadge label={service.state} />
          <h3 className="mt-6 text-xl font-semibold">{service.name}</h3>
          <p className="mt-2 text-secondary">{service.summary}</p>
        </li>
      ))}
    </ul>
  );
}
